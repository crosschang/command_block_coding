/** Searchable Item ID values. Full Registry reporters are generated separately. */
//% color="#C98900" weight=88 icon="\uf06b" block="ITEM ID"
//% groups='["Direct Input", "MakeCode", "Registry"]'
namespace MCFunctionItemLibrary {
    /** Supplies a item identifier directly for a matching command input. Use an identifier supported by the game or active pack. */
    //% group="Direct Input"
    //% weight=100
    //% blockId=mcfunction_item_custom_id
    //% block="item custom id $itemId"
    //% itemId.shadow="text"
    //% itemId.defl="minecraft:stone"
    export function custom(itemId: string): string {
        return itemId;
    }

    /** Converts a supported native MakeCode item selection to a command ID. Pilot mappings only; other selections are rejected. */
    //% group="MakeCode" weight=100
    //% blockId=mcfunction_native_item_id
    //% block="MakeCode item ID $value"
    //% value.shadow="minecraftItem"
    export function fromMakeCodeItem(value: number): string {
        return MCFunctionMakeCodeNativePilot.resolve("item", value);
    }
}
