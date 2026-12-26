namespace Command {
    export class SpreadCoordinateValue {
        coordinate?: MCFunctionAST.Coordinate;
        constructor(coordinate?: MCFunctionAST.Coordinate) { this.coordinate = coordinate; }
    }

    /** Spreads selected targets around the center, respecting minimum distance and maximum range. */
    //% subcategory="Player and Movement Commands"
    //% blockId=command_spreadplayers group="SPREADPLAYERS" weight=110
    //% block="SPREADPLAYERS center x $x z $z minimum distance $minimumDistance max range $maxRange target $target || max height $maxHeight"
    //% x.shadow="mcfunction_spread_coordinate_absolute" z.shadow="mcfunction_spread_coordinate_absolute"
    //% minimumDistance.defl=5 maxRange.defl=20 target.shadow="mcfunction_target_selector"
    //% inlineInputMode=external expandableArgumentMode="enabled"
    //% maxHeight.shadow="mcfunction_spread_height_none"
    export function spreadPlayers(x: SpreadCoordinateValue, z: SpreadCoordinateValue, minimumDistance: number,
        maxRange: number, target: MCFunctionFields.TargetValue, maxHeight?: SpreadCoordinateValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createSpreadPlayersCommand(x, z, minimumDistance, maxRange, target, maxHeight));
    }

    /** Provides a fixed world coordinate for a spread center axis. */
    //% subcategory="Player and Movement Commands"
    //% blockId=mcfunction_spread_coordinate_absolute group="SPREADPLAYERS" weight=100
    //% block="spread coordinate $value"
    //% value.defl=0
    export function spreadCoordinateAbsolute(value: number): SpreadCoordinateValue {
        return new SpreadCoordinateValue(MCFunctionAST.createCoordinate(MCFunctionAST.CoordinateMode.Absolute, value));
    }

    /** Provides an offset from the current execution position for a spread center axis. */
    //% subcategory="Player and Movement Commands"
    //% blockId=mcfunction_spread_coordinate_relative group="SPREADPLAYERS" weight=99
    //% block="spread coordinate ~$value"
    //% value.defl=0
    export function spreadCoordinateRelative(value: number): SpreadCoordinateValue {
        return new SpreadCoordinateValue(MCFunctionAST.createCoordinate(MCFunctionAST.CoordinateMode.Relative, value));
    }

    //% blockId=mcfunction_spread_height_none blockHidden=true
    //% block="no maximum height"
    export function spreadHeightNone(): SpreadCoordinateValue {
        return new SpreadCoordinateValue();
    }

    export class LocateNewChunksValue {
        newChunksOnly?: boolean;
        constructor(newChunksOnly?: boolean) { this.newChunksOnly = newChunksOnly; }
    }

    export enum LocateChoice {
        //% block="biome"
        Biome = MCFunctionAST.LocateKind.Biome,
        //% block="structure"
        Structure = MCFunctionAST.LocateKind.Structure
    }

    /** Searches for a biome or structure by ID. The new-chunks-only option applies to structure searches. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_locate_unified group="LOCATE" weight=111
    //% block="LOCATE $kind ID $id || $options"
    //% id.shadow="text" id.defl="minecraft:plains"
    //% expandableArgumentMode="enabled" options.shadow="mcfunction_locate_chunks_none"
    export function locate(kind: LocateChoice, id: string, options?: LocateNewChunksValue): void {
        executeAudioCommand(MCFunctionBlocks.createLocateCommand(<MCFunctionAST.LocateKind><number>kind, id, options));
    }

    //% blockId=command_locate_biome group="LOCATE" weight=110 blockHidden=true
    //% block="LOCATE BIOME $biome"
    //% biome.shadow="text" biome.defl="minecraft:plains"
    export function locateBiome(biome: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createLocateCommand(MCFunctionAST.LocateKind.Biome, biome));
    }

    //% blockId=command_locate_structure group="LOCATE" weight=109 blockHidden=true
    //% block="LOCATE STRUCTURE $structure || $options"
    //% structure.shadow="text" structure.defl="minecraft:village"
    //% expandableArgumentMode="enabled" options.shadow="mcfunction_locate_chunks_none"
    export function locateStructure(structure: string, options?: LocateNewChunksValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createLocateCommand(MCFunctionAST.LocateKind.Structure, structure, options));
    }

    /** Specifies whether structure search is restricted to newly generated chunks. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=mcfunction_locate_chunks group="LOCATE" weight=100
    //% block="new chunks only $enabled"
    export function locateNewChunks(enabled: MCFunctionFields.BooleanLiteral): LocateNewChunksValue {
        return new LocateNewChunksValue(MCFunctionFields.booleanLiteralValue(enabled));
    }

    //% blockId=mcfunction_locate_chunks_none blockHidden=true
    //% block="no new-chunk restriction"
    export function locateNewChunksNone(): LocateNewChunksValue {
        return new LocateNewChunksValue();
    }

    export enum TestForScanChoice {
        //% block="include air"
        All = MCFunctionAST.ExecuteScan.All,
        //% block="ignore air in the source area"
        Masked = MCFunctionAST.ExecuteScan.Masked
    }

    export class TestForCheckValue {
        check: MCFunctionAST.TestForCheck;
        constructor(check: MCFunctionAST.TestForCheck) { this.check = check; }
    }

    /** Build a Minecraft command for the connected check. */
    //% subcategory="Scoreboard Tags and Queries"
    //% blockId=command_testfor_unified group="TESTFOR" weight=110
    //% block="TESTFOR check $check"
    //% check.shadow="mcfunction_testfor_entity_check"
    export function testFor(check: TestForCheckValue): void {
        let command: MCFunctionAST.TestForCommand = {
            kind: MCFunctionAST.CommandKind.TestFor, check: check ? check.check : undefined
        };
        executeAudioCommand(command);
    }

    /** Tests whether an entity matching the target selector exists. */
    //% subcategory="Scoreboard Tags and Queries"
    //% blockId=mcfunction_testfor_entity_check group="TESTFOR" weight=109
    //% block="TESTFOR target $target"
    //% target.shadow="mcfunction_testfor_nearest_player"
    export function testForEntityCheck(target: MCFunctionFields.TargetValue): TestForCheckValue {
        return new TestForCheckValue({ kind: MCFunctionAST.TestForKind.Entity, target: target ? target.target : undefined });
    }

    //% blockId=mcfunction_testfor_nearest_player group="TESTFOR" blockHidden=true
    //% block="nearest player @p"
    export function testForNearestPlayer(): MCFunctionFields.TargetValue {
        return MCFunctionFields.targetSelector(MCFunctionFields.nearestPlayer(MCFunctionFields.noSelectorCondition()));
    }

    /** Tests whether the block at a position matches the ID and optional states. */
    //% subcategory="Scoreboard Tags and Queries"
    //% blockId=mcfunction_testforblock_check group="TESTFOR" weight=108
    //% block="TESTFORBLOCK position $position block $block || states $states"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% position.shadow="mcfunction_position_relative" block.shadow="mcfunction_block_custom_id"
    //% states.shadow="mcfunction_block_states_none"
    export function testForBlockCheck(position: MCFunctionPositionFields.PositionValue,
        block: MCFunctionFields.BlockValue, states?: MCFunctionBlockStateFields.BlockStatesValue): TestForCheckValue {
        return new TestForCheckValue({
            kind: MCFunctionAST.TestForKind.Block,
            position: MCFunctionBlocks.areaPosition(position),
            blockId: block ? block.blockId : undefined,
            blockStates: MCFunctionFields.blockStatesFor(block, states ? states.states : undefined, true)
        });
    }

    /** Compares the source block region with another region beginning at the destination position. */
    //% subcategory="Scoreboard Tags and Queries"
    //% blockId=mcfunction_testforblocks_check group="TESTFOR" weight=107
    //% block="TESTFORBLOCKS source from $begin to $end | comparison area begins at $destination || scan mode $scan"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% begin.shadow="mcfunction_position_absolute" end.shadow="mcfunction_position_absolute"
    //% destination.shadow="mcfunction_position_absolute" scan.defl=Command.TestForScanChoice.All
    export function testForBlocksCheck(begin: MCFunctionPositionFields.PositionValue,
        end: MCFunctionPositionFields.PositionValue, destination: MCFunctionPositionFields.PositionValue,
        scan?: TestForScanChoice): TestForCheckValue {
        return new TestForCheckValue({
            kind: MCFunctionAST.TestForKind.Blocks,
            begin: MCFunctionBlocks.areaPosition(begin), end: MCFunctionBlocks.areaPosition(end),
            destination: MCFunctionBlocks.areaPosition(destination),
            scan: <MCFunctionAST.ExecuteScan><number>scan
        });
    }
}
