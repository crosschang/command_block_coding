namespace MCFunctionAST {
    export enum LootDestinationKind { Give, Insert, ReplaceBlock, ReplaceEntity, Spawn }
    export enum LootSourceKind { Kill, Table, Mine }

    export interface LootDestination {
        kind: LootDestinationKind;
        target?: PlayerTarget;
        position?: Position;
        slot?: SlotLocation;
        slotId?: number;
        count?: number;
    }

    export interface LootSource {
        kind: LootSourceKind;
        entity?: PlayerTarget;
        table?: string;
        position?: Position;
        tool?: string;
    }

    export interface LootCommand extends CommandNode {
        destination: LootDestination;
        source: LootSource;
    }
}
