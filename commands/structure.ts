/** Canonical /structure forms from Minecraft Education's command help. */
namespace MCFunctionAST {
    export enum StructureAction { Save = 0, Load = 1, Delete = 2 }
    export enum StructureSaveMode {
        //% block="disk"
        Disk = 0,
        //% block="memory"
        Memory = 1
    }
    export enum StructureRotation {
        //% block="0°"
        None = 0,
        //% block="90°"
        Deg90 = 1,
        //% block="180°"
        Deg180 = 2,
        //% block="270°"
        Deg270 = 3
    }
    export enum StructureMirror {
        //% block="none"
        None = 0,
        //% block="X"
        X = 1,
        //% block="Z"
        Z = 2,
        //% block="XZ"
        XZ = 3
    }
    export enum StructureAnimationMode {
        //% block="block by block"
        BlockByBlock = 0,
        //% block="layer by layer"
        LayerByLayer = 1
    }

    export class StructureSaveOptions {
        omitted?: boolean;
        mode?: StructureSaveMode;
        includeEntities?: boolean;
        includeBlocks?: boolean;

        constructor(mode?: StructureSaveMode, includeEntities?: boolean, includeBlocks?: boolean) {
            this.mode = mode;
            this.includeEntities = includeEntities;
            this.includeBlocks = includeBlocks;
        }
    }

    export class StructureLoadOptions {
        omitted?: boolean;
        rotation: StructureRotation;
        mirror?: StructureMirror;
        includeEntities?: boolean;
        includeBlocks?: boolean;
        waterlogged?: boolean;
        integrity?: number;
        seed?: string;
        animationMode?: StructureAnimationMode;
        animationSeconds?: number;

        constructor(rotation: StructureRotation, mirror?: StructureMirror,
            includeEntities?: boolean, includeBlocks?: boolean, waterlogged?: boolean,
            integrity?: number, seed?: string, animationMode?: StructureAnimationMode, animationSeconds?: number) {
            this.rotation = rotation;
            this.mirror = mirror;
            this.includeEntities = includeEntities;
            this.includeBlocks = includeBlocks;
            this.waterlogged = waterlogged;
            this.integrity = integrity;
            this.seed = seed;
            this.animationMode = animationMode;
            this.animationSeconds = animationSeconds;
        }
    }

    export interface StructureCommand extends CommandNode {
        action: StructureAction;
        name: string;
        from?: Position;
        to?: Position;
        saveOptions?: StructureSaveOptions;
        loadOptions?: StructureLoadOptions;
    }

    export function createStructureCommand(action: StructureAction, name: string,
        to?: Position, from?: Position, saveOptions?: StructureSaveOptions,
        loadOptions?: StructureLoadOptions): StructureCommand {
        return { kind: CommandKind.Structure, action: action, name: name, from: from,
            to: to, saveOptions: saveOptions, loadOptions: loadOptions };
    }
}
