/**
 * Raw Command AST.
 *
 * Preserves the original text of commands without a structured block.
 * Preview and export decisions use the restriction without rewriting the text.
 */
namespace MCFunctionAST {
    export interface RawCommand extends CommandNode {
        kind: CommandKind;
        raw: string;
    }

    export function createRawCommand(raw: string): RawCommand {
        return {
            kind: CommandKind.Raw,
            raw: raw
        };
    }

    export enum RawCommandRestriction { None, ExportOnly, GameChatOnly, Disabled }

    function rawLineTokens(line: string): string[] {
        let tokens: string[] = [];
        let start = -1;
        let depth = 0;
        let quote = "";
        for (let i = commandLineStart(line); i < line.length; i++) {
            let ch = line.charAt(i);
            if (start < 0) {
                if (ch == " " || ch == "\t") continue;
                start = i;
            }
            if (quote) {
                if (ch == "\\") i++;
                else if (ch == quote) quote = "";
            } else if (ch == '"' || ch == "'") quote = ch;
            else if (ch == "[" || ch == "{") depth++;
            else if (ch == "]" || ch == "}") depth--;
            else if (!depth && (ch == " " || ch == "\t")) {
                tokens.push(line.substr(start, i - start));
                start = -1;
            }
        }
        if (start >= 0) tokens.push(line.substr(start));
        return tokens;
    }

    function rawCommandName(token: string): string {
        let name = token.toLowerCase();
        if (name.charAt(0) == "/") name = name.substr(1);
        return name.indexOf("minecraft:") == 0 ? name.substr(10) : name;
    }

    function rawCoordinateToken(token: string): boolean {
        if (!token) return false;
        let ch = token.charAt(0);
        return ch == "~" || ch == "^" || ch == "-" || ch == "+" || ch == "." || (ch >= "0" && ch <= "9");
    }

    // Find the RUN command without treating a selector, score holder or message as a command.
    function rawExecuteRunIndex(tokens: string[], start: number): number {
        for (let i = start; i < tokens.length;) {
            switch (tokens[i++].toLowerCase()) {
                case "run": return i;
                case "as": case "at": case "align": case "anchored": case "in":
                    i++;
                    break;
                case "positioned": i += (tokens[i] || "").toLowerCase() == "as" ? 2 : 3; break;
                case "rotated": i += 2; break;
                case "facing": i += 3; break;
                case "if": case "unless":
                    switch ((tokens[i++] || "").toLowerCase()) {
                        case "entity": case "dimension": i++; break;
                        case "loaded": i += 3; break;
                        case "biome": i += 4; break;
                        case "block":
                            i += 4;
                            if (tokens[i] && tokens[i].charAt(0) == "[") i++;
                            break;
                        case "blocks": i += 10; break;
                        case "score": i += (tokens[i + 2] || "").toLowerCase() == "matches" ? 4 : 5; break;
                        default: return -1;
                    }
                    break;
                default:
                    // Legacy MakeCode execute: target, three coordinates, optional detect.
                    if (i == start + 1 && rawCoordinateToken(tokens[i]) &&
                        rawCoordinateToken(tokens[i + 1]) && rawCoordinateToken(tokens[i + 2])) {
                        let next = i + 3;
                        return (tokens[next] || "").toLowerCase() == "detect" ? next + 6 : next;
                    }
                    return -1;
            }
        }
        return -1;
    }

    function rawLineRestriction(line: string): RawCommandRestriction {
        if (line.charAt(commandLineStart(line)) == "#") return RawCommandRestriction.None;
        let lower = line.toLowerCase();
        if (lower.indexOf("reload") < 0 && lower.indexOf("permission") < 0 &&
            lower.indexOf("op") < 0 && lower.indexOf("kick") < 0 &&
            lower.indexOf("setmaxplayers") < 0 && lower.indexOf("wsserver") < 0 &&
            lower.indexOf("connect") < 0 && lower.indexOf("script") < 0) return RawCommandRestriction.None;
        let tokens = rawLineTokens(line);
        for (let i = 0; i >= 0 && i < tokens.length;) {
            switch (rawCommandName(tokens[i])) {
                case "execute": i = rawExecuteRunIndex(tokens, i + 1); break;
                case "reload": return RawCommandRestriction.Disabled;
                case "permission": case "op": case "deop": case "kick":
                    return RawCommandRestriction.ExportOnly;
                case "setmaxplayers": case "wsserver": case "connect": case "script":
                    return RawCommandRestriction.GameChatOnly;
                default: return RawCommandRestriction.None;
            }
        }
        return RawCommandRestriction.None;
    }

    /** Apply the strongest restriction across all executable lines in a raw block. */
    export function rawCommandRestriction(raw: string): RawCommandRestriction {
        let result = RawCommandRestriction.None;
        if (!raw) return result;
        let start = 0;
        for (let i = 0; i <= raw.length; i++) {
            let ch = raw.charAt(i);
            if (i < raw.length && ch != "\r" && ch != "\n") continue;
            let restriction = rawLineRestriction(raw.substr(start, i - start));
            if (restriction == RawCommandRestriction.Disabled) return restriction;
            if (restriction > result) result = restriction;
            start = i + 1;
        }
        return result;
    }
}
