/** Searchable Item ID values. Full Registry reporters are generated separately. */
//% color="#C98900" weight=88 icon="\uf06b" block="ITEM ID"
//% groups='["Direct Input", "MakeCode", "Registry"]'
//% subcategories='["Wood","Stone and Bricks","Stone Stairs Slabs and Walls","Doors Fences and Signs","Colors and Building","Copper and Oxidation","Decoration Lighting and Glass","Nature Terrain and Plants","Ocean Ice and Water","Ores and Materials","Nether End and Underground","Redstone and Devices","Crafting Storage and Utilities","Tools Weapons and Equipment","Travel and Exploration","Food and Potions","Spawn Eggs","Education and Special IDs","Other IDs"]'
namespace MCFunctionItemLibrary {
    /** Supplies a direct item ID or converts a connected Block ID reporter to an inventory item ID. Text and item Registry strings are preserved. Connected block values reuse the existing block-to-item mapping, including verified native GIVE data; unmapped placed-only blocks are rejected. Block states are not automatically converted to data. */
    //% group="Direct Input"
    //% weight=100
    //% blockId=mcfunction_item_custom_id
    //% block="item ID $itemId"
    //% itemId.shadow="text"
    //% itemId.defl="minecraft:stone"
    export function custom(itemId: string | MCFunctionFields.BlockValue): string {
        if (typeof itemId === "string") return itemId;
        return MCFunctionMakeCodeNativePilot.resolveBlockValueAsItem(itemId);
    }

    /** Converts a block Registry, direct block ID or native block reporter to its inventory item ID. Custom namespaces are preserved. Unmapped placed-only blocks are rejected; block states are not automatically converted to data. */
    //% group="Direct Input" weight=90
    //% blockId=mcfunction_item_from_block_id
    //% blockHidden=true
    //% block="block ID to item ID $block"
    //% block.shadow="mcfunction_block_custom_id"
    export function fromBlock(block: MCFunctionFields.BlockValue): string {
        return MCFunctionMakeCodeNativePilot.resolveBlockValueAsItem(block);
    }

    /** Converts a native MakeCode item selection. GIVE preserves bed colours, locator-map data and verified block-as-item selections; for other commands use a direct or Registry ID with explicit data. Unmapped selections are rejected. */
    //% group="MakeCode" weight=100
    //% blockId=mcfunction_native_item_id
    //% block="MakeCode item ID $value"
    //% value.shadow="minecraftItem"
    export function fromMakeCodeItem(value: number): string {
        return MCFunctionMakeCodeNativePilot.resolveItem(value);
    }

    /** Selects a native MakeCode block for GIVE using the original block picker. Verified variants retain their item data; matching Bedrock item IDs and explicit aliases are candidates requiring Education QA. Use GIVE data for bed/banner colour. */
    //% group="MakeCode" weight=90
    //% blockId=mcfunction_native_block_item_id
    //% block="MakeCode block ID (item) $value"
    //% value.shadow="minecraftBlock"
    export function fromMakeCodeBlock(value: number): string {
        return MCFunctionMakeCodeNativePilot.resolveBlockAsItem(value);
    }
}
