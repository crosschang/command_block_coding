namespace MCFunctionAST {
    export enum RecipeAction {
        //% block="GIVE"
        Give,
        //% block="TAKE"
        Take
    }

    export interface RecipeCommand extends CommandNode {
        action: RecipeAction;
        target: PlayerTarget;
        recipe: string;
    }

    export enum PlaceKind { Feature, FeatureRule, Jigsaw, Structure }

    export enum PlaceLiquid {
        //% block="apply waterlogging"
        ApplyWaterlogging,
        //% block="ignore waterlogging"
        IgnoreWaterlogging
    }

    export interface PlaceOptions {
        position?: Position;
        ignoreStartHeight?: boolean;
        keepJigsaws?: boolean;
        includeEntities?: boolean;
        liquid?: PlaceLiquid;
    }

    export interface PlaceCommand extends CommandNode {
        placement: PlaceKind;
        id: string;
        jigsawTarget?: string;
        maxDepth?: number;
        options?: PlaceOptions;
    }

    export interface SetMaxPlayersCommand extends CommandNode {
        maxPlayers: number;
    }
}
