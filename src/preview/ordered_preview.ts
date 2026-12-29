/**
 * P4-ORDER-2C, opt-in FunctionFile ordered Preview transport.
 * The canonical AST, Validator, Compiler and mcfunction export remain unchanged.
 * P4-ORDER-2F adds Scoreboard + Fake Player readback, with optional
 * legacy per-player TAG readback. Both require in-game calibration.
 * A batch runs under the source player's command context and fails closed.
 */
namespace MCFunctionOrderedPreview {
    const EVENT_ID = "cbxp4o2c:batch";
    const SCORE_EVENT_ID = "cbxp4o2f:batch";
    // P4-ORDER-2H: the receiving player is the ACK score participant.
    // A per-request nonce prevents a late packet from becoming a fresh ACK.
    // Legacy 2F remains independently selectable and unchanged.
    const PLAYER_SCORE_EVENT_ID = "cbxp4o2h:batch";
    const PLAYER_ACK_OBJECTIVE = "cbxo2h";
    const PLAYER_NONCE_OBJECTIVE = "cbxo2hn";
    const SCORE_OBJECTIVE = "cbxo2f";
    const SCORE_FAKE_PREFIX = "cbx2f_";
    const CHUNK_DIAGNOSTICS = "cbxp4o2h:diagnostics";
    const CHUNK_BEGIN = "cbxp4o2h:begin";
    const CHUNK_PART = "cbxp4o2h:part";
    const CHUNK_COMMIT = "cbxp4o2h:commit";
    const CHUNK_CHARS = 96;
    const MAX_NATIVE_CHARS = 200; // experimental transport cap, not a game limit
    const HEX = "0123456789abcdef";
    const LEGACY_MAX_STEPS = 12;
    const LEGACY_MAX_PACKET = 1400;
    /** Transport result, not a new canonical command or .mcfunction construct. */
    export enum AckStatus {
        Idle = 0,
        Submitted = 1,
        Done = 2,
        Error = 3,
        Timeout = 4,
        Unsupported = 5,
        SendFailed = 6,
        Rejected = 7,
        Busy = 8,
        // Receiver returned successCount=0, without an API exception.
        // Not DONE and not proof that an EXECUTE condition was false.
        ZeroResult = 9,
        ReadbackUnavailable = 10
    }


    /** ACK receipt transport is Preview-only, never part of command AST. */
    export enum AckTransport {
        Tag = 0,
        Scoreboard = 1,
        PlayerScoreboard = 2
    }

    let ackTransport = AckTransport.Tag;
    export function setAckTransport(value: AckTransport): void {
        if (inFlight) return;
        ackTransport = value;
        readbackReady = 0;
        lastReceipt = AckStatus.Idle;
    }
    export function selectedAckTransport(): AckTransport { return ackTransport; }

    let enabled = false;
    let sequence = 0;
    // Random per-PXT-start session token avoids stale q1 collisions after reload.
    let sessionToken = Math.floor(Math.random() * 900000) + 100000;
    let introShown = false;
    let receiptMode = false;
    let readbackReady = 0; // 0 = untested; 1 = supported; -1 = unsupported.
    let inFlight = false;
    let lastReceipt = AckStatus.Idle;
    let lastId = "";
    // Diagnostic only; OFF by default. No command or transport rewriting.
    let diagnosticsEnabled = false;

    export function setDiagnosticsEnabled(value: boolean): void { diagnosticsEnabled = value; }
    export function isDiagnosticsEnabled(): boolean { return diagnosticsEnabled; }

    // Student-facing notices remain visible when detailed diagnostics are off.
    function report(detail: string, notice = ""): void {
        if (diagnosticsEnabled) MCFunctionPreview.previewSay(detail + (notice ? " · " + notice : ""));
        else if (notice) MCFunctionPreview.previewSay(notice);
    }

    let traceEnabled = false;
    export function setTraceEnabled(value: boolean): void { traceEnabled = value; }
    function trace(step: string, id: string): void {
        if (traceEnabled)
            MCFunctionPreview.previewSay("INFO [NATIVE_TRACE] " + step + " id=" + id);
    }
    // Opt-in diagnostic output can itself yield in MakeCode. Stored state
    // distinguishes that output wait from the operation being investigated.
    let executionStage = "NOT_ENTERED";
    let nativeFrameIndex = 0;
    export function lastExecutionStage(): string { return executionStage; }
    export function recordExecutionStage(stage: string): void {
        if (traceEnabled) {
            executionStage = "TRACE_OUTPUT_WAIT " + stage;
            trace(stage, lastId || "pending");
        }
        executionStage = stage;
    }
    // Experimental pacing for chunk transport only. Default 0 preserves timing.
    // Configuration is frozen per request and cannot change while in flight.
    let chunkPauseMs = 0;
    let activeChunkPauseMs = 0;
    export function setChunkPauseMilliseconds(value: number): void {
        if (inFlight || (value != 0 && value != 1 && value != 100)) return;
        chunkPauseMs = value;
    }
    export function chunkPauseMilliseconds(): number { return chunkPauseMs; }
    function pauseChunkTransport(point: string): void {
        if (activeChunkPauseMs == 0) return;
        executionStage = point + "_PAUSE_WAIT";
        loops.pause(activeChunkPauseMs);
        executionStage = point + "_PAUSE_RETURN";
    }
    const ACK_DONE = "cbxo2d_done_";
    const ACK_ERROR = "cbxo2d_error_";
    const ACK_POLL_PAUSE = 100;
    const ACK_POLL_LIMIT = 13; // first quick poll + 12 standard fallback polls
    const SLOW_REQUEST_NOTICE_MS = 3000;
    let progressRequestId = "";
    let progressNoticeShown = false;

    function startProgressNotice(name: string, id: string): void {
        progressRequestId = id;
        progressNoticeShown = false;
        loops.runInBackground(function () {
            loops.pause(SLOW_REQUEST_NOTICE_MS);
            if (progressRequestId != id) return;
            progressNoticeShown = true;
            report(MCFunctionNotice.text(
                "INFO [P4O2H_WAITING] Minecraft 응답 대기 중 · ",
                "INFO [P4O2H_WAITING] Waiting for Minecraft · ",
                "INFO [P4O2H_WAITING] Minecraft の応答待ち · ") + name,
                MCFunctionNotice.text(
                    "Minecraft 응답을 기다리는 중이에요.",
                    "Waiting for Minecraft to respond.",
                    "Minecraft の応答を待っています。"));
        });
    }

    export function setReceiptMode(value: boolean): void {
        if (inFlight) return;
        receiptMode = value;
        lastReceipt = AckStatus.Idle;
    }

    export function isReceiptMode(): boolean {
        return receiptMode;
    }

    export function lastAckStatus(): number { return lastReceipt; }
    export function lastRequestId(): string { return lastId; }

    /** Prevent a previously completed request from masquerading as the result
     * of a rejected/unknown FunctionFile. Never alter an in-flight result. */
    export function markRejected(): void {
        if (inFlight) return;
        lastId = "";
        lastReceipt = AckStatus.Rejected;
    }


    /**
     * A boolean command submission is NOT automatically an ACK.
     * Calibrate against a real player tag which is initially absent, then
     * present, then absent again. If player.execute() returns submission
     * success alone, this test fails closed. No blocks are changed.
     */
    export function probeReadback(): boolean {
        if (inFlight) return false;
        if (ackTransport == AckTransport.Scoreboard) return probeScoreboardReadback();
        if (ackTransport == AckTransport.PlayerScoreboard) return probePlayerScoreboardReadback(true);
        let marker = "cbxo2d_cal_" + sessionToken;
        let absentBefore = player.execute("testfor @s[tag=" + marker + "]");
        let added = player.execute("tag @s add " + marker);
        loops.pause(1);
        let present = player.execute("testfor @s[tag=" + marker + "]");
        let removed = player.execute("tag @s remove " + marker);
        loops.pause(1);
        let absentAfter = player.execute("testfor @s[tag=" + marker + "]");
        let good = !absentBefore && added && present && removed && !absentAfter;
        readbackReady = good ? 1 : -1;
        MCFunctionPreview.previewSay(good
            ? "INFO [P4O2D_READBACK_PASS] testfor reflects actual player TAG state."
            : "ERROR [P4O2D_READBACK_UNSUPPORTED] Cannot safely read ACK; no command will be submitted in ACK mode.");
        return good;
    }

    /** Fail closed unless MakeCode's boolean reports the actual Fake Player
     * score. Uses a temporary fake player; the objective must be provisioned
     * by the P4-ORDER-2F behavior pack before this calibration runs. */
    function probeScoreboardReadback(): boolean {
        let marker = "cbx2fcal_" + sessionToken;
        let prefix = "scoreboard players ";
        let tail = " " + SCORE_OBJECTIVE;
        // Cleanup only the dedicated calibration participant (no shared reset).
        player.execute(prefix + "reset " + marker + tail);
        let absent = !player.execute(prefix + "test " + marker + tail + " 2 2");
        let setZero = player.execute(prefix + "set " + marker + tail + " 0");
        let pending = player.execute(prefix + "test " + marker + tail + " 0 0");
        let setDone = player.execute(prefix + "set " + marker + tail + " 2");
        let done = player.execute(prefix + "test " + marker + tail + " 2 2");
        let notError = !player.execute(prefix + "test " + marker + tail + " 3 3");
        let setError = player.execute(prefix + "set " + marker + tail + " 3");
        let error = player.execute(prefix + "test " + marker + tail + " 3 3");
        let notDone = !player.execute(prefix + "test " + marker + tail + " 2 2");
        let reset = player.execute(prefix + "reset " + marker + tail);
        let cleared = !player.execute(prefix + "test " + marker + tail + " 3 3") &&
            !player.execute(prefix + "test " + marker + tail + " 2 2") &&
            !player.execute(prefix + "test " + marker + tail + " 0 0");
        let good = absent && setZero && pending && setDone && done && notError &&
            setError && error && notDone && reset && cleared;
        readbackReady = good ? 1 : -1;
        MCFunctionPreview.previewSay(good
            ? "INFO [P4O2F_SCORE_READBACK_PASS] 0/2/3/missing distinguished."
            : "ERROR [P4O2F_SCORE_READBACK_FAIL] No Scoreboard ACK submission permitted.");
        return good;
    }

    // Keep arithmetic exact in JS Number and the MakeCode TypeScript subset.
    // A nonzero 31-bit request code is written to the actual player, not to a
    // world-global fake participant. This is an anti-stale marker, not a secret.
    function playerRequestCode(id: string): number {
        let n = 0;
        for (let i = 0; i < id.length; i++) {
            n = (n * 31 + id.charCodeAt(i)) % 2147483647;
        }
        return n == 0 ? 1 : n;
    }

    /** Require actual @s score readback before enabling player-scoped ACK.
     * This test never touches the old cbxo2f fake-player objective. */
    function probePlayerScoreboardReadback(explicit = false): boolean {
        let a = PLAYER_ACK_OBJECTIVE;
        let n = PLAYER_NONCE_OBJECTIVE;
        // Every calibration value is overwritten before it is read.
        // The final reset + absence checks still verify cleanup. Avoid
        // three redundant cold-start native calls before the first BEGIN.
        let pendingSet = player.execute("scoreboard players set @s " + a + " 0");
        let pending = player.execute("scoreboard players test @s " + a + " 0 0");
        let doneSet = player.execute("scoreboard players set @s " + a + " 2");
        let done = player.execute("scoreboard players test @s " + a + " 2 2");
        let errorSet = player.execute("scoreboard players set @s " + a + " 3");
        let error = player.execute("scoreboard players test @s " + a + " 3 3");
        let zeroSet = player.execute("scoreboard players set @s " + a + " 9");
        let zero = player.execute("scoreboard players test @s " + a + " 9 9");
        let zeroNotDone = !player.execute("scoreboard players test @s " + a + " 2 2");
        let zeroNotError = !player.execute("scoreboard players test @s " + a + " 3 3");
        let codeSet = player.execute("scoreboard players set @s " + n + " 1234567");
        let codeRead = player.execute("scoreboard players test @s " + n + " 1234567 1234567");
        let clearedA = player.execute("scoreboard players reset @s " + a) &&
            !player.execute("scoreboard players test @s " + a + " 0 9");
        let clearedN = player.execute("scoreboard players reset @s " + n) &&
            !player.execute("scoreboard players test @s " + n + " 1234567 1234567");
        let good = pendingSet && pending && doneSet && done &&
            errorSet && error && zeroSet && zero && zeroNotDone && zeroNotError &&
            codeSet && codeRead && clearedA && clearedN;
        readbackReady = good ? 1 : -1;
        if (explicit) MCFunctionPreview.previewSay(good
            ? "INFO [P4O2H_PLAYER_SCORE_PASS] @s receipt 0/2/3/9 and nonce verified."
            : MCFunctionNotice.text(
                "ERROR [P4O2H_PLAYER_SCORE_FAIL] 브릿지 응답 확인에 실패했습니다.",
                "ERROR [P4O2H_PLAYER_SCORE_FAIL] Could not verify the bridge response.",
                "ERROR [P4O2H_PLAYER_SCORE_FAIL] ブリッジの応答を確認できませんでした。"));
        else if (good) report("INFO [P4O2H_PLAYER_SCORE_PASS] @s receipt 0/2/3/9 and nonce verified.");
        return good;
    }

    function readPlayerScoreboardAck(id: string): AckStatus {
        let code = playerRequestCode(id);
        let check = "scoreboard players test @s " + PLAYER_NONCE_OBJECTIVE + " " + code + " " + code;
        if (!player.execute(check)) {
            report("ERROR [P4O2H_NONCE_MISMATCH] id=" + id);
            return AckStatus.Error;
        }
        let base = "scoreboard players test @s " + PLAYER_ACK_OBJECTIVE + " ";
        if (player.execute(base + "2 2")) return AckStatus.Done;
        if (player.execute(base + "3 3")) return AckStatus.Error;
        if (player.execute(base + "9 9")) return AckStatus.ZeroResult;
        if (player.execute(base + "0 0")) return AckStatus.Submitted;
        if (player.execute(base + "10 10")) return AckStatus.ReadbackUnavailable;
        report("ERROR [P4O2H_UNKNOWN_PLAYER_SCORE] id=" + id);
        return AckStatus.Error;
    }

    function resetPlayerScoreboardAck(): boolean {
        let a = PLAYER_ACK_OBJECTIVE;
        let n = PLAYER_NONCE_OBJECTIVE;
        let removedA = player.execute("scoreboard players reset @s " + a);
        let removedN = player.execute("scoreboard players reset @s " + n);
        let clearedA = !player.execute("scoreboard players test @s " + a + " 0 2147483647");
        let clearedN = !player.execute("scoreboard players test @s " + n + " 0 2147483647");
        return removedA && removedN && clearedA && clearedN;
    }

    function scoreFakePlayer(id: string): string {
        return SCORE_FAKE_PREFIX + id;
    }

    /** A missing, changed, or malformed status is NEVER treated as DONE. */
    function readScoreboardAck(id: string): AckStatus {
        let key = scoreFakePlayer(id);
        let base = "scoreboard players test " + key + " " + SCORE_OBJECTIVE + " ";
        if (player.execute(base + "2 2")) return AckStatus.Done;
        if (player.execute(base + "3 3")) return AckStatus.Error;
        if (player.execute(base + "0 1")) return AckStatus.Submitted;
        MCFunctionPreview.previewSay("ERROR [P4O2F_UNKNOWN_SCORE] id=" + id);
        return AckStatus.Error;
    }

    function resetScoreboardAck(id: string): boolean {
        let key = scoreFakePlayer(id);
        let base = "scoreboard players ";
        let tail = " " + SCORE_OBJECTIVE;
        let removed = player.execute(base + "reset " + key + tail);
        let cleared = !player.execute(base + "test " + key + tail + " 0 3");
        return removed && cleared;
    }

    function readAck(id: string): AckStatus {
        if (ackTransport == AckTransport.Scoreboard) return readScoreboardAck(id);
        if (ackTransport == AckTransport.PlayerScoreboard) return readPlayerScoreboardAck(id);
        let done = player.execute("testfor @s[tag=" + ACK_DONE + id + "]");
        let error = player.execute("testfor @s[tag=" + ACK_ERROR + id + "]");
        if (done && error) return AckStatus.Error; // conflicting ACK => never accept as DONE
        if (error) return AckStatus.Error;
        if (done) return AckStatus.Done;
        return AckStatus.Submitted;
    }

    function waitReceipt(name: string, id: string): AckStatus {
        for (let attempt = 0; attempt < ACK_POLL_LIMIT; attempt++) {
            // Try the first receipt sooner without weakening the previous
            // timeout policy. If a receipt is not ready, fall back to 100ms.
            loops.pause(attempt == 0 ? 1 : ACK_POLL_PAUSE);
            let status = readAck(id);
            if (status == AckStatus.Submitted) continue;
            let showedProgress = progressRequestId == id && progressNoticeShown;
            if (progressRequestId == id) progressRequestId = "";
            if (ackTransport == AckTransport.Scoreboard) {
                if (!resetScoreboardAck(id)) {
                    MCFunctionPreview.previewSay("ERROR [P4O2F_SCORE_CLEANUP] id=" + id);
                    return AckStatus.Error;
                }
            } else if (ackTransport == AckTransport.PlayerScoreboard) {
                if (!resetPlayerScoreboardAck()) {
                    report("ERROR [P4O2H_SCORE_CLEANUP] id=" + id,
                        MCFunctionNotice.text(
                            "이전 응답을 정리하지 못했어요. 게임 결과를 확인한 뒤 미리보기를 다시 시작하세요.",
                            "Could not clear the previous response. Check the game result, then start the preview again.",
                            "前回の応答を消去できませんでした。ゲームの結果を確認してからプレビューをやり直してください。"));
                    return AckStatus.Error;
                }
            } else {
                // Remove only our own request's receipt tags.
                player.execute("tag @s remove " + ACK_DONE + id);
                player.execute("tag @s remove " + ACK_ERROR + id);
            }
            switch (status) {
                case AckStatus.Done:
                    report("INFO [P4O2D_ACK_DONE] " + name + " id=" + id + " poll=" + (attempt + 1),
                        showedProgress ? MCFunctionNotice.text(
                            "명령 실행이 끝났어요.",
                            "Command execution has finished.",
                            "コマンドの実行が完了しました。") : "");
                    break;
                case AckStatus.ZeroResult:
                    report("WARNING [P4O2H_ACK_ZERO_RESULT] " + name + " id=" + id + " poll=" + (attempt + 1),
                        MCFunctionNotice.text(
                            "성공 결과를 확인하지 못했어요. 명령의 조건과 대상을 확인하세요.",
                            "Could not verify a successful result. Check the command’s conditions and targets.",
                            "コマンドの成功を確認できませんでした。条件と対象を確認してください。"));
                    break;
                case AckStatus.ReadbackUnavailable:
                    report("WARNING [P4O2H_ACK_READBACK_UNAVAILABLE] " + name + " id=" + id + " poll=" + (attempt + 1),
                        MCFunctionNotice.text(
                            "일부 값을 읽지 못했어요. 채팅에 표시된 조회 안내를 확인하세요.",
                            "Some values could not be read. Check the lookup instructions in chat.",
                            "一部の値を読み取れませんでした。チャットの照会案内を確認してください。"));
                    break;
                default:
                    report("ERROR [P4O2D_ACK_ERROR] " + name + " id=" + id + " poll=" + (attempt + 1),
                        MCFunctionNotice.text(
                            "명령 실행 중 오류가 발생했어요. 일부 명령이 실행됐을 수 있으니 결과를 확인한 뒤 다시 시도하세요.",
                            "An error occurred. Some commands may have run, so check the result before retrying.",
                            "コマンドの実行中にエラーが発生しました。一部のコマンドが実行されている可能性があるため、結果を確認してから再試行してください。"));
                    break;
            }
            return status;
        }
        // A late server completion after timeout can still change world state.
        // Clear our PENDING participant; the pack may write a late terminal
        // receipt and independently expires Scoreboard results after 2 min.
        if (progressRequestId == id) progressRequestId = "";
        if (ackTransport == AckTransport.Scoreboard)
            resetScoreboardAck(id);
        else if (ackTransport == AckTransport.PlayerScoreboard)
            resetPlayerScoreboardAck();
        report("WARNING [P4O2D_ACK_TIMEOUT] " + name + " id=" + id,
            MCFunctionNotice.text(
                "아직 완료 응답을 받지 못했어요. 같은 명령을 다시 보내기 전에 게임 결과를 확인하세요.",
                "The completion response has not arrived. Check the game result before sending the same command again.",
                "完了の応答が届いていません。同じコマンドを再送する前にゲームの結果を確認してください。"));
        return AckStatus.Timeout;
    }

    export function setEnabled(value: boolean): void {
        enabled = value;
    }

    export function isEnabled(): boolean {
        return enabled;
    }

    export function maxSteps(): number {
        // Zero means no configured command-count cap on the chunked player-ACK route.
        return usesChunkTransport() ? 0 : LEGACY_MAX_STEPS;
    }

    export function usesChunkTransport(): boolean {
        return receiptMode && ackTransport == AckTransport.PlayerScoreboard;
    }

    export function encodeUtf16(input: string): string {
        let encoded = "";
        for (let i = 0; i < input.length; i++) {
            let code = input.charCodeAt(i);
            encoded += HEX.charAt(Math.floor(code / 4096));
            encoded += HEX.charAt(Math.floor(code / 256) % 16);
            encoded += HEX.charAt(Math.floor(code / 16) % 16);
            encoded += HEX.charAt(code % 16);
        }
        return encoded;
    }

    // Stored diagnostics only: reading these does not query the game clock.
    let clockStage = "NOT_ENTERED";
    let clockTick = -1;
    export function lastClockStage(): string { return clockStage; }
    export function lastClockTick(): number { return clockTick; }
    function clockMark(stage: string): void {
        recordExecutionStage(stage + "_CLOCK_BEFORE");
        pauseChunkTransport(stage + "_CLOCK_BEFORE");
        clockStage = stage + "_CLOCK_WAIT";
        executionStage = clockStage;
        clockTick = gameplay.timeQuery(TimeQuery.GameTime);
        clockStage = stage;
        pauseChunkTransport(stage + "_CLOCK_AFTER");
        recordExecutionStage(stage + "_CLOCK_RETURN");
    }
    function chunkFailure(status: AckStatus, reason: string): void {
        progressRequestId = "";
        lastReceipt = status;
        recordExecutionStage("ERROR " + reason);
        let notice = MCFunctionNotice.text(
            "명령을 준비하지 못했어요. 블록의 입력과 함수 정의를 확인하세요.",
            "Could not prepare the command. Check the block inputs and function definitions.",
            "コマンドを準備できませんでした。ブロックの入力と関数の定義を確認してください。");
        if (reason == "READBACK")
            notice = MCFunctionNotice.text(
                "Minecraft 응답을 확인할 수 없어요. CBX 행동팩이 활성화되어 있는지 확인하세요.",
                "Could not confirm a Minecraft response. Check that the CBX behavior pack is active.",
                "Minecraft の応答を確認できません。CBX ビヘイビアーパックが有効か確認してください。");
        else if (reason == "SEND_FAILED")
            notice = MCFunctionNotice.text(
                "명령 전송을 확인하지 못했어요. 다시 보내기 전에 게임 결과를 확인하세요.",
                "Could not verify the submission. Check the game result before sending the command again.",
                "送信を確認できませんでした。もう一度送信する前にゲームの結果を確認してください。");
        report("ERROR [P4O2H_CHUNK_" + reason + "] id=" + lastId, notice);
        inFlight = false;
    }
    function sendChunkFrame(command: string): boolean {
        if (command.length > MAX_NATIVE_CHARS) {
            chunkFailure(AckStatus.Rejected, "FRAME_LIMIT");
            return false;
        }
        nativeFrameIndex++;
        recordExecutionStage("NATIVE_" + nativeFrameIndex + "_BEFORE");
        pauseChunkTransport("NATIVE_" + nativeFrameIndex + "_BEFORE");
        executionStage = "NATIVE_" + nativeFrameIndex + "_WAIT";
        let sent = player.execute(command);
        pauseChunkTransport("NATIVE_" + nativeFrameIndex + "_AFTER");
        recordExecutionStage("NATIVE_" + nativeFrameIndex + "_RETURN");
        if (!sent) {
            // No fallback/resend after an uncertain transfer, including commit.
            chunkFailure(AckStatus.SendFailed, "SEND_FAILED");
            return false;
        }
        return true;
    }
    export function chunkHash(plan: string): number {
        let n = 0;
        for (let i = 0; i < plan.length; i++) n = (n * 31 + plan.charCodeAt(i)) % 2147483647;
        return n;
    }
    export interface PreparedChunk {
        encoded: string;
        hash: number;
        steps: number;
        error: string;
    }

    /** Preview-only preparation. World arguments are evaluated at execution. */
    function prepareChunk(nodes: MCFunctionAST.CommandNode[], functionPreview: boolean): PreparedChunk {
        const payload: PreparedChunk = { encoded: "", hash: 0, steps: 0, error: "" };
        if (!nodes || nodes.length == 0) {
            payload.error = "STEP_LIMIT";
            return payload;
        }
        let previousLine = "";
        let previousWasExecute = false;
        for (let i = 0; i < nodes.length; i++) {
            const restriction = MCFunctionRuntime.previewRestriction(nodes[i]);
            if (restriction === MCFunctionAST.RawCommandRestriction.GameChatOnly ||
                restriction === MCFunctionAST.RawCommandRestriction.ExportOnly) {
                payload.error = restriction === MCFunctionAST.RawCommandRestriction.GameChatOnly
                    ? "PREVIEW_GAME_CHAT_REQUIRED" : "PREVIEW_EXPORT_ONLY";
                return payload;
            }
            let issues = MCFunctionValidator.validateCommand(nodes[i]);
            if (MCFunctionValidator.hasError(issues)) {
                payload.error = "VALIDATION";
                return payload;
            }
            let line = MCFunctionCompiler.compileCommand(nodes[i]);
            if (!line || line != line.trim() || line.charAt(0) == "/" ||
                line.indexOf("\n") >= 0 || line.indexOf("\r") >= 0 ||
                line.indexOf("\u0000") >= 0 || line.indexOf("@initiator") >= 0) {
                payload.error = "BAD_LINE";
                return payload;
            }
            // Only a full line beginning # is a mcfunction comment.
            // Embedded # (fake player names etc.) is preserved verbatim.
            if (line.charAt(0) == "#") continue;
            if (previousLine) {
                // This prefix is metadata for non-final EXECUTE steps. Old
                // receivers reject the packet before running any commands.
                if (previousWasExecute) payload.encoded += "0000";
                payload.encoded += previousLine + ".";
            }
            const query = MCFunctionRuntime.displayQueryLeaf(nodes[i]);
            let prefix = "";
            if (query) {
                prefix = "\u0000?";
                if (query !== nodes[i]) {
                    const leafLength = MCFunctionCompiler.compileCommand(query).length;
                    prefix += leafLength + ":";
                }
            }
            previousLine = encodeUtf16(prefix + line);
            previousWasExecute = !query && functionPreview && nodes[i].kind == MCFunctionAST.CommandKind.Execute;
            payload.steps++;
        }
        if (payload.steps == 0) payload.error = "EMPTY";
        payload.encoded += previousLine;
        payload.hash = chunkHash(payload.encoded);
        return payload;
    }

    export function prepareFunctionChunk(nodes: MCFunctionAST.CommandNode[]): PreparedChunk {
        const payload = prepareChunk(nodes, true);
        if (payload.error) return undefined;
        return payload;
    }

    export function submitPrepared(name: string, payload: PreparedChunk, showProgress: boolean): void {
        submitChunk(name, undefined, payload, showProgress);
    }

    function submitChunk(name: string, nodes: MCFunctionAST.CommandNode[],
        prepared: PreparedChunk, showProgress: boolean, functionPreview = false): void {
        if (inFlight) {
            report("ERROR [P4O2D_ACK_BUSY] " + name,
                MCFunctionNotice.text(
                    "이전 명령의 응답을 기다리는 중이에요. 완료된 뒤 다시 실행하세요.",
                    "Waiting for the previous command to respond. Run again after it finishes.",
                    "前のコマンドの応答を待っています。完了してから実行してください。"));
            return;
        }
        inFlight = true;
        activeChunkPauseMs = chunkPauseMs;
        nativeFrameIndex = 0;
        lastId = "";
        lastReceipt = AckStatus.Rejected;
        if (!prepared) recordExecutionStage("COMPILE_BEGIN " + name);
        const payload = prepared || prepareChunk(nodes, functionPreview);
        if (payload.error) {
            chunkFailure(AckStatus.Rejected, payload.error);
            return;
        }
        recordExecutionStage("COMPILE_RETURN steps=" + payload.steps);
        sequence++;
        if (sequence > 999999) sequence = 1;
        let id = "q" + sessionToken + "_" + sequence;
        lastId = id;
        if (showProgress) startProgressNotice(name, id);
        clockMark("ENTER");
        const plan = payload.encoded;
        const hash = payload.hash;
        recordExecutionStage("ENCODE_RETURN chars=" + plan.length);
        clockMark("PLAN_READY");
        recordExecutionStage("READBACK_BEGIN");
        if (readbackReady == 0) probePlayerScoreboardReadback();
        recordExecutionStage("READBACK_RETURN ready=" + readbackReady);
        if (readbackReady != 1) {
            chunkFailure(AckStatus.Unsupported, "READBACK");
            return;
        }
        let code = playerRequestCode(id);
        if (!sendChunkFrame("scoreboard players set @s " + PLAYER_NONCE_OBJECTIVE + " " + code)) return;
        if (!sendChunkFrame("scoreboard players test @s " + PLAYER_NONCE_OBJECTIVE + " " + code + " " + code)) return;
        if (!sendChunkFrame("scoreboard players set @s " + PLAYER_ACK_OBJECTIVE + " 0")) return;
        if (!sendChunkFrame("scoreboard players test @s " + PLAYER_ACK_OBJECTIVE + " 0 0")) return;
        clockMark("PREPARED");
        let count = Math.ceil(plan.length / CHUNK_CHARS);
        // Optional and backward compatible: a receiver may ignore this event.
        if (diagnosticsEnabled) player.execute("scriptevent " + CHUNK_DIAGNOSTICS + " " + id);
        recordExecutionStage("BEGIN_BEFORE parts=" + count);
        if (!sendChunkFrame("scriptevent " + CHUNK_BEGIN + " " + id + " " + count + " " + plan.length + " " + hash)) return;
        for (let i = 0; i < count; i++) {
            recordExecutionStage("PART_BEFORE " + (i + 1) + "/" + count);
            if (!sendChunkFrame("scriptevent " + CHUNK_PART + " " + id + " " + i + " " + plan.substr(i * CHUNK_CHARS, CHUNK_CHARS))) return;
        }
        recordExecutionStage("COMMIT_BEFORE");
        MCFunctionTickingAreaSession.notePotentialChanges(nodes);
        if (!sendChunkFrame("scriptevent " + CHUNK_COMMIT + " " + id)) return;
        lastReceipt = AckStatus.Submitted;
        clockMark("TRANSFER_RETURN");
        clockMark("VERIFY_ENTER");
        recordExecutionStage("ACK_WAIT");
        lastReceipt = waitReceipt(name, id);
        if (lastReceipt == AckStatus.Done && name == "native_command" && nodes && nodes.length == 1)
            MCFunctionPreview.observeSessionBooleanSetting(nodes[0]);
        if (!prepared && !functionPreview && nodes && nodes.length === 1 && payload.steps === 1)
            MCFunctionTickingAreaSession.acceptReceipt(name, nodes[0], id, lastId, lastReceipt, usesChunkTransport());
        recordExecutionStage("ACK_RETURN status=" + lastReceipt);
        clockMark("VERIFY_EXIT");
        inFlight = false;
        recordExecutionStage("FINISHED");
    }

    /** Fail closed; no fallback to per-line execution after an uncertain submit. */
    export function submit(name: string, nodes: MCFunctionAST.CommandNode[], showProgress = false,
        functionPreview = false): void {
        const chunked = usesChunkTransport();
        for (let i = 0; nodes && i < nodes.length; i++) {
            if (MCFunctionRuntime.rejectRestrictedPreview(nodes[i])) {
                markRejected();
                return;
            }
            if (!chunked && MCFunctionRuntime.displayQueryLeaf(nodes[i])) {
                MCFunctionPreview.previewSay(MCFunctionNotice.text(
                    "INFO [QUERY_BRIDGE_UNAVAILABLE] 통합 브릿지 행동 팩이 필요합니다.",
                    "INFO [QUERY_BRIDGE_UNAVAILABLE] The unified bridge behavior pack is required.",
                    "INFO [QUERY_BRIDGE_UNAVAILABLE] 統合ブリッジのビヘイビアーパックが必要です。"));
                markRejected();
                return;
            }
        }
        if (chunked) {
            submitChunk(name, nodes, undefined, showProgress, functionPreview);
            return;
        }
        trace("SUBMIT_ENTER " + name, "pending");
        if (inFlight) {
            report("ERROR [P4O2D_ACK_BUSY] " + name,
                MCFunctionNotice.text(
                    "이전 명령의 응답을 기다리는 중이에요. 완료된 뒤 다시 실행하세요.",
                    "Waiting for the previous command to respond. Run again after it finishes.",
                    "前のコマンドの応答を待っています。完了してから実行してください。"));
            return;
        }
        lastId = "";
        lastReceipt = AckStatus.Rejected;
        if (receiptMode && readbackReady == 0) {
            trace("CALIBRATE_BEGIN", "pending");
            probeReadback();
            trace("CALIBRATE_RETURN", "pending");
        }
        if (receiptMode && readbackReady != 1) {
            lastReceipt = AckStatus.Unsupported;
            MCFunctionPreview.previewSay("ERROR [P4O2D_ACK_NOT_VERIFIED] " + name);
            return;
        }
        if (!nodes || nodes.length == 0) {
            MCFunctionPreview.previewSay("INFO [P4O2C_EMPTY] " + name + " has no commands.");
            return;
        }
        if (nodes.length > LEGACY_MAX_STEPS) {
            MCFunctionPreview.previewSay("ERROR [P4O2C_TOO_MANY_STEPS] " + name);
            return;
        }
        let plan = "";
        for (let i = 0; i < nodes.length; i++) {
            let node = nodes[i];
            let issues = MCFunctionValidator.validateCommand(node);
            if (MCFunctionValidator.hasError(issues)) {
                MCFunctionPreview.previewSay("ERROR [P4O2C_VALIDATION] " + name + " step=" + (i + 1));
                return;
            }
            // Exact canonical command line from AST. No per-command block-string assembly.
            let line = MCFunctionCompiler.compileCommand(node);
            if (!line || line.length == 0 || line != line.trim() ||
                line.charAt(0) == "/" || line.indexOf("\n") >= 0 ||
                line.indexOf("\r") >= 0 || line.indexOf("\u0000") >= 0 ||
                line.indexOf("@initiator") >= 0) {
                MCFunctionPreview.previewSay("ERROR [P4O2C_BAD_LINE] " + name + " step=" + (i + 1));
                return;
            }
            let part = encodeUtf16(line);
            if (plan.length > 0) plan += ".";
            plan += part;
            if (plan.length > LEGACY_MAX_PACKET) {
                MCFunctionPreview.previewSay("ERROR [P4O2C_PACKET_LIMIT] " + name);
                return;
            }
        }
        sequence++;
        if (sequence > 999999) sequence = 1;
        let requestId = "q" + sessionToken + "_" + sequence;
        lastId = requestId;
        trace("PLAN_READY", requestId);
        if (receiptMode) {
            inFlight = true;
            if (ackTransport == AckTransport.Scoreboard) {
                // Arm this exact request; overwrites stale DONE/ERROR with PENDING.
                let fake = scoreFakePlayer(requestId);
                let cmd = "scoreboard players set " + fake + " " + SCORE_OBJECTIVE + " 0";
                let test = "scoreboard players test " + fake + " " + SCORE_OBJECTIVE + " 0 0";
                if (!player.execute(cmd) || !player.execute(test)) {
                    inFlight = false;
                    lastReceipt = AckStatus.Unsupported;
                    MCFunctionPreview.previewSay("ERROR [P4O2F_ARM_FAILED] id=" + requestId);
                    return;
                }
            } else if (ackTransport == AckTransport.PlayerScoreboard) {
                // Two player-identity scores: PENDING and a request-specific code.
                // No global fake-player slot. Do not send unless both arm checks pass.
                let code = playerRequestCode(requestId);
                let armN = "scoreboard players set @s " + PLAYER_NONCE_OBJECTIVE + " " + code;
                let testN = "scoreboard players test @s " + PLAYER_NONCE_OBJECTIVE + " " + code + " " + code;
                let armA = "scoreboard players set @s " + PLAYER_ACK_OBJECTIVE + " 0";
                let testA = "scoreboard players test @s " + PLAYER_ACK_OBJECTIVE + " 0 0";
                if (!player.execute(armN) || !player.execute(testN) ||
                    !player.execute(armA) || !player.execute(testA)) {
                    resetPlayerScoreboardAck();
                    inFlight = false;
                    lastReceipt = AckStatus.Unsupported;
                    MCFunctionPreview.previewSay("ERROR [P4O2H_ARM_FAILED] id=" + requestId);
                    return;
                }
            } else {
                // Legacy TAG fallback: remove only this request's stale receipts.
                player.execute("tag @s remove " + ACK_DONE + requestId);
                player.execute("tag @s remove " + ACK_ERROR + requestId);
            }
        }
        // The single, tested P2c-4-style yield occurs before one batch,
        // NOT between individual commands; avoids fabricating a per-line delay.
        trace("BEFORE_YIELD", requestId);
        loops.pause(1);
        let eventId = EVENT_ID;
        if (receiptMode && ackTransport == AckTransport.Scoreboard)
            eventId = SCORE_EVENT_ID;
        if (receiptMode && ackTransport == AckTransport.PlayerScoreboard)
            eventId = PLAYER_SCORE_EVENT_ID;
        let frame = "scriptevent " + eventId + " " + requestId + " " + plan;
        if (frame.length > MAX_NATIVE_CHARS) {
            inFlight = false;
            lastReceipt = AckStatus.Rejected;
            MCFunctionPreview.previewSay("ERROR [P4O2C_LEGACY_FRAME_LIMIT] Use player ACK chunk transport.");
            return;
        }
        trace("SEND_BEGIN", requestId);
        MCFunctionTickingAreaSession.notePotentialChanges(nodes);
        let submitted = player.execute(frame);
        trace(submitted ? "SEND_RETURN_TRUE" : "SEND_RETURN_FALSE", requestId);
        if (!submitted) {
            if (receiptMode && ackTransport == AckTransport.Scoreboard)
                resetScoreboardAck(requestId);
            else if (receiptMode && ackTransport == AckTransport.PlayerScoreboard)
                resetPlayerScoreboardAck();
            inFlight = false;
            lastReceipt = AckStatus.SendFailed;
            MCFunctionPreview.previewSay("ERROR [P4O2C_SEND] " + name + " id=" + requestId);
            return;
        }
        lastReceipt = AckStatus.Submitted;
        if (receiptMode) {
            // This is synchronous waiting for a VERIFIED readback, not a callback
            // from ScriptEvent. Do not allow another request in this wait window.
            lastReceipt = waitReceipt(name, requestId);
            inFlight = false;
            trace("RECEIPT_RETURN status=" + lastReceipt, requestId);
            return;
        }
        if (!introShown) {
            introShown = true;
            MCFunctionPreview.previewSay(
                "INFO [P4O2C_SUBMITTED] Non-ACK mode; use opt-in P4O2D readback for confirmation."
            );
        }
    }
}
