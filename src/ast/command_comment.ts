/** Non-executable note that can be serialized as .mcfunction comment lines. */
namespace MCFunctionAST {
    export interface CommandComment extends CommandNode {
        text: string;
    }

    export function createCommandComment(text: string): CommandComment {
        return { kind: CommandKind.Comment, text: text };
    }

    export function commandLineStart(line: string): number {
        for (let i = 0; i < line.length; i++) {
            let ch = line.charAt(i);
            if (ch != " " && ch != "\t") return i;
        }
        return line.length;
    }
}
