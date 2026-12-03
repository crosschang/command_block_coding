namespace MCFunctionAST {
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
}
