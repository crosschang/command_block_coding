/** Canonical /structure save and load commands. */
namespace MCFunctionAST {
    export enum StructureAction { Save = 0, Load = 1 }

    export interface StructureCommand extends CommandNode {
        action: StructureAction;
        name: string;
        from?: Position;
        to: Position;
    }

    export function createStructureCommand(action: StructureAction, name: string,
        to: Position, from?: Position): StructureCommand {
        return { kind: CommandKind.Structure, action: action, name: name, from: from, to: to };
    }
}
