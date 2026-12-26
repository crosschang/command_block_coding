namespace Command {
    /** Gives or removes the selected recipe for the target players. */
    //% subcategory="Inventory and Item Commands"
    //% blockId=command_recipe group="RECIPE" weight=110
    //% block="RECIPE $action player $target recipe $recipe"
    //% target.shadow="mcfunction_target_selector"
    //% recipe.shadow="text" recipe.defl="minecraft:wooden_pickaxe"
    //% inlineInputMode=external
    export function recipe(action: MCFunctionAST.RecipeAction, target: MCFunctionFields.TargetValue,
        recipe: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createRecipeCommand(action, target, recipe));
    }

    /** Selects all recipes instead of an individual recipe ID. */
    //% subcategory="Inventory and Item Commands"
    //% blockId=mcfunction_recipe_all group="RECIPE" weight=100
    //% block="all recipes"
    export function recipeAll(): string { return "*"; }

    /** The world host changes the player limit in game chat. */
    //% subcategory="Server and Administration Commands"
    //% blockId=command_setmaxplayers group="SETMAXPLAYERS" weight=110
    //% block="SETMAXPLAYERS maximum players $maxPlayers"
    //% maxPlayers.defl=8
    export function setMaxPlayers(maxPlayers: number): void {
        Command.executeAudioCommand(MCFunctionBlocks.createSetMaxPlayersCommand(maxPlayers));
    }

    export class PlaceOptionsValue {
        options?: MCFunctionAST.PlaceOptions;
        constructor(options?: MCFunctionAST.PlaceOptions) { this.options = options; }
    }

    export class PlaceFlagValue {
        value?: boolean;
        constructor(value?: boolean) { this.value = value; }
    }

    export class PlaceLiquidValue {
        value?: MCFunctionAST.PlaceLiquid;
        constructor(value?: MCFunctionAST.PlaceLiquid) { this.value = value; }
    }

    export enum PlaceFeatureKind {
        //% block="feature"
        Feature = MCFunctionAST.PlaceKind.Feature,
        //% block="feature rule"
        FeatureRule = MCFunctionAST.PlaceKind.FeatureRule
    }

    /** Places a registered feature or feature rule by ID, optionally specifying a position. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_place_feature_unified group="PLACE" weight=111
    //% block="PLACE $kind ID $id || position $position"
    //% id.shadow="text" id.defl="minecraft:undecorated_jungle_tree_feature"
    //% expandableArgumentMode="enabled" position.shadow="mcfunction_place_position_none"
    export function placeFeatureByKind(kind: PlaceFeatureKind, id: string,
        position?: MCFunctionPositionFields.PositionValue): void {
        let placement = kind === PlaceFeatureKind.Feature || kind === PlaceFeatureKind.FeatureRule
            ? <MCFunctionAST.PlaceKind><number>kind : <MCFunctionAST.PlaceKind>-1;
        executeAudioCommand(MCFunctionBlocks.createPlaceCommand(placement,
            id, { position: MCFunctionBlocks.areaPosition(position) }));
    }

    //% blockId=command_place_feature group="PLACE" weight=110 blockHidden=true
    //% block="PLACE FEATURE $feature || position $position"
    //% feature.shadow="text" feature.defl="minecraft:undecorated_jungle_tree_feature"
    //% expandableArgumentMode="enabled" position.shadow="mcfunction_place_position_none"
    export function placeFeature(feature: string, position?: MCFunctionPositionFields.PositionValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createPlaceCommand(MCFunctionAST.PlaceKind.Feature,
            feature, { position: MCFunctionBlocks.areaPosition(position) }));
    }

    //% blockId=command_place_featurerule group="PLACE" weight=109 blockHidden=true
    //% block="PLACE FEATURERULE $rule || position $position"
    //% rule.shadow="text" rule.defl="minecraft:warped_fungus_feature"
    //% expandableArgumentMode="enabled" position.shadow="mcfunction_place_position_none"
    export function placeFeatureRule(rule: string, position?: MCFunctionPositionFields.PositionValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createPlaceCommand(MCFunctionAST.PlaceKind.FeatureRule,
            rule, { position: MCFunctionBlocks.areaPosition(position) }));
    }

    /** Places a jigsaw generation from a pool and target, bounded by maximum depth. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_place_jigsaw group="PLACE" weight=108
    //% block="PLACE JIGSAW pool $pool target $jigsawTarget max depth $maxDepth || options $options"
    //% pool.shadow="text" jigsawTarget.shadow="text" maxDepth.defl=1
    //% inlineInputMode=external expandableArgumentMode="enabled"
    //% options.shadow="mcfunction_place_options_none"
    export function placeJigsaw(pool: string, jigsawTarget: string, maxDepth: number, options?: PlaceOptionsValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createPlaceCommand(MCFunctionAST.PlaceKind.Jigsaw,
            pool, options ? options.options : undefined, jigsawTarget, maxDepth));
    }

    /** Places a registered world-generation structure by ID with optional placement settings. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_place_structure group="PLACE" weight=107
    //% block="PLACE STRUCTURE $structure || options $options"
    //% structure.shadow="text" structure.defl="minecraft:trial_chambers"
    //% expandableArgumentMode="enabled" options.shadow="mcfunction_place_options_none"
    export function placeStructure(structure: string, options?: PlaceOptionsValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createPlaceCommand(MCFunctionAST.PlaceKind.Structure,
            structure, options ? options.options : undefined));
    }

    /** Specifies position, jigsaw retention, entity inclusion and liquid handling for placement. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=mcfunction_place_jigsaw_options group="PLACE" weight=100
    //% block="PLACE JIGSAW options position $position || keep jigsaws $keepJigsaws include entities $includeEntities liquid $liquid"
    //% position.shadow="mcfunction_place_position_none"
    //% keepJigsaws.shadow="mcfunction_place_flag_none" includeEntities.shadow="mcfunction_place_flag_none"
    //% liquid.shadow="mcfunction_place_liquid_none"
    //% inlineInputMode=external expandableArgumentMode="enabled"
    export function placeJigsawOptions(position?: MCFunctionPositionFields.PositionValue,
        keepJigsaws?: PlaceFlagValue, includeEntities?: PlaceFlagValue, liquid?: PlaceLiquidValue): PlaceOptionsValue {
        return placeStructureOptions(position, undefined, keepJigsaws, includeEntities, liquid);
    }

    /** Specifies the position and optional start-height, jigsaw, entity and liquid settings for structure placement. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=mcfunction_place_structure_options group="PLACE" weight=99
    //% block="PLACE STRUCTURE options position $position || ignore start height $ignoreStartHeight keep jigsaws $keepJigsaws include entities $includeEntities liquid $liquid"
    //% position.shadow="mcfunction_place_position_none" ignoreStartHeight.shadow="mcfunction_place_flag_none"
    //% keepJigsaws.shadow="mcfunction_place_flag_none" includeEntities.shadow="mcfunction_place_flag_none"
    //% liquid.shadow="mcfunction_place_liquid_none"
    //% inlineInputMode=external expandableArgumentMode="enabled"
    export function placeStructureOptions(position?: MCFunctionPositionFields.PositionValue,
        ignoreStartHeight?: PlaceFlagValue, keepJigsaws?: PlaceFlagValue,
        includeEntities?: PlaceFlagValue, liquid?: PlaceLiquidValue): PlaceOptionsValue {
        return new PlaceOptionsValue({
            position: MCFunctionBlocks.areaPosition(position),
            ignoreStartHeight: ignoreStartHeight ? ignoreStartHeight.value : undefined,
            keepJigsaws: keepJigsaws ? keepJigsaws.value : undefined,
            includeEntities: includeEntities ? includeEntities.value : undefined,
            liquid: liquid ? liquid.value : undefined
        });
    }

    /** Supplies a true or false option to a PLACE setting slot. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=mcfunction_place_flag group="PLACE" weight=98
    //% block="PLACE option $value"
    export function placeFlag(value: MCFunctionFields.BooleanLiteral): PlaceFlagValue {
        return new PlaceFlagValue(MCFunctionFields.booleanLiteralValue(value));
    }

    /** Chooses how PLACE handles liquids during placement. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=mcfunction_place_liquid group="PLACE" weight=97
    //% block="PLACE liquid $value"
    export function placeLiquid(value: MCFunctionAST.PlaceLiquid): PlaceLiquidValue {
        return new PlaceLiquidValue(value);
    }

    //% blockId=mcfunction_place_position_none blockHidden=true
    //% block="default position"
    export function placePositionNone(): MCFunctionPositionFields.PositionValue {
        return new MCFunctionPositionFields.PositionValue(undefined);
    }

    //% blockId=mcfunction_place_options_none blockHidden=true
    //% block="default options"
    export function placeOptionsNone(): PlaceOptionsValue { return new PlaceOptionsValue(); }

    //% blockId=mcfunction_place_flag_none blockHidden=true
    //% block="not set"
    export function placeFlagNone(): PlaceFlagValue { return new PlaceFlagValue(); }

    //% blockId=mcfunction_place_liquid_none blockHidden=true
    //% block="default liquid setting"
    export function placeLiquidNone(): PlaceLiquidValue { return new PlaceLiquidValue(); }
}
