/**
 * P2b V4 HUFF: two-phase live readback for Minecraft Education MakeCode.
 * Requests do not wait; a bounded synchronous read can still take visible time.
 * This is Preview-only runtime metadata, NEVER a Minecraft Command AST node.
 * P2b FAST cbxq3 is in-game PASS; this V4 codec needs separate game verification.
 *
 * V4 wire cbxq4; requires a compatible receiver (not old cbxq2/cbxq3).
 * SCALAR_V1 supports Daytime/KeepInventory; SCALAR_SCORE_V2 adds score values.
 * The score request reuses the shared PlayerTarget AST, with explicit limits.
 * DATA_LIST_V3 adds the bounded paged list receiver (modes 0/1/2).
 * DATA_HUFF_V4 also emits existing Huffman mode 3 when it uses fewer probes.
 * DATA_TAG_V5 adds exact requesting-player tag membership as a Boolean.
 * DATA_RULE_V6 adds Registry-typed Boolean/integer gamerule queries.
 * Each receiving pack needs its own in-game verification.
 * Fast64 alphabet, ASCII7, full UTF-16; scalar numbers/booleans have dedicated wire.
 * Two-phase contract (no worker / loops.pause / busy wait):
 *   ticket = request(kind, page);
 *   // In a later player.onChat callback or other user event:
 *   result = tryRead(ticket);
 * Readback is explicitly bounded to two UTF-16 strings of <=32 code units each.
 * It relies on calibrated player.execute("testfor @s[tag=...]")
 * boolean behavior, NOT direct text extraction from game chat.
 */
//% color=#477D95 weight=92 icon="\uf002" block="LIVE QUERY"
namespace MCFunctionLiveQuery {
    const MAX_PAGE = 99;
    const PAGE_SIZE = 2;
    const MAX_UNITS = 32;
    const MAX_WAIT_TICKS = 1200;
    let seq = 0;
    let calibrated = false;
    let probeCalls = 0;
    // The compact 64-symbol alphabet covers normal ID, objective, tag and user names.
    const FAST_ALPHABET = "abcdefghijklmnopqrstuvwxyz0123456789_-ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    // P2b V4: static Huffman/trigram token tree. Data is mirrored in the pack.
    // No runtime network request, worker, or file writes are involved.
    const HUFF_TOKENS: string[] = ["minecraft:","minecraft","objective","_money","player","_test","admin","score","world","_dev","_one","fake","test","cbx","tag"," ","-",".","/","0","1","2","3","4","5","6","7","8","9",":","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","_","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z","<ESC>"];
    const HUFF_ZERO: number[] = [1,2,3,55,5,6,-1,8,15,29,11,145,13,54,-1,146,17,18,19,34,-1,164,58,-1,25,150,27,28,-1,30,31,52,33,-1,-1,60,135,138,39,-1,47,76,142,44,45,46,-1,48,49,151,51,-1,-1,-1,-1,56,-1,-1,-1,-1,61,62,63,64,-1,-1,67,-1,-1,70,71,-1,-1,74,-1,-1,77,78,-1,-1,81,-1,-1,84,-1,165,87,-1,-1,90,91,92,-1,-1,95,-1,-1,98,99,-1,-1,102,-1,-1,105,106,107,108,-1,-1,111,-1,-1,114,115,-1,-1,118,-1,-1,121,122,123,-1,-1,126,-1,-1,129,130,-1,-1,133,-1,-1,158,-1,-1,139,-1,-1,-1,-1,-1,-1,-1,147,-1,-1,-1,-1,-1,153,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
    const HUFF_ONE: number[] = [7,35,24,4,141,162,-1,40,9,10,159,12,163,14,-1,16,21,155,148,20,-1,22,23,-1,152,26,59,57,-1,137,144,32,53,-1,-1,36,37,38,83,-1,41,42,43,140,161,65,-1,69,66,50,149,-1,-1,-1,-1,160,-1,-1,-1,-1,104,89,85,166,-1,-1,68,-1,-1,73,72,-1,-1,75,-1,-1,80,79,-1,-1,82,-1,-1,156,-1,86,88,-1,-1,97,94,93,-1,-1,96,-1,-1,101,100,-1,-1,103,-1,-1,120,113,110,109,-1,-1,112,-1,-1,117,116,-1,-1,119,-1,-1,128,125,124,-1,-1,127,-1,-1,132,131,-1,-1,134,-1,-1,136,-1,-1,143,-1,-1,-1,-1,-1,-1,-1,154,-1,-1,-1,-1,-1,157,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1];
    const HUFF_SYMBOL: number[] = [-1,-1,-1,-1,-1,-1,0,-1,-1,-1,-1,-1,-1,-1,1,-1,-1,-1,-1,-1,2,-1,-1,3,-1,-1,-1,-1,4,-1,-1,-1,-1,5,6,-1,-1,-1,-1,7,-1,-1,-1,-1,-1,-1,8,-1,-1,-1,-1,9,10,11,12,-1,13,14,15,16,-1,-1,-1,-1,17,18,-1,19,20,-1,-1,21,22,-1,23,24,-1,-1,25,26,-1,27,28,-1,29,-1,-1,30,31,-1,-1,-1,32,33,-1,34,35,-1,-1,36,37,-1,38,39,-1,-1,-1,-1,40,41,-1,42,43,-1,-1,44,45,-1,46,47,-1,-1,-1,48,49,-1,50,51,-1,-1,52,53,-1,54,55,-1,56,57,-1,58,59,60,61,62,63,64,-1,65,66,67,68,69,-1,70,71,72,73,74,75,76,77,78,79,80,81,82,83];
    const HUFF_ESCAPE_INDEX = 83;
    const MAX_HUFF_BITS = 768;


    export enum Kind {
        //% block="online players (/list)"
        Players = 0,
        //% block="scoreboard objectives"
        Objectives = 1,
        //% block="scoreboard participants"
        Participants = 2,
        //% block="my tags"
        MyTags = 3,
        //% block="daytime"
        Daytime = 4,
        //% block="keepInventory gamerule"
        KeepInventory = 5,
        //% block="scoreboard value (use request score block)"
        ScoreboardValue = 6,
        //% block="own tag present (use request own tag block)"
        OwnTagPresent = 7,
        //% block="Boolean gamerule (use request gamerule block)"
        GameruleBoolean = 8,
        //% block="integer gamerule (use request gamerule block)"
        GameruleInteger = 9,
        PackCount = 10,
        Weather = 11,
        ClosestBiome = 12
    }

    export class Ticket {
        token: string;
        kind: Kind;
        page: number;
        started: number;
        sent: boolean;
        closed: boolean;
        failure: string;
        constructor(token: string, kind: Kind, page: number, sent: boolean, failure: string) {
            this.token = token;
            this.kind = kind;
            this.page = page;
            this.started = gameplay.timeQuery(TimeQuery.GameTime);
            this.sent = sent;
            this.closed = false;
            this.failure = failure;
        }
    }
    export class Result {
        status: string;
        ready: boolean;
        ok: boolean;
        total: number;
        items: string[];
        numberValue: number;
        booleanValue: boolean;
        probeCalls: number;
        readTicks: number;
        kind: Kind;
        page: number;
        constructor(kind: Kind, page: number) {
            this.kind = kind;
            this.page = page;
            this.status = "PENDING";
            this.ready = false;
            this.ok = false;
            this.total = 0;
            this.items = [];
            this.numberValue = 0;
            this.booleanValue = false;
            this.probeCalls = 0;
            this.readTicks = 0;
        }
    }

    function sourceToken(): string {
        seq++;
        if (seq > 9999) seq = 1;
        return "cbxq4" + gameplay.timeQuery(TimeQuery.GameTime) + "x" + seq + "x" +
            (Math.floor(Math.random() * 900000) + 100000);
    }
    function validPage(page: number): boolean {
        return page >= 0 && page <= MAX_PAGE && page % 1 == 0;
    }
    function op(kind: Kind): string {
        if (kind == Kind.Players) return "players";
        if (kind == Kind.Objectives) return "objectives";
        if (kind == Kind.Participants) return "participants";
        if (kind == Kind.MyTags) return "tags_self";
        if (kind == Kind.Daytime) return "time_daytime";
        if (kind == Kind.KeepInventory) return "rule_keepinventory";
        return "";
    }
    function probe(tag: string): boolean {
        probeCalls++;
        return player.execute("testfor @s[tag=" + tag + "]");
    }
    function bits(prefix: string, width: number): number {
        let result = 0;
        let power = 1;
        for (let bit = 0; bit < width; bit++) {
            if (probe(prefix + bit)) result += power;
            power *= 2;
        }
        return result;
    }
    function checksum(items: string[], total: number, page: number): number {
        let sum = (total + page * 17 + items.length * 19) % 256;
        for (let i = 0; i < items.length; i++) {
            let value = items[i];
            sum = (sum * 31 + value.length) % 256;
            for (let j = 0; j < value.length; j++) sum = (sum * 31 + value.charCodeAt(j)) % 256;
        }
        return sum;
    }
    function ack(ticket: Ticket): void {
        player.execute("scriptevent cbxq4:ack " + ticket.token);
        ticket.closed = true;
    }

    /** Test the Boolean testfor transport before receiving any UTF-16 packet. */
    //% blockId=cbxq2_calibrate
    //% block="LIVE QUERY calibrate tag channel"
    //% weight=100
    //% blockHidden=true
    //% hidden=true
    export function calibrate(): boolean {
        let yes = player.execute("testfor @s");
        let no = player.execute("testfor @s[tag=cbxq2_absent_marker_819273]");
        calibrated = yes && !no;
        return calibrated;
    }
    //% blockId=cbxq2_ping
    //% block="LIVE QUERY ping behavior pack"
    //% weight=95
    //% blockHidden=true
    //% hidden=true
    export function ping(): boolean {
        return player.execute("scriptevent cbxq4:ping MAKECODE");
    }

    /** Ask the receiver to display the full list directly to the requester. */
    export function requestPlayerListDisplay(): boolean {
        const token = sourceToken();
        return player.execute("scriptevent cbxq4:req " + token + "|players_display|0");
    }

    /** Requests a snapshot. No read or waiting occurs in this call. */
    //% blockId=cbxq2_begin
    //% block="LIVE QUERY request $kind page $page"
    //% page.defl=0
    //% weight=90
    //% blockHidden=true
    //% hidden=true
    export function request(kind: Kind, page: number): Ticket {
        if (kind == Kind.ScoreboardValue)
            return new Ticket("", kind, page, false, "USE_REQUEST_SCORE_BLOCK");
        if (kind == Kind.OwnTagPresent)
            return new Ticket("", kind, page, false, "USE_REQUEST_OWN_TAG_BLOCK");
        if (kind == Kind.GameruleBoolean || kind == Kind.GameruleInteger)
            return new Ticket("", kind, page, false, "USE_REQUEST_GAMERULE_BLOCK");
        if (!validPage(page) || op(kind).length == 0) {
            return new Ticket("", kind, page, false, "BAD_ARGUMENT");
        }
        if ((kind == Kind.Daytime || kind == Kind.KeepInventory) && page != 0) {
            return new Ticket("", kind, page, false, "SCALAR_PAGE_NOT_ZERO");
        }
        let token = sourceToken();
        let sent = player.execute("scriptevent cbxq4:req " + token + "|" + op(kind) + "|" + page);
        return new Ticket(token, kind, page, sent, sent ? "" : "SEND_FAILED");
    }

    function requestPreviewValue(kind: Kind, op: string, argument?: string): Ticket {
        if (!FunctionFile.allowBridgeConfiguration())
            return new Ticket("", kind, 0, false, "OUTSIDE_PREVIEW_CONTEXT");
        if (!calibrated && !calibrate())
            return new Ticket("", kind, 0, false, "NOT_CALIBRATED");
        const token = sourceToken();
        const message = token + "|" + op + "|0" + (argument !== undefined ? "|" + argument : "");
        const sent = player.execute("scriptevent cbxq4:req " + message);
        return new Ticket(token, kind, 0, sent, sent ? "" : "SEND_FAILED");
    }

    export function requestPackCount(stack: MCFunctionAST.PackStackType, details: MCFunctionAST.PackStackDetails): Ticket {
        const command: MCFunctionAST.PackStackCommand = { kind: MCFunctionAST.CommandKind.PackStack, stackType: stack, details };
        if (MCFunctionValidator.hasError(MCFunctionValidator.validateCommand(command)))
            return new Ticket("", Kind.PackCount, 0, false, "BAD_ARGUMENT");
        return requestPreviewValue(Kind.PackCount, "packstack_count",
            MCFunctionCompiler.compileCommand(command).substr("packstack ".length));
    }

    export function requestWeather(): Ticket {
        return requestPreviewValue(Kind.Weather, "weather_state");
    }

    export function requestClosestBiome(biome: string): Ticket {
        const command: MCFunctionAST.LocateCommand = {
            kind: MCFunctionAST.CommandKind.Locate, locateKind: MCFunctionAST.LocateKind.Biome, id: biome
        };
        if (!biome || biome.length > 64 || MCFunctionValidator.hasError(MCFunctionValidator.validateCommand(command)))
            return new Ticket("", Kind.ClosestBiome, 0, false, "BAD_ARGUMENT");
        return requestPreviewValue(Kind.ClosestBiome, "closest_biome", biome);
    }

    /** Query-only metadata, not command-string construction or a new command AST.
     * Phase 1 supports unfiltered @s and an exact literal score holder.
     * Never replace a filtered/multiple target with unfiltered @s. */
    //% blockId=cbxq4_request_score
    //% block="LIVE QUERY request score $target objective $objective"
    //% target.shadow="mcfunction_target_selector"
    //% objective.shadow="text" objective.defl="points"
    //% weight=89
    //% blockHidden=true
    //% hidden=true
    export function requestScore(target: MCFunctionFields.TargetValue, objective: string): Ticket {
        let kind = Kind.ScoreboardValue;
        if (!wireText(objective)) return new Ticket("", kind, 0, false, "INVALID_SCORE_OBJECTIVE");
        let value = target ? target.target : undefined;
        if (!value) return new Ticket("", kind, 0, false, "MISSING_SCORE_TARGET");
        let queryOp = "";
        let holder = "";
        if (value.kind == MCFunctionAST.PlayerTargetKind.Selector) {
            let s = value.selector;
            if (!s || s.base != MCFunctionAST.SelectorBase.Self ||
                (s.filters && s.filters.length > 0) || (s.scores && s.scores.length > 0) ||
                (s.hasItems && s.hasItems.length > 0))
                return new Ticket("", kind, 0, false, "UNSUPPORTED_SCORE_SELECTOR");
            queryOp = "score_self";
        } else if (value.kind == MCFunctionAST.PlayerTargetKind.Name) {
            holder = value.name;
            if (!wireText(holder) || holder.charAt(0) == "@" || holder == "*")
                return new Ticket("", kind, 0, false, "INVALID_SCORE_HOLDER");
            queryOp = "score_name";
        } else return new Ticket("", kind, 0, false, "UNSUPPORTED_SCORE_TARGET");
        let token = sourceToken();
        let message = token + "|" + queryOp + "|0|" + wireHex(objective);
        if (queryOp == "score_name") message += "|" + wireHex(holder);
        let sent = player.execute("scriptevent cbxq4:req " + message);
        return new Ticket(token, kind, 0, sent, sent ? "" : "SEND_FAILED");
    }
    /** Exact tag membership on the requesting player. No list scan or selector rewrite.
     * Requires DATA_TAG_V5 receiver; older query receivers do not serve this operation. */
    //% blockId=cbxq4_request_own_tag
    //% block="LIVE QUERY request own tag $tag present"
    //% tag.defl="lesson_done"
    //% weight=88
    //% blockHidden=true
    //% hidden=true
    export function requestOwnTag(tag: string): Ticket {
        let kind = Kind.OwnTagPresent;
        if (typeof tag != "string" || !wireText(tag))
            return new Ticket("", kind, 0, false, "INVALID_TAG_NAME");
        let token = sourceToken();
        let sent = player.execute("scriptevent cbxq4:req " + token + "|tag_self|0|" + wireHex(tag));
        return new Ticket(token, kind, 0, sent, sent ? "" : "SEND_FAILED");
    }
    /** Read-only native gamerule query. Reuses the existing typed Registry/ref.
     * Enum rules are not Boolean/number data and remain unsupported here. */
    //% blockId=cbxq4_request_gamerule
    //% block="LIVE QUERY request gamerule $rule"
    //% rule.shadow="mcfunction_gamerule_registry_keepinventory"
    //% weight=87
    //% blockHidden=true
    //% hidden=true
    export function requestGamerule(rule: MCFunctionGameruleLibrary.GameRuleRef): Ticket {
        let id = rule ? rule.ruleId : "";
        if (typeof id != "string" || !wireText(id))
            return new Ticket("", Kind.GameruleBoolean, 0, false, "INVALID_GAMERULE_REF");
        let valueKind = MCFunctionGameruleRegistry.valueKindOf(id);
        if (valueKind != 1 && valueKind != 2)
            return new Ticket("", Kind.GameruleBoolean, 0, false,
                valueKind == 3 ? "UNSUPPORTED_GAMERULE_VALUE_KIND" : "UNKNOWN_GAMERULE");
        let kind = valueKind == 1 ? Kind.GameruleBoolean : Kind.GameruleInteger;
        let token = sourceToken();
        let queryOp = valueKind == 1 ? "rule_boolean" : "rule_integer";
        let sent = player.execute("scriptevent cbxq4:req " + token + "|" + queryOp + "|0|" + wireHex(id));
        return new Ticket(token, kind, 0, sent, sent ? "" : "SEND_FAILED");
    }
    // Protocol limit, not a new restriction on canonical Minecraft IDs or tag names.
    function wireText(value: string): boolean {
        if (!value || value.length > 64) return false;
        for (let i = 0; i < value.length; i++) {
            let c = value.charCodeAt(i);
            if (c < 32 || c == 127) return false;
        }
        return true;
    }
    function wireHex(value: string): string {
        let out = "";
        let alphabet = "0123456789abcdef";
        for (let i = 0; i < value.length; i++) {
            let c = value.charCodeAt(i);
            out += alphabet.charAt(Math.floor(c / 4096));
            out += alphabet.charAt(Math.floor(c / 256) % 16);
            out += alphabet.charAt(Math.floor(c / 16) % 16);
            out += alphabet.charAt(c % 16);
        }
        return out;
    }

    /** One bounded read; the value is ready before this is called. */
    function completed(result: Result, ticket: Ticket, started: number): Result {
        ack(ticket);
        result.probeCalls = probeCalls;
        result.readTicks = gameplay.timeQuery(TimeQuery.GameTime) - started;
        return result;
    }

    /** Reads only an ALREADY READY snapshot. No poll, pause, or background worker. */
    //% blockId=cbxq2_tryread
    //% block="LIVE QUERY read $ticket now"
    //% weight=85
    //% blockHidden=true
    //% hidden=true
    export function tryRead(ticket: Ticket): Result {
        let result = new Result(ticket ? ticket.kind : Kind.Players, ticket ? ticket.page : 0);
        if (!ticket) { result.status = "MISSING_TICKET"; return result; }
        if (ticket.closed) { result.status = "ALREADY_CLOSED"; return result; }
        if (!ticket.sent) { result.status = ticket.failure || "NOT_SENT"; return result; }
        if (!calibrated) { result.status = "NOT_CALIBRATED"; return result; }
        probeCalls = 0;
        let started = gameplay.timeQuery(TimeQuery.GameTime);
        if (!probe(ticket.token + "_r")) {
            result.probeCalls = probeCalls;
            result.readTicks = gameplay.timeQuery(TimeQuery.GameTime) - started;
            if (gameplay.timeQuery(TimeQuery.GameTime) - ticket.started > MAX_WAIT_TICKS) {
                result.status = "EXPIRED";
                cancel(ticket);
            }
            return result;
        }
        result.ready = true;
        if (probe(ticket.token + "_e")) {
            result.status = "SERVER_ERROR";
            return completed(result, ticket, started);
        }
        let base = ticket.token + "_";

        if (ticket.kind == Kind.PackCount || ticket.kind == Kind.Weather) {
            const weather = ticket.kind == Kind.Weather;
            const value = bits(base + "v", weather ? 4 : 16);
            if (bits(base + "h", 8) != (value * 31 + 73) % 256 || (weather && value > 9)) {
                result.status = "INVALID_QUERY_PACKET";
            } else if (!weather) {
                result.numberValue = value;
                result.total = 1;
                result.items.push("" + value);
                result.status = "OK";
                result.ok = true;
            } else if (value == 0) {
                result.status = "UNAVAILABLE";
            } else {
                const sources = ["CURRENT", "OBSERVED", "SAVED"];
                const conditions = [MCFunctionNotice.text("맑음", "Clear", "晴れ"), MCFunctionNotice.text("비", "Rain", "雨"), MCFunctionNotice.text("뇌우", "Thunder", "雷雨")];
                result.status = sources[Math.floor((value - 1) / 3)];
                result.items.push(conditions[(value - 1) % 3]);
                result.total = 1;
                result.ok = true;
            }
            return completed(result, ticket, started);
        }

        if (ticket.kind == Kind.ScoreboardValue || ticket.kind == Kind.GameruleInteger) {
            if (ticket.kind == Kind.ScoreboardValue) {
                let missingObjective = probe(base + "j");
                let missingScore = probe(base + "k");
                if (missingObjective && missingScore) {
                    result.status = "INVALID_SCORE_PACKET";
                    return completed(result, ticket, started);
                }
                if (missingObjective || missingScore) {
                    result.status = missingObjective ? "OBJECTIVE_NOT_FOUND" : "SCORE_NOT_FOUND";
                    return completed(result, ticket, started);
                }
            }
            // Unsigned bias wire avoids JavaScript bitwise sign truncation.
            let encoded = bits(base + "v", 32);
            let score = encoded - 2147483648;
            let hash = 109;
            for (let byte = 0; byte < 4; byte++)
                hash = (hash * 31 + Math.floor(encoded / Math.pow(256, byte)) % 256) % 256;
            if (bits(base + "h", 8) != hash) {
                result.status = ticket.kind == Kind.ScoreboardValue ? "INVALID_SCORE_PACKET" : "INVALID_INTEGER_PACKET";
                return completed(result, ticket, started);
            }
            result.total = 1;
            result.numberValue = score;
            result.items.push("" + score);
            result.status = "OK";
            result.ok = true;
            return completed(result, ticket, started);
        }

        // Direct scalar packets avoid decoding "1000" or "false" as UTF-16.
        if (ticket.kind == Kind.Daytime) {
            let time = bits(base + "v", 15);
            let check = bits(base + "h", 8);
            if (time > 24000 || check != ((time * 31 + 73) % 256)) {
                result.status = "INVALID_TIME_PACKET";
                return completed(result, ticket, started);
            }
            result.total = 1;
            result.numberValue = time;
            result.items.push("" + time);
            result.status = "OK";
            result.ok = true;
            return completed(result, ticket, started);
        }
        if (ticket.kind == Kind.KeepInventory || ticket.kind == Kind.OwnTagPresent ||
            ticket.kind == Kind.GameruleBoolean) {
            let yes = probe(base + "v");
            let no = probe(base + "z");
            if (yes == no) {
                result.status = "INVALID_BOOLEAN_PACKET";
                return completed(result, ticket, started);
            }
            result.total = 1;
            result.booleanValue = yes;
            result.items.push(yes ? "true" : "false");
            result.status = "OK";
            result.ok = true;
            return completed(result, ticket, started);
        }

        let count = bits(base + "n", 2);
        let total = bits(base + "t", 12);
        let expectedCount = total - ticket.page * PAGE_SIZE;
        if (expectedCount < 0) expectedCount = 0;
        if (expectedCount > PAGE_SIZE) expectedCount = PAGE_SIZE;
        if (count > PAGE_SIZE || total > 4095 || count > total ||
            count != expectedCount) {
            result.status = "INVALID_PACKET_COUNT";
            return completed(result, ticket, started);
        }
        result.total = total;
        for (let index = 0; index < count; index++) {
            let len = bits(base + "l" + index + "x", 6);
            let mode = bits(base + "m" + index + "x", 2);
            if (len > MAX_UNITS || mode > 3) {
                result.status = "INVALID_PACKET_FORMAT";
                return completed(result, ticket, started);
            }
            let s = "";
            if (mode == 3) {
                // Decode a prefix-code token stream until exactly len UTF16 units.
                // Each bit is still one testfor; there is no MakeCode polling.
                let cursor = 0;
                let state = 0;
                while (s.length < len && cursor < MAX_HUFF_BITS) {
                    let oneBit = probe(base + "c" + index + "x" + cursor + "x");
                    cursor++;
                    state = oneBit ? HUFF_ONE[state] : HUFF_ZERO[state];
                    if (state < 0) {
                        result.status = "INVALID_HUFF_TREE";
                        return completed(result, ticket, started);
                    }
                    let value = HUFF_SYMBOL[state];
                    if (value >= 0) {
                        if (value == HUFF_ESCAPE_INDEX) {
                            if (cursor + 16 > MAX_HUFF_BITS) {
                                result.status = "INVALID_HUFF_STREAM";
                                return completed(result, ticket, started);
                            }
                            let unit = 0;
                            let power = 1;
                            for (let bit = 0; bit < 16; bit++) {
                                if (probe(base + "c" + index + "x" + cursor + "x")) unit += power;
                                cursor++;
                                power *= 2;
                            }
                            s += String.fromCharCode(unit);
                        } else {
                            s += HUFF_TOKENS[value];
                        }
                        if (s.length > len) {
                            result.status = "INVALID_HUFF_LENGTH";
                            return completed(result, ticket, started);
                        }
                        state = 0;
                    }
                }
                if (s.length != len || state != 0) {
                    result.status = "INVALID_HUFF_STREAM";
                    return completed(result, ticket, started);
                }
            } else {
                let width = mode == 0 ? 6 : (mode == 1 ? 7 : 16);
                for (let pos = 0; pos < len; pos++) {
                    let n = bits(base + "c" + index + "x" + pos + "x", width);
                    if (mode == 0) {
                        if (n >= FAST_ALPHABET.length) {
                            result.status = "INVALID_FAST_SYMBOL";
                            return completed(result, ticket, started);
                        }
                        s += FAST_ALPHABET.charAt(n);
                    } else {
                        s += String.fromCharCode(n);
                    }
                }
            }
            result.items.push(s);
        }
        if (bits(base + "h", 8) != checksum(result.items, total, ticket.page)) {
            result.status = "INVALID_PACKET_CHECKSUM";
            return completed(result, ticket, started);
        }
        let rangeMarker = probe(base + "o");
        let outside = total > 0 && ticket.page * PAGE_SIZE >= total;
        if (rangeMarker != outside) {
            result.status = "INVALID_PACKET_RANGE";
            return completed(result, ticket, started);
        }
        if (outside) {
            result.status = "PAGE_OUT_OF_RANGE";
            return completed(result, ticket, started);
        }
        if (ticket.kind == Kind.ClosestBiome) {
            const value = result.items[0];
            const seedResult = result.items.length == 2 && result.items[1] == "SEED";
            if (seedResult ? total != 2 : result.items.length != 1 || total != 1) {
                result.status = "INVALID_BIOME_PACKET";
                return completed(result, ticket, started);
            }
            if (value == "UNSUPPORTED" || value == "NOT_FOUND") {
                result.status = value;
                return completed(result, ticket, started);
            }
            const coordinates = value.split(" ");
            if (coordinates.length != 3 || coordinates.some(coordinate => {
                const parsed = parseInt(coordinate, 10);
                return parsed != parsed || "" + parsed != coordinate;
            })) {
                result.status = "INVALID_BIOME_PACKET";
                return completed(result, ticket, started);
            }
            if (seedResult) {
                result.status = "SEED";
                result.ok = true;
                return completed(result, ticket, started);
            }
        }
        result.status = "OK";
        result.ok = true;
        return completed(result, ticket, started);
    }
    //% blockId=cbxq2_cancel
    //% block="LIVE QUERY cancel $ticket"
    //% weight=80
    //% blockHidden=true
    //% hidden=true
    export function cancel(ticket: Ticket): void {
        if (!ticket || ticket.closed || !ticket.sent) return;
        player.execute("scriptevent cbxq4:cancel " + ticket.token);
        ticket.closed = true;
    }
    //% blockId=cbxq2_item
    //% block="LIVE QUERY item $index of $result"
    //% weight=70
    //% blockHidden=true
    //% hidden=true
    export function item(result: Result, index: number): string {
        if (!result || !result.ok || index < 0 || index >= result.items.length || index % 1 != 0) return "";
        return result.items[index];
    }
    //% blockId=cbxq2_total
    //% block="LIVE QUERY total $result"
    //% weight=69
    //% blockHidden=true
    //% hidden=true
    export function total(result: Result): number { return result && result.ok ? result.total : -1; }
    //% blockId=cbxq2_success
    //% block="LIVE QUERY success $result"
    //% weight=68
    //% blockHidden=true
    //% hidden=true
    export function success(result: Result): boolean { return !!result && result.ok; }
    //% blockId=cbxq2_status
    //% block="LIVE QUERY status $result"
    //% weight=67
    //% blockHidden=true
    //% hidden=true
    export function status(result: Result): string { return result ? result.status : "MISSING_RESULT"; }
    //% blockId=cbxq2_number
    //% block="LIVE QUERY number value $result"
    //% weight=66
    //% blockHidden=true
    //% hidden=true
    export function numberValue(result: Result): number {
        return result && result.ok && (result.kind == Kind.Daytime || result.kind == Kind.ScoreboardValue ||
            result.kind == Kind.PackCount)
            ? result.numberValue : 0;
    }
    //% blockId=cbxq2_boolean
    //% block="LIVE QUERY Boolean value $result"
    //% weight=65
    //% blockHidden=true
    //% hidden=true
    export function booleanValue(result: Result): boolean { return !!result && result.ok && result.kind == Kind.KeepInventory && result.booleanValue; }
}
