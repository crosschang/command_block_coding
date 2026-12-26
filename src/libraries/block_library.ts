/** Searchable Block ID values. Full Registry reporters are generated separately. */
//% color="#58708A" weight=87 icon="\uf1b2" block="BLOCK ID"
//% groups='["Direct Input", "MakeCode", "Registry"]'
//% subcategories='["Wood","Stone and Bricks","Stone Stairs Slabs and Walls","Doors Fences and Signs","Colors and Building","Copper and Oxidation","Decoration Lighting and Glass","Nature Terrain and Plants","Ocean Ice and Water","Ores and Materials","Nether End and Underground","Redstone and Devices","Crafting Storage and Utilities","Tools Weapons and Equipment","Travel and Exploration","Food and Potions","Spawn Eggs","Education and Special IDs","Other IDs"]'
namespace MCFunctionBlockLibrary {
    /** Supplies a block identifier directly for a matching command input. Use an identifier supported by the game or active pack. */
    //% group="Direct Input"
    //% weight=100
    //% blockId=mcfunction_block_custom_id
    //% block="block custom id $blockId"
    //% blockId.shadow="text"
    //% blockId.defl="minecraft:stone"
    export function custom(blockId: string): MCFunctionFields.BlockValue {
        return MCFunctionFields.block(blockId);
    }

    /** Converts a native MakeCode block selection to a command ID and preserves verified mushroom states where needed. Unmapped selections are rejected. */
    //% group="MakeCode" weight=100
    //% blockId=mcfunction_native_block_id
    //% block="MakeCode block ID $value"
    //% value.shadow="minecraftBlock"
    export function fromMakeCodeBlock(value: number): MCFunctionFields.BlockValue {
        let result = MCFunctionFields.block(MCFunctionMakeCodeNativePilot.resolve("block", value));
        result.nativeMakeCodeValue = value;
        result.nativeState = MCFunctionMakeCodeNativePilot.lookupBlockVariant(value);
        result.nativePlacementState = MCFunctionMakeCodeNativePilot.needsPlacementState(value);
        return result;
    }
}
