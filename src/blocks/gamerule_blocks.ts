/** One public GAMERULE statement; action reporters preserve typed native values. */
namespace Command {
    export class GameRuleOperationValue {
        command: MCFunctionAST.GameRuleCommand;
        constructor(command: MCFunctionAST.GameRuleCommand) { this.command = command; }
    }

    /** Creates the operation that lists game rules and their current values. */
    //% subcategory="World and Environment Commands"
    //% blockId=mcfunction_gamerule_list_action
    //% group="GAMERULE" weight=96
    //% block="list game rules"
    export function gameruleListAction(): GameRuleOperationValue {
        return new GameRuleOperationValue(MCFunctionBlocks.createGameRuleCommand(MCFunctionAST.GameRuleAction.List));
    }

    /** Creates a query for the current value of one game rule. */
    //% subcategory="World and Environment Commands"
    //% blockId=mcfunction_gamerule_query_action
    //% group="GAMERULE" weight=95
    //% block="query game rule $rule"
    //% rule.shadow="mcfunction_gamerule_registry_keepinventory"
    export function gameruleQueryAction(rule: MCFunctionGameruleLibrary.GameRuleRef): GameRuleOperationValue {
        return new GameRuleOperationValue(MCFunctionBlocks.createGameRuleCommand(
            MCFunctionAST.GameRuleAction.Query, rule ? rule.ruleId : ""));
    }

    /** Sets an on/off game rule to true or false. */
    //% subcategory="World and Environment Commands"
    //% blockId=mcfunction_gamerule_boolean_action
    //% group="GAMERULE" weight=94
    //% block="set boolean game rule $rule to $value"
    //% rule.shadow="mcfunction_gamerule_registry_keepinventory"
    export function gameruleBooleanAction(
        rule: MCFunctionGameruleLibrary.GameRuleRef,
        value: MCFunctionFields.BooleanLiteral
    ): GameRuleOperationValue {
        return new GameRuleOperationValue(MCFunctionBlocks.createGameRuleCommand(
            MCFunctionAST.GameRuleAction.SetBoolean,
            rule ? rule.ruleId : "",
            MCFunctionFields.booleanLiteralValue(value)
        ));
    }

    /** Specifies an integer value for a numeric game rule. */
    //% subcategory="World and Environment Commands"
    //% blockId=mcfunction_gamerule_integer_action
    //% group="GAMERULE" weight=93
    //% block="set integer game rule $rule to $value"
    //% rule.shadow="mcfunction_gamerule_registry_randomtickspeed"
    //% value.defl=1
    export function gameruleIntegerAction(
        rule: MCFunctionGameruleLibrary.GameRuleRef, value: number
    ): GameRuleOperationValue {
        return new GameRuleOperationValue(MCFunctionBlocks.createGameRuleCommand(
            MCFunctionAST.GameRuleAction.SetInteger, rule ? rule.ruleId : "",
            undefined, value));
    }

    /** Specifies one of the options accepted by the chosen game rule. */
    //% subcategory="World and Environment Commands"
    //% blockId=mcfunction_gamerule_enum_action
    //% group="GAMERULE" weight=92
    //% block="set game rule $rule to option $value"
    //% rule.shadow="mcfunction_gamerule_registry_playerwaypoints"
    //% value.shadow="text"
    //% value.defl="everyone"
    export function gameruleEnumAction(
        rule: MCFunctionGameruleLibrary.GameRuleRef, value: string
    ): GameRuleOperationValue {
        return new GameRuleOperationValue(MCFunctionBlocks.createGameRuleCommand(
            MCFunctionAST.GameRuleAction.SetEnum, rule ? rule.ruleId : "",
            undefined, undefined, value));
    }

    /** Runs the selected game-rule query or setting operation. */
    //% subcategory="World and Environment Commands"
    //% blockId=command_gamerule_unified
    //% group="GAMERULE" weight=110
    //% block="GAMERULE $operation"
    //% operation.shadow="mcfunction_gamerule_boolean_action"
    //% inlineInputMode=external
    export function gamerule(operation: GameRuleOperationValue): void {
        executeAudioCommand(operation ? operation.command :
            MCFunctionBlocks.createGameRuleCommand(MCFunctionAST.GameRuleAction.Query, ""));
    }
}
