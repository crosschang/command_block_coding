/** Structure blocks use the common command validation and execution path. */
namespace Command {
    /** Saves the selected block region under a structure name with optional storage settings. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_structure_save
    //% group="STRUCTURE" weight=100
    //% block="STRUCTURE SAVE $name from $from to $to || options $options"
    //% expandableArgumentMode="enabled"
    //% name.shadow="text" name.defl="my_build"
    //% from.shadow="mcfunction_position_relative" to.shadow="mcfunction_position_relative"
    //% inlineInputMode=external
    //% options.shadow="mcfunction_structure_save_options_none"
    export function structureSave(name: string, from: MCFunctionPositionFields.PositionValue,
        to: MCFunctionPositionFields.PositionValue, options?: MCFunctionAST.StructureSaveOptions): void {
        executeAudioCommand(MCFunctionBlocks.createStructureSaveCommand(name, from, to, options));
    }

    /** Places a saved structure at the specified position with optional rotation and other loading settings. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_structure_load
    //% group="STRUCTURE" weight=99
    //% block="STRUCTURE LOAD $name at $to || options $options"
    //% expandableArgumentMode="enabled"
    //% name.shadow="text" name.defl="my_build"
    //% to.shadow="mcfunction_position_relative"
    //% inlineInputMode=external
    //% options.shadow="mcfunction_structure_load_options_none"
    export function structureLoad(name: string, to: MCFunctionPositionFields.PositionValue, options?: MCFunctionAST.StructureLoadOptions): void {
        executeAudioCommand(MCFunctionBlocks.createStructureLoadCommand(name, to, options));
    }
    /** Removes a saved structure by name; it does not remove its already placed blocks. */
    //% subcategory="Building and Exploration Commands"
    //% group="STRUCTURE" weight=98
    //% blockId=command_structure_delete
    //% block="STRUCTURE DELETE $name"
    //% name.shadow="text" name.defl="my_build"
    export function structureDelete(name: string): void {
        executeAudioCommand(MCFunctionBlocks.createStructureDeleteCommand(name));
    }

    //% blockId=mcfunction_structure_save_options_none
    //% blockHidden=true
    //% block="default SAVE options"
    export function structureSaveOptionsNone(): MCFunctionAST.StructureSaveOptions {
        let options = new MCFunctionAST.StructureSaveOptions();
        options.omitted = true;
        return options;
    }

    //% blockId=mcfunction_structure_load_options_none
    //% blockHidden=true
    //% block="default LOAD options"
    export function structureLoadOptionsNone(): MCFunctionAST.StructureLoadOptions {
        let options = new MCFunctionAST.StructureLoadOptions(MCFunctionAST.StructureRotation.None);
        options.omitted = true;
        return options;
    }

    /** Chooses the storage mode for saving a structure. */
    //% subcategory="Building and Exploration Commands"
    //% group="STRUCTURE" weight=94
    //% blockId=mcfunction_structure_save_mode
    //% block="save mode $mode"
    export function structureSaveMode(mode: MCFunctionAST.StructureSaveMode): MCFunctionAST.StructureSaveOptions {
        return new MCFunctionAST.StructureSaveOptions(mode);
    }

    /** Specifies whether entities and blocks are saved, and optionally the storage mode. */
    //% subcategory="Building and Exploration Commands"
    //% group="STRUCTURE" weight=93
    //% blockId=mcfunction_structure_save_options
    //% block="save include entities $entities || mode $mode | include blocks $blocks"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    export function structureSaveOptions(entities: boolean, mode?: MCFunctionAST.StructureSaveMode,
        blocks?: boolean): MCFunctionAST.StructureSaveOptions {
        return new MCFunctionAST.StructureSaveOptions(mode, entities, blocks);
    }

    /**
     * Specifies structure rotation, mirror, contents, waterlogging and optional placement integrity and seed.
     * @param integrity percentage of blocks to place, eg: 100
     * @param seed seed for randomized block placement, eg: my_seed
     */
    //% subcategory="Building and Exploration Commands"
    //% group="STRUCTURE" weight=92
    //% blockId=mcfunction_structure_load_options
    //% block="load rotation $rotation || mirror $mirror | include entities $entities | include blocks $blocks | waterlogged $waterlogged | integrity $integrity | seed $seed"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% seed.shadow="text"
    export function structureLoadOptions(rotation: MCFunctionAST.StructureRotation, mirror?: MCFunctionAST.StructureMirror,
        entities?: boolean, blocks?: boolean, waterlogged?: boolean, integrity?: number,
        seed?: string): MCFunctionAST.StructureLoadOptions {
        return new MCFunctionAST.StructureLoadOptions(rotation, mirror, entities, blocks, waterlogged, integrity, seed);
    }

    /**
     * Specifies animated structure loading, including rotation, mirror, animation and optional duration and placement settings.
     * @param seconds animation duration, eg: 1
     * @param integrity percentage of blocks to place, eg: 100
     * @param seed seed for randomized block placement, eg: my_seed
     */
    //% subcategory="Building and Exploration Commands"
    //% group="STRUCTURE" weight=91
    //% blockId=mcfunction_structure_load_animated_options
    //% block="animated load rotation $rotation | mirror $mirror | animation $animation || seconds $seconds | include entities $entities | include blocks $blocks | waterlogged $waterlogged | integrity $integrity | seed $seed"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% seed.shadow="text"
    export function structureLoadAnimatedOptions(rotation: MCFunctionAST.StructureRotation, mirror: MCFunctionAST.StructureMirror,
        animation: MCFunctionAST.StructureAnimationMode, seconds?: number, entities?: boolean, blocks?: boolean,
        waterlogged?: boolean, integrity?: number, seed?: string): MCFunctionAST.StructureLoadOptions {
        return new MCFunctionAST.StructureLoadOptions(rotation, mirror, entities, blocks, waterlogged, integrity,
            seed, animation, seconds);
    }
}
