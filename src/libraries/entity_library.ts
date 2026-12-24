/** Searchable Entity ID values. Full Registry reporters are generated separately. */
//% color="#2E8B57" weight=89 icon="\uf1b0" block="ENTITY ID"
//% groups='["Direct Input", "MakeCode", "Registry"]'
namespace MCFunctionEntityLibrary {
    /** Supplies a entity identifier directly for a matching command input. Use an identifier supported by the game or active pack. */
    //% group="Direct Input"
    //% weight=100
    //% blockId=mcfunction_entity_custom_id
    //% block="entity custom id $entityId"
    //% entityId.shadow="text"
    //% entityId.defl="minecraft:zombie"
    export function custom(entityId: string): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity(entityId);
    }

    /** Converts a supported native MakeCode animal selection to a command ID. Pilot mappings only; other selections are rejected. */
    //% group="MakeCode" weight=100
    //% blockId=mcfunction_native_animal_id
    //% block="MakeCode animal ID $value"
    //% value.shadow="minecraftAnimal"
    export function fromMakeCodeAnimal(value: number): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity(MCFunctionMakeCodeNativePilot.resolve("animal", value));
    }

    /** Converts a supported native MakeCode monster selection to a command ID. Pilot mappings only; other selections are rejected. */
    //% group="MakeCode" weight=90
    //% blockId=mcfunction_native_monster_id
    //% block="MakeCode monster ID $value"
    //% value.shadow="minecraftMonster"
    export function fromMakeCodeMonster(value: number): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity(MCFunctionMakeCodeNativePilot.resolve("monster", value));
    }
}
