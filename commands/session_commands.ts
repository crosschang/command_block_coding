namespace MCFunctionAST {
    export enum CodeBuilderLock {
        //% block="keep URL settings"
        Preserve,
        //% block="on"
        On,
        //% block="off"
        Off
    }

    export enum CodeBuilderEditor {
        //% block="keep URL settings"
        Preserve,
        //% block="Blocks"
        Blocks,
        //% block="JavaScript"
        JavaScript,
        //% block="Python"
        Python
    }

    export enum CodeBuilderLanguage {
        //% block="keep URL settings"
        Preserve,
        //% block="Korean"
        Korean,
        //% block="English"
        English
    }

    export interface CodeBuilderResetCommand extends CommandNode {
        target: PlayerTarget;
    }

    export interface CodeBuilderNavigateCommand extends CommandNode {
        target: PlayerTarget;
        autoOpen: boolean;
        url: string;
        lock?: CodeBuilderLock;
        editor?: CodeBuilderEditor;
        language?: CodeBuilderLanguage;
    }

    export interface WsServerCommand extends CommandNode {
        serverUri: string;
    }

    export enum ResourceUriAction {
        Show,
        Clear,
        Default,
        Named
    }

    export interface ResourceUriCommand extends CommandNode {
        action: ResourceUriAction;
        name?: string;
        uri?: string;
        clearTargetUri?: boolean;
    }

    export enum MobEvent {
        //% block="Pillager patrols"
        PillagerPatrols,
        //% block="Wandering traders"
        WanderingTrader,
        //% block="Ender dragon"
        EnderDragon,
        //% block="All mob events"
        All
    }

    export const mobEventTokens = [
        "minecraft:pillager_patrols_event",
        "minecraft:wandering_trader_event",
        "minecraft:ender_dragon_event",
        "events_enabled"
    ];

    export enum OptionalCommandFlag {
        //% block="not set"
        Omitted,
        //% block="true"
        True,
        //% block="false"
        False
    }

    export interface MobEventCommand extends CommandNode {
        event: MobEvent;
        value?: OptionalCommandFlag;
    }

    export interface DayLockCommand extends CommandNode {
        lock?: OptionalCommandFlag;
    }

    export interface ScriptEventCommand extends CommandNode {
        messageId: string;
        message: string;
    }

    export interface MeCommand extends CommandNode {
        message: string;
    }

    export interface KickCommand extends CommandNode {
        target: PlayerTarget;
        reason: string;
    }

    export interface OperatorCommand extends CommandNode {
        target: PlayerTarget;
        grant: boolean;
    }

    export enum TakePictureMode { Player, Position, Camera }

    export interface TakePictureCommand extends CommandNode {
        mode: TakePictureMode;
        player: PlayerTarget;
        position?: Position;
        camera?: Selector;
    }

    export enum PermissionLevel {
        //% block="visitor"
        Visitor,
        //% block="member"
        Member,
        //% block="operator"
        Operator
    }

    export interface PermissionSetCommand extends CommandNode {
        target: PlayerTarget;
        permission?: PermissionLevel;
    }

    export enum PackStackType {
        //% block="server"
        Server,
        //% block="client"
        Client
    }

    export enum PackStackDetails {
        //% block="basic list"
        Default,
        //% block="detailed list"
        Verbose,
        //% block="detailed list without built-in packs"
        VerboseWithoutVanilla
    }

    export interface PackStackCommand extends CommandNode {
        stackType: PackStackType;
        details?: PackStackDetails;
    }
}
