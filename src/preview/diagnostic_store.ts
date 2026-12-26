/**
 * Preview-only diagnostic store.
 *
 * Purpose:
 * - keep detailed validation diagnostics out of the normal chat flow
 * - preserve one current diagnostic set per FunctionFile
 * - provide ? for whole-project diagnostics; bad names show
 *   their own errors through diagnostic-only chat handlers
 *
 * This is derived Preview/editor state. It is NOT Minecraft Command AST data and
 * must never be emitted into .mcfunction output.
 */
namespace MCFunctionDiagnostics {
    export enum DiagnosticSource {
        Definition = 0,
        Project = 1,
        Preview = 2,
        Runtime = 3
    }

    export interface DiagnosticRecord {
        functionName: string;
        level: MCFunctionValidator.ValidationLevel;
        code: string;
        message: string;
        messageKo?: string;
        messageJa?: string;
        source: DiagnosticSource;
    }

    let records: DiagnosticRecord[] = [];
    let standaloneBlockStateWarnings: string[] = [];
    let standaloneWarningSlot = 0;
    let knownFunctionNames: string[] = [];
    let chatRegistered = false;
    // Page events stay registered for this MakeCode run, even if diagnostics
    // later shrink. Never register the same ?N command twice.
    let highestRegisteredPage = 0;

    // Derived PREVIEW presentation cache. The original DiagnosticRecords remain
    // authoritative; cache values never enter the AST or the .mcfunction output.
    // Rebuilt when diagnostics change, NOT when the player types ? or name?.
    let cachedPageTexts: string[] = [];
    let cachedDetailNames: string[] = [];
    let cachedDetailLines: string[][] = [];
    let cachedSeverity: string[] = [];

    /** Short user-facing command for the whole-project diagnostic viewer. */
    export function allDiagnosticsChatCommandName(): string {
        return "?";
    }

    export function isReservedChatCommand(name: string): boolean {
        if (name == allDiagnosticsChatCommandName()) return true;
        // A ? followed entirely by decimal digits belongs to the page viewer.
        // Validate only on function definition/registration, never during chat
        // queries; ordinary function names retain their previous behavior.
        if (!name || name.length < 2 || name.charAt(0) != "?") return false;
        for (let i = 1; i < name.length; i++) {
            if ("0123456789".indexOf(name.charAt(i), 0) < 0) return false;
        }
        return true;
    }

    /** Register a number-specific chat event without requiring any chat args. */
    function registerPageChat(page: number): void {
        player.onChat("?" + page, function () {
            showPage(page);
        });
    }

    /**
     * Register only pages that actually exist in the current cached summary.
     * Called after cache changes, not when the player asks to see a page.
     * Registrations are monotonic because MakeCode does not unregister onChat.
     */
    function ensurePageChatsRegistered(): void {
        if (!chatRegistered) return;
        let pages = cachedPageTexts.length;
        if (pages < 1) pages = 1;
        for (let page = highestRegisteredPage + 1; page <= pages; page++) {
            registerPageChat(page);
            highestRegisteredPage = page;
        }
    }

    /**
     * Register the global viewer once. The literal ? (page one) has zero
     * arguments, and ?1, ?2, ?10... are independent zero-argument commands.
     * This avoids Education's required-argument error for ? N.
     */
    export function ensureChatRegistered(): void {
        if (chatRegistered) return;
        chatRegistered = true;
        player.onChat(allDiagnosticsChatCommandName(), function () {
            showAll();
        });
        ensurePageChatsRegistered();
    }

    function rememberFunction(name: string): void {
        for (let i = 0; i < knownFunctionNames.length; i++) {
            if (knownFunctionNames[i] == name) return;
        }
        knownFunctionNames.push(name);
    }

    /** Replace only this function's Definition diagnostics. */
    export function replaceDefinitionIssues(
        functionName: string,
        issues: MCFunctionValidator.ValidationIssue[]
    ): void {
        rememberFunction(functionName);

        let kept: DiagnosticRecord[] = [];
        for (let i = 0; i < records.length; i++) {
            let current = records[i];
            if (
                current.functionName == functionName &&
                current.source == DiagnosticSource.Definition
            ) {
                continue;
            }
            kept.push(current);
        }
        records = kept;

        for (let i = 0; i < issues.length; i++) {
            records.push({
                functionName: functionName,
                level: issues[i].level,
                code: issues[i].code,
                message: issues[i].message,
                messageKo: issues[i].messageKo,
                messageJa: issues[i].messageJa,
                source: DiagnosticSource.Definition
            });
        }
        // All affected display strings are prepared during definition update.
        refreshFunctionDisplayCache(functionName);
        rebuildPageCache();
    }

    /** Future Preview/Runtime adapters may append non-definition diagnostics here. */
    export function add(
        functionName: string,
        level: MCFunctionValidator.ValidationLevel,
        code: string,
        message: string,
        source: DiagnosticSource
    ): void {
        rememberFunction(functionName);

        for (let i = 0; i < records.length; i++) {
            let current = records[i];
            if (
                current.functionName == functionName &&
                current.level == level &&
                current.code == code &&
                current.message == message &&
                current.source == source
            ) {
                return;
            }
        }

        records.push({
            functionName: functionName,
            level: level,
            code: code,
            message: message,
            source: source
        });
        refreshFunctionDisplayCache(functionName);
        rebuildPageCache();
    }

    export function countLevel(level: MCFunctionValidator.ValidationLevel): number {
        let count = 0;
        for (let i = 0; i < records.length; i++) {
            if (records[i].level == level) count++;
        }
        return count;
    }

    export function countFunctionLevel(
        functionName: string,
        level: MCFunctionValidator.ValidationLevel
    ): number {
        let count = 0;
        for (let i = 0; i < records.length; i++) {
            if (
                records[i].functionName == functionName &&
                records[i].level == level
            ) count++;
        }
        return count;
    }

    export function functionIssueCount(functionName: string): number {
        let count = 0;
        for (let i = 0; i < records.length; i++) {
            if (records[i].functionName == functionName) count++;
        }
        return count;
    }

    function levelText(level: MCFunctionValidator.ValidationLevel): string {
        if (level == MCFunctionValidator.ValidationLevel.Error) return "ERROR";
        if (level == MCFunctionValidator.ValidationLevel.Warning) return "WARNING";
        return "INFO";
    }

    function sourceText(source: DiagnosticSource): string {
        if (source == DiagnosticSource.Project) return "PROJECT";
        if (source == DiagnosticSource.Preview) return "PREVIEW";
        if (source == DiagnosticSource.Runtime) return "RUNTIME";
        return "DEFINITION";
    }

    /**
     * Localize the viewer separately from recorded validation details.
     * Diagnostic codes and Validator messages remain untouched source data.
     * Changing the display language should not change the AST or diagnostics.
     */
    function uiText(key: string): string {
        if (key == "notExecuted") return MCFunctionNotice.text("진단만 표시했습니다. 명령은 실행하지 않았습니다.",
            "Diagnostic only; not executed.", "診断を表示しました。コマンドは実行していません。");
        if (key == "allowed") return MCFunctionNotice.text("실행 가능.", "execution allowed.", "実行できます。");
        if (key == "blocked") return MCFunctionNotice.text("실행 차단.", "execution blocked.", "実行できません。");
        if (key == "noProblems") return MCFunctionNotice.text("문제 없음.", "no problems found.", "問題はありません。");
        if (key == "allHint") return MCFunctionNotice.text("전체: ? 또는 ?1, ?2… 개별 함수: 함수이름? (공백 없음).",
            "All: ? or ?1, ?2... One: functionName? (no space).", "全体: ? または ?1、?2… 関数別: 関数名?（空白なし）。");
        if (key == "diagTitle") return "DIAG";
        if (key == "pageTitle") return MCFunctionNotice.text("페이지", "page", "ページ");
        if (key == "nextPage") return MCFunctionNotice.text("다음: ?", "Next: ?", "次: ?");
        if (key == "detailsHint") return MCFunctionNotice.text("상세: 함수이름?", "Details: functionName?", "詳細: 関数名?");
        return key;
    }

    function summaryCounts(errors: number, warnings: number, info: number): string {
        return MCFunctionNotice.format(MCFunctionNotice.text("오류 {0}개, 경고 {1}개, 정보 {2}개.",
            "{0} error(s), {1} warning(s), {2} info.", "エラー {0} 件、警告 {1} 件、情報 {2} 件。"),
            ["" + errors, "" + warnings, "" + info]);
    }

    export function refreshNoticeLanguage(): void {
        standaloneBlockStateWarnings = [];
        standaloneWarningSlot = 0;
        for (let i = 0; i < cachedDetailNames.length; i++) refreshFunctionDisplayCache(cachedDetailNames[i]);
        rebuildPageCache();
    }

    /**
     * Minecraft Education may interpret selectors and [] in player.say() as
     * command syntax. Use a short tellraw ONLY for such text; ordinary lines
     * use player.say(), avoiding the stalled long-tellraw path observed in game.
     */
    function needsLiteralOutput(line: string): boolean {
        // Do not execute a nested series of comparisons for EVERY character
        // when the player queries a prepared diagnostic. Minecraft MakeCode
        // supports String.indexOf(): one fast lookup per special character.
        // Preserve the same seven literal-safety characters as before.
        return line.indexOf("@", 0) >= 0 ||
            line.indexOf("[", 0) >= 0 ||
            line.indexOf("]", 0) >= 0 ||
            line.indexOf("{", 0) >= 0 ||
            line.indexOf("}", 0) >= 0 ||
            line.indexOf("\"", 0) >= 0 ||
            line.indexOf("\\", 0) >= 0;
    }

    /**
     * Bound EVERY individual message, including a single exceptionally long
     * Validator issue. 100 is a conservative probe size, not a measured API
     * maximum. Avoid unsupported PXT string helpers such as lastIndexOf().
     */
    function emitDiagnosticLine(line: string): void {
        if (line.length == 0) return;
        const maxChars = 100;
        let literal = needsLiteralOutput(line);
        let start = 0;
        while (start < line.length) {
            let end = start + maxChars;
            if (end > line.length) end = line.length;

            // Prefer a word boundary without deleting a single input character.
            if (end < line.length) {
                let boundary = -1;
                let lower = start + 60;
                for (let j = end; j > lower; j--) {
                    if (line.charAt(j - 1) == " ") {
                        boundary = j;
                        break;
                    }
                }
                if (boundary > start) end = boundary;
            }

            let part = "";
            for (let i = start; i < end; i++) {
                part = part + line.charAt(i);
            }
            if (literal) {
                // Existing RawText serializer preserves @, [], quotes, etc.
                // A bounded payload avoids one large, blocking tellraw command.
                MCFunctionPreview.previewSay(part);
            } else {
                // No brackets/selectors go through the SAY parser.
                player.say("DIAG " + part);
            }
            start = end;
        }
    }

    /**
     * One display adapter for ?, functionName?, and legacy diagnostic routes.
     * This is Preview-only text: it must never enter the .mcfunction Compiler.
     */
    function showLines(lines: string[]): void {
        for (let i = 0; i < lines.length; i++) {
            let line = lines[i];
            let begin = 0;
            for (let j = 0; j < line.length; j++) {
                let ch = line.charAt(j);
                if (ch == "\n" || ch == "\r") {
                    let part = "";
                    for (let k = begin; k < j; k++) part = part + line.charAt(k);
                    emitDiagnosticLine(part);
                    begin = j + 1;
                }
            }
            let last = "";
            for (let k = begin; k < line.length; k++) last = last + line.charAt(k);
            emitDiagnosticLine(last);
        }
    }

    /**
     * Show only one FunctionFile's actual stored issues when the user types its
     * invalid function name. This never invokes the function's command plan.
     */
    export function showFunction(functionName: string): void {
        let errors = countFunctionLevel(functionName, MCFunctionValidator.ValidationLevel.Error);
        let warnings = countFunctionLevel(functionName, MCFunctionValidator.ValidationLevel.Warning);
        let info = countFunctionLevel(functionName, MCFunctionValidator.ValidationLevel.Info);

        let lines: string[] = [];
        lines.push(
            "mcfunction " + functionName + ": " + uiText("blocked") + " " +
            summaryCounts(errors, warnings, info)
        );

        let found = false;
        for (let i = 0; i < records.length; i++) {
            let current = records[i];
            if (current.functionName != functionName) continue;
            found = true;
            lines.push(
                levelText(current.level) + " " + current.code +
                " " + sourceText(current.source) + ": " + MCFunctionNotice.diagnosticText(current.message, current.messageKo, current.messageJa)
            );
        }
        if (!found) {
            lines.push(
                MCFunctionNotice.format(MCFunctionNotice.text(
                    "{0}의 진단 상세 기록이 없습니다. 전체 진단은 {1}를 입력하세요.",
                    "No stored diagnostic details for {0}. Use {1} for project diagnostics.",
                    "{0} の診断記録がありません。プロジェクトの診断は {1} を入力してください。"),
                    [functionName, allDiagnosticsChatCommandName()])
            );
        }
        showLines(lines);
    }

    /**
     * Show WARNING / INFO details for a valid FunctionFile on explicit chat
     * invocation only. Its caller must still run the prepared handler afterward.
     *
     * Do not use this from FunctionFile.runPreview(): nested function and
     * tick.json calls must not generate repeated user-facing diagnostics.
     */
    export function showRunnableIssues(functionName: string): void {
        let warnings = countFunctionLevel(
            functionName, MCFunctionValidator.ValidationLevel.Warning
        );
        let info = countFunctionLevel(
            functionName, MCFunctionValidator.ValidationLevel.Info
        );
        if (warnings == 0 && info == 0) return;

        let lines: string[] = [];
        lines.push(
            "mcfunction " + functionName + ": " + summaryCounts(0, warnings, info) + " " + uiText("allowed")
        );

        for (let i = 0; i < records.length; i++) {
            let current = records[i];
            if (current.functionName != functionName) continue;
            if (current.level != MCFunctionValidator.ValidationLevel.Warning &&
                current.level != MCFunctionValidator.ValidationLevel.Info) continue;

            lines.push(
                levelText(current.level) + " " + current.code +
                " " + sourceText(current.source) + ": " + MCFunctionNotice.diagnosticText(current.message, current.messageKo, current.messageJa)
            );
        }
        showLines(lines);
    }

    /**
     * Fast read-only detail viewer: no diagnostic scans or string assembly at
     * chat time. Validator message text and error codes remain unmodified.
     */
    export function showFunctionDetailsOnly(functionName: string): void {
        for (let i = 0; i < cachedDetailNames.length; i++) {
            if (cachedDetailNames[i] != functionName) continue;
            let prepared = cachedDetailLines[i];
            for (let j = 0; j < prepared.length; j++) {
                emitCompactLine(prepared[j]);
            }
            return;
        }
        // Unknown names are not registered as name? handlers, but preserve the
        // previous helper behavior for direct calls in other code.
        emitCompactLine(
            uiText("diagTitle") + " " + functionName + " E0 W0 I0. " +
            uiText("noProblems") + " " + uiText("notExecuted")
        );
    }

    /**
     * An invalid FunctionFile may never execute its commands. Use the same
     * compact, literal-safe diagnostic output path as functionName? rather than
     * Preview.previewSay(), whose JSON-escape per-character loop and tellraw
     * processing can stall Minecraft Education chat handlers.
     *
     * This is a Preview-only notification and does not change Validator, AST,
     * Compiler, diagnostic records, or the generated .mcfunction output.
     */
    export function showBlockedExecutionHint(functionName: string): void {
        emitCompactLine(
            "mcfunction " + functionName + ": " + uiText("blocked") + " " +
            MCFunctionNotice.format(MCFunctionNotice.text("상세 내역은 {0}?를 입력하세요.",
                "Type {0}? for details.", "詳細は {0}? を入力してください。"), [functionName])
        );
    }

    /** Prefer one short SAY call; preserve literal []/@/JSON via existing tellraw. */
    function emitCompactLine(line: string): void {
        const maxCompactChars = 145; // Conservative probe threshold, not a protocol limit.
        if (line.length <= maxCompactChars) {
            if (needsLiteralOutput(line)) MCFunctionPreview.previewSay(line);
            else player.say(line);
        } else {
            // Preserve ALL characters rather than truncating long translated text.
            emitDiagnosticLine(line);
        }
    }

    /** Use the same bounded, literal-safe display path for direct block-state errors. */
    export function showStandaloneBlockStateIssue(issue: MCFunctionValidator.ValidationIssue): boolean {
        if (issue.code != "BLOCK_STATE_TYPE_MISMATCH" && issue.code != "BLOCK_STATE_VALUE_INVALID" &&
            issue.code != "BLOCK_STATE_NOT_APPLICABLE" && issue.code != "BLOCK_STATE_UNKNOWN" &&
            issue.code != "NATIVE_ITEM_DATA_OVERRIDE" && issue.code != "NATIVE_BLOCK_STATE_OVERRIDE") return false;

        if (issue.level == MCFunctionValidator.ValidationLevel.Warning) {
            let identity = issue.code + ": " + issue.message;
            // Keep a bounded recent cache to avoid flooding chat in repeated direct commands.
            for (let i = 0; i < standaloneBlockStateWarnings.length; i++) {
                if (standaloneBlockStateWarnings[i] == identity) return true;
            }
            if (standaloneBlockStateWarnings.length < 64) {
                standaloneBlockStateWarnings.push(identity);
            } else {
                standaloneBlockStateWarnings[standaloneWarningSlot] = identity;
                standaloneWarningSlot = (standaloneWarningSlot + 1) % 64;
            }
        }

        emitCompactLine(levelText(issue.level) + " " + issue.code + ": " +
            MCFunctionNotice.diagnosticText(issue.message, issue.messageKo, issue.messageJa));
        return true;
    }

    /** Captured FunctionFile diagnostics are displayed through the existing ? viewer. */
    export function showStandaloneBlockStateWarnings(issues: MCFunctionValidator.ValidationIssue[]): void {
        for (let i = 0; i < issues.length; i++) {
            if (issues[i].level == MCFunctionValidator.ValidationLevel.Warning) {
                showStandaloneBlockStateIssue(issues[i]);
            }
        }
    }

    /**
     * Prepare complete display messages (including compact issue groups) BEFORE
     * chat query time. 145 is still only a conservative probe threshold.
     */
    function prepareCompactIssues(header: string, issues: string[]): string[] {
        const maxCompactChars = 145;
        let result: string[] = [];
        let pending = header;
        for (let i = 0; i < issues.length; i++) {
            let addition = " | " + issues[i];
            if (pending.length + addition.length <= maxCompactChars) {
                pending = pending + addition;
            } else {
                if (pending.length > 0) result.push(pending);
                pending = issues[i];
            }
        }
        if (pending.length > 0) result.push(pending);
        return result;
    }

    /**
     * Cache a single function's detail strings after a diagnostic mutation.
     * This scans records once; it does not rebuild every other function's details.
     */
    function refreshFunctionDisplayCache(functionName: string): void {
        let errors = 0;
        let warnings = 0;
        let info = 0;
        let issueLines: string[] = [];
        for (let r = 0; r < records.length; r++) {
            let current = records[r];
            if (current.functionName != functionName) continue;
            if (current.level == MCFunctionValidator.ValidationLevel.Error) errors++;
            else if (current.level == MCFunctionValidator.ValidationLevel.Warning) warnings++;
            else if (current.level == MCFunctionValidator.ValidationLevel.Info) info++;
            issueLines.push(
                levelText(current.level) + " " + current.code + " " +
                sourceText(current.source) + ": " + MCFunctionNotice.diagnosticText(current.message, current.messageKo, current.messageJa)
            );
        }

        let detailHeader = uiText("diagTitle") + " " + functionName +
            " E" + errors + " W" + warnings + " I" + info + ".";
        let prepared: string[] = [];
        if (issueLines.length == 0) {
            prepared.push(
                detailHeader + " " + uiText("noProblems") + " " + uiText("notExecuted")
            );
        } else {
            prepared = prepareCompactIssues(
                detailHeader + " " + uiText("notExecuted"), issueLines
            );
        }

        let index = -1;
        for (let i = 0; i < cachedDetailNames.length; i++) {
            if (cachedDetailNames[i] == functionName) {
                index = i;
                break;
            }
        }
        if (index < 0) {
            index = cachedDetailNames.length;
            cachedDetailNames.push(functionName);
            cachedDetailLines.push(prepared);
            cachedSeverity.push("");
        } else {
            cachedDetailLines[index] = prepared;
        }

        if (errors > 0) cachedSeverity[index] = "E";
        else if (warnings > 0) cachedSeverity[index] = "W";
        else if (info > 0) cachedSeverity[index] = "I";
        else cachedSeverity[index] = "";
    }

    /**
     * Prepare whole-project page strings when records change, not on chat.
     * Per-definition rebuild cost is proportional to stored data, rather than
     * rescanning every record once per function on every definition update.
     */
    function rebuildPageCache(): void {
        let errors = 0;
        let warnings = 0;
        let info = 0;
        for (let r = 0; r < records.length; r++) {
            if (records[r].level == MCFunctionValidator.ValidationLevel.Error) errors++;
            else if (records[r].level == MCFunctionValidator.ValidationLevel.Warning) warnings++;
            else if (records[r].level == MCFunctionValidator.ValidationLevel.Info) info++;
        }
        let summary = uiText("diagTitle") + " E" + errors + " W" + warnings + " I" + info;
        let affectedNames: string[] = [];
        let affectedLevels: string[] = [];
        for (let f = 0; f < cachedDetailNames.length; f++) {
            if (cachedSeverity[f].length == 0) continue;
            affectedNames.push(cachedDetailNames[f]);
            affectedLevels.push(cachedSeverity[f]);
        }
        cachedPageTexts = [];
        if (affectedNames.length == 0) {
            cachedPageTexts.push(summary + ". " + uiText("noProblems"));
            return;
        }

        const pageSize = 3;
        let pages = Math.floor((affectedNames.length + pageSize - 1) / pageSize);
        for (let p = 1; p <= pages; p++) {
            let out = summary + " " + uiText("pageTitle") + " " + p + "/" + pages + ": ";
            let start = (p - 1) * pageSize;
            let end = start + pageSize;
            if (end > affectedNames.length) end = affectedNames.length;
            for (let i = start; i < end; i++) {
                if (i > start) out += "; ";
                out += affectedNames[i] + " " + affectedLevels[i];
            }
            if (p < pages) out += ". " + uiText("nextPage") + (p + 1);
            else out += ". " + uiText("detailsHint");
            cachedPageTexts.push(out);
        }
        // New diagnostic pages become directly addressable as ?2, ?3, ...
        // without changing the already working bare-? event.
        ensurePageChatsRegistered();
    }

    /** Page reads are O(1) apart from a bounded display adapter call. */
    export function showPage(page: number): void {
        let pages = cachedPageTexts.length;
        if (pages < 1) {
            // No FunctionFile has been defined yet.
            emitCompactLine(uiText("diagTitle") + " E0 W0 I0. " + uiText("noProblems"));
            return;
        }
        if (page < 1 || page > pages || page != Math.floor(page)) {
            emitCompactLine(uiText("diagTitle") + " " + MCFunctionNotice.format(MCFunctionNotice.text(
                "잘못된 페이지입니다. ?1부터 ?{0}까지 입력할 수 있습니다.",
                "Invalid page. Use ?1 through ?{0}.",
                "無効なページです。?1 から ?{0} まで入力できます。"), ["" + pages]));
            return;
        }
        emitCompactLine(cachedPageTexts[page - 1]);
    }

    /** Final summary only, called once by Preview.ready() after definitions. */
    export function showReadyGuide(): void {
        let errors = countLevel(MCFunctionValidator.ValidationLevel.Error);
        let warnings = countLevel(MCFunctionValidator.ValidationLevel.Warning);
        let info = countLevel(MCFunctionValidator.ValidationLevel.Info);
        if (errors + warnings + info == 0) return;
        showLines([
            "DIAG " + summaryCounts(errors, warnings, info) + " " + uiText("allHint")
        ]);
    }

    /** Short project summary, invoked by the ? chat command. */
    export function showAll(): void {
        showPage(1);
    }

}
