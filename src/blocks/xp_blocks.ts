/** Use the common Command capture and Preview path for experience changes. */
namespace Command {
    /** Adds or removes experience according to the chosen unit and amount; levels and points use different rules. */
    //% subcategory="Inventory and Item Commands"
    //% blockId=command_xp
    //% group="XP" weight=100
    //% block="XP $amount $unit || target $target"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% amount.defl=10 target.shadow="mcfunction_target_selector"
    export function xp(amount: number, unit: MCFunctionAST.XpUnit, target?: MCFunctionFields.TargetValue): void {
        executeAudioCommand(MCFunctionBlocks.createXpCommand(amount, unit, target));
    }
}
