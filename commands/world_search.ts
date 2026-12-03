namespace MCFunctionAST {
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
