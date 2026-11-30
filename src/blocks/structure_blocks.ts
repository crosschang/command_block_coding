/** Structure blocks use the common command validation and execution path. */
namespace Command {
    //% blockId=command_structure_save
    //% group="STRUCTURE" weight=100
    //% block="STRUCTURE SAVE $name from $from to $to"
    //% name.shadow="text" name.defl="my_build"
    //% from.shadow="mcfunction_position_relative" to.shadow="mcfunction_position_relative"
    //% inlineInputMode=external
    export function structureSave(name: string, from: MCFunctionPositionFields.PositionValue,
        to: MCFunctionPositionFields.PositionValue): void {
        executeAudioCommand(MCFunctionBlocks.createStructureSaveCommand(name, from, to));
    }

    //% blockId=command_structure_load
    //% group="STRUCTURE" weight=99
    //% block="STRUCTURE LOAD $name at $to"
    //% name.shadow="text" name.defl="my_build"
    //% to.shadow="mcfunction_position_relative"
    //% inlineInputMode=external
    export function structureLoad(name: string, to: MCFunctionPositionFields.PositionValue): void {
        executeAudioCommand(MCFunctionBlocks.createStructureLoadCommand(name, to));
    }
}
