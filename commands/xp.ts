/** Experience points and experience levels have distinct /xp forms. */
namespace MCFunctionAST {
    export enum XpUnit {
        //% block="points"
        Points = 0,
        //% block="levels"
        Levels = 1
    }

    export interface XpCommand extends CommandNode {
        amount: number;
        unit: XpUnit;
        target?: PlayerTarget;
    }

    export function createXpCommand(amount: number, unit: XpUnit, target?: PlayerTarget): XpCommand {
        return { kind: CommandKind.Xp, amount: amount, unit: unit, target: target };
    }
}
