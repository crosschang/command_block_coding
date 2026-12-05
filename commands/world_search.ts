namespace MCFunctionAST {
    export enum TestForKind { Entity, Block, Blocks }

    export interface TestForCheck {
        kind: TestForKind;
        target?: PlayerTarget;
        position?: Position;
        blockId?: string;
        blockStates?: BlockStates;
        begin?: Position;
        end?: Position;
        destination?: Position;
        scan?: ExecuteScan;
    }

    export interface TestForCommand extends CommandNode {
        check: TestForCheck;
    }

    export interface SpreadPlayersCommand extends CommandNode {
        x: Coordinate;
        z: Coordinate;
        minimumDistance: number;
        maxRange: number;
        target: PlayerTarget;
        maxHeight?: Coordinate;
    }

    export enum LocateKind { Biome, Structure }

    export interface LocateCommand extends CommandNode {
        locateKind: LocateKind;
        id: string;
        newChunksOnly?: boolean;
    }
}
