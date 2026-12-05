namespace Command {
    export class SpreadCoordinateValue {
        coordinate?: MCFunctionAST.Coordinate;
        constructor(coordinate?: MCFunctionAST.Coordinate) { this.coordinate = coordinate; }
    }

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

    //% blockId=mcfunction_spread_coordinate_absolute group="SPREADPLAYERS" weight=100
    //% block="spread coordinate $value"
    //% value.defl=0
    export function spreadCoordinateAbsolute(value: number): SpreadCoordinateValue {
        return new SpreadCoordinateValue(MCFunctionAST.createCoordinate(MCFunctionAST.CoordinateMode.Absolute, value));
    }

    //% blockId=mcfunction_spread_coordinate_relative group="SPREADPLAYERS" weight=99
    //% block="spread coordinate ~$value"
    //% value.defl=0
    export function spreadCoordinateRelative(value: number): SpreadCoordinateValue {
        return new SpreadCoordinateValue(MCFunctionAST.createCoordinate(MCFunctionAST.CoordinateMode.Relative, value));
    }

    //% blockId=mcfunction_spread_height_none blockHidden=true
    //% block="max height 사용 안 함"
    export function spreadHeightNone(): SpreadCoordinateValue {
        return new SpreadCoordinateValue();
    }

    export class LocateNewChunksValue {
        newChunksOnly?: boolean;
        constructor(newChunksOnly?: boolean) { this.newChunksOnly = newChunksOnly; }
    }

    export enum LocateChoice {
        //% block="바이옴"
        Biome = MCFunctionAST.LocateKind.Biome,
        //% block="구조물"
        Structure = MCFunctionAST.LocateKind.Structure
    }

    /** 새 청크 제한은 구조물을 찾을 때만 사용할 수 있습니다. */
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

    //% blockId=mcfunction_locate_chunks group="LOCATE" weight=100
    //% block="new chunks only $enabled"
    export function locateNewChunks(enabled: MCFunctionFields.BooleanLiteral): LocateNewChunksValue {
        return new LocateNewChunksValue(MCFunctionFields.booleanLiteralValue(enabled));
    }

    //% blockId=mcfunction_locate_chunks_none blockHidden=true
    //% block="new chunks only 사용 안 함"
    export function locateNewChunksNone(): LocateNewChunksValue {
        return new LocateNewChunksValue();
    }
}
