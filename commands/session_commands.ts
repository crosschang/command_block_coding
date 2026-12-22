namespace MCFunctionAST {
    export enum CodeBuilderLock {
        //% block="URL 설정 유지"
        Preserve,
        //% block="켜기"
        On,
        //% block="끄기"
        Off
    }

    export enum CodeBuilderEditor {
        //% block="URL 설정 유지"
        Preserve,
        //% block="블록"
        Blocks,
        //% block="JavaScript"
        JavaScript,
        //% block="Python"
        Python
    }

    export enum CodeBuilderLanguage {
        //% block="URL 설정 유지"
        Preserve,
        //% block="한국어"
        Korean,
        //% block="영어"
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
        //% block="사용 안 함"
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
        //% block="방문자"
        Visitor,
        //% block="구성원"
        Member,
        //% block="운영자"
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
