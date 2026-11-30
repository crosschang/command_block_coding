/** Shared geometry and canonical /tickingarea and /schedule commands. */
namespace MCFunctionAST {
    export enum AreaKind { Box, Circle, Named }
    export interface AreaSpec {
        kind: AreaKind;
        origin?: Position;
        end?: Position;
        radius?: number;
        name?: string;
    }
    export interface TickingAreaReference {
        name?: string;
        position?: Position;
    }
    export enum TickingAreaAction { Add, Remove, RemoveAll, List, Preload }
    export interface TickingAreaCommand extends CommandNode {
        action: TickingAreaAction;
        area?: AreaSpec;
        name?: string;
        reference?: TickingAreaReference;
        preload?: boolean;
        allDimensions?: boolean;
    }

    export enum ScheduleAction { DelayAdd, DelayClear, Clear, AreaAdd, AreaClearFunction, AreaClearNamed }
    export enum ScheduleTimeUnit {
        //% block="ticks (no suffix)"
        BareTicks,
        //% block="ticks (T)"
        Ticks,
        //% block="seconds (S)"
        Seconds,
        //% block="days (D)"
        Days
    }
    export enum ScheduleDelayMode {
        //% block="replace"
        Replace,
        //% block="append"
        Append
    }
    export interface ScheduleCommand extends CommandNode {
        action: ScheduleAction;
        functionId?: string;
        time?: number;
        unit?: ScheduleTimeUnit;
        mode?: ScheduleDelayMode;
        area?: AreaSpec;
        name?: string;
    }
}
