/** Typed option blocks shared by the area commands. */
namespace Command {
    export class AreaValue {
        area: MCFunctionAST.AreaSpec;
        constructor(area: MCFunctionAST.AreaSpec) { this.area = area; }
    }
    export class TickingAreaReferenceValue {
        reference: MCFunctionAST.TickingAreaReference;
        constructor(reference: MCFunctionAST.TickingAreaReference) { this.reference = reference; }
    }
    export class AreaPreloadValue {
        enabled?: boolean;
        constructor(enabled?: boolean) { this.enabled = enabled; }
    }
    export class ScheduleDelayModeValue {
        mode?: MCFunctionAST.ScheduleDelayMode;
        constructor(mode?: MCFunctionAST.ScheduleDelayMode) { this.mode = mode; }
    }

    //% blockId=mcfunction_area_preload_none
    //% blockHidden=true
    //% block="preload unchanged"
    export function areaPreloadNone(): AreaPreloadValue {
        return new AreaPreloadValue();
    }

    //% blockId=mcfunction_schedule_delay_mode_none
    //% blockHidden=true
    //% block="default delay mode"
    export function scheduleDelayModeNone(): ScheduleDelayModeValue {
        return new ScheduleDelayModeValue();
    }

    /** Specifies whether a ticking area is preloaded. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=mcfunction_area_preload_value group="TICKINGAREA"
    //% block="preload $enabled"
    export function areaPreloadValue(enabled: boolean): AreaPreloadValue {
        return new AreaPreloadValue(enabled);
    }

    /** Identifies a ticking area by its assigned name. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=mcfunction_area_reference_name group="TICKINGAREA"
    //% block="ticking area named $name"
    //% name.shadow="text" name.defl="lesson"
    export function areaReferenceName(name: string): TickingAreaReferenceValue {
        return new TickingAreaReferenceValue({name: name});
    }

    /** Identifies a ticking area by a position within it. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=mcfunction_area_reference_position group="TICKINGAREA"
    //% block="ticking area at $position"
    //% position.shadow="mcfunction_position_relative"
    export function areaReferencePosition(position: MCFunctionPositionFields.PositionValue): TickingAreaReferenceValue {
        return new TickingAreaReferenceValue({position: MCFunctionBlocks.areaPosition(position)});
    }

    /** Defines a rectangular loading region using two positions. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=mcfunction_schedule_box group="SCHEDULE"
    //% block="area from $from to $to"
    //% from.shadow="mcfunction_position_relative" to.shadow="mcfunction_position_relative"
    export function scheduleBox(from: MCFunctionPositionFields.PositionValue,
        to: MCFunctionPositionFields.PositionValue): AreaValue {
        return new AreaValue(MCFunctionBlocks.createBoxArea(from, to));
    }

    /** Defines a circular loading region by center and radius in chunks. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=mcfunction_schedule_circle group="SCHEDULE"
    //% block="circular area at $center with radius $radius chunks"
    //% center.shadow="mcfunction_position_relative" radius.defl=1
    export function scheduleCircle(center: MCFunctionPositionFields.PositionValue, radius: number): AreaValue {
        return new AreaValue(MCFunctionBlocks.createCircleArea(center, radius));
    }

    /** Identifies a previously named ticking area for a scheduled function. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=mcfunction_schedule_named_area group="SCHEDULE"
    //% block="ticking area named $name"
    //% name.shadow="text" name.defl="lesson"
    export function scheduleNamedArea(name: string): AreaValue {
        return new AreaValue({kind: MCFunctionAST.AreaKind.Named, name: name});
    }

    /** Chooses whether a delayed function replaces or appends to an existing schedule. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=mcfunction_schedule_delay_mode group="SCHEDULE"
    //% block="delay mode $mode"
    export function scheduleDelayMode(mode: MCFunctionAST.ScheduleDelayMode): ScheduleDelayModeValue {
        return new ScheduleDelayModeValue(mode);
    }

    /** Adds a ticking area using a rectangular or circular region block, with optional name and preload setting. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_ticking_area_add_unified group="TICKINGAREA" weight=101
    //% block="TICKINGAREA add $area || name $name | $preload"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% area.shadow="mcfunction_schedule_box" name.shadow="text" name.defl="lesson"
    //% preload.shadow="mcfunction_area_preload_none"
    export function tickingAreaAddRegion(area: AreaValue, name?: string, preload?: AreaPreloadValue): void {
        executeAudioCommand(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.Add,
            area ? area.area : undefined, name, undefined, preload ? preload.enabled : undefined));
    }

    //% blockId=command_ticking_area_add group="TICKINGAREA" blockHidden=true
    //% block="TICKINGAREA ADD from $from to $to || name $name | $preload"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% from.shadow="mcfunction_position_relative" to.shadow="mcfunction_position_relative"
    //% name.shadow="text" name.defl="lesson"
    //% preload.shadow="mcfunction_area_preload_none"
    export function tickingAreaAdd(from: MCFunctionPositionFields.PositionValue, to: MCFunctionPositionFields.PositionValue,
        name?: string, preload?: Command.AreaPreloadValue): void {
        executeAudioCommand(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.Add,
            MCFunctionBlocks.createBoxArea(from, to), name, undefined, preload ? preload.enabled : undefined));
    }

    //% blockId=command_ticking_area_add_circle group="TICKINGAREA" blockHidden=true
    //% block="TICKINGAREA ADD CIRCLE at $center radius $radius chunks || name $name | $preload"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% center.shadow="mcfunction_position_relative" radius.defl=1
    //% name.shadow="text" name.defl="lesson"
    //% preload.shadow="mcfunction_area_preload_none"
    export function tickingAreaAddCircle(center: MCFunctionPositionFields.PositionValue, radius: number,
        name?: string, preload?: Command.AreaPreloadValue): void {
        executeAudioCommand(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.Add,
            MCFunctionBlocks.createCircleArea(center, radius), name, undefined, preload ? preload.enabled : undefined));
    }

    /** Removes the referenced ticking area. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_ticking_area_remove group="TICKINGAREA"
    //% block="TICKINGAREA remove $reference"
    //% reference.shadow="mcfunction_area_reference_name"
    export function tickingAreaRemove(reference: Command.TickingAreaReferenceValue): void {
        executeAudioCommand(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.Remove,
            undefined, undefined, reference ? reference.reference : undefined));
    }

    /** Queries or changes the preload setting of the referenced ticking area. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_ticking_area_preload group="TICKINGAREA"
    //% block="TICKINGAREA preload $reference || $preload"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% reference.shadow="mcfunction_area_reference_name"
    //% preload.shadow="mcfunction_area_preload_none"
    export function tickingAreaPreload(reference: Command.TickingAreaReferenceValue, preload?: Command.AreaPreloadValue): void {
        executeAudioCommand(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.Preload,
            undefined, undefined, reference ? reference.reference : undefined, preload ? preload.enabled : undefined));
    }

    /** Lists ticking areas in the current dimension or all dimensions. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_ticking_area_list group="TICKINGAREA"
    //% block="TICKINGAREA list || all dimensions $allDimensions"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    export function tickingAreaList(allDimensions?: boolean): void {
        executeAudioCommand(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.List,
            undefined, undefined, undefined, undefined, allDimensions));
    }

    /** Removes all ticking areas in the command's applicable context. */
    //% subcategory="Building and Exploration Commands"
    //% blockId=command_ticking_area_remove_all group="TICKINGAREA"
    //% block="TICKINGAREA remove all"
    export function tickingAreaRemoveAll(): void {
        executeAudioCommand(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.RemoveAll));
    }

    /** Schedule a function file available to Minecraft in the active behavior pack. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_schedule_delay_add group="SCHEDULE"
    //% block="SCHEDULE run $functionId after $time $unit || $mode"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% functionId.shadow="text" functionId.defl="lesson/init" time.defl=20
    //% mode.shadow="mcfunction_schedule_delay_mode_none"
    export function scheduleDelayAdd(functionId: string, time: number,
        unit: MCFunctionAST.ScheduleTimeUnit, mode?: Command.ScheduleDelayModeValue): void {
        executeAudioCommand(MCFunctionBlocks.createScheduleCommand(MCFunctionAST.ScheduleAction.DelayAdd, functionId,
            time, unit, mode ? mode.mode : undefined));
    }

    export enum ScheduleCancelScope {
        //% block="all scheduled runs"
        All = MCFunctionAST.ScheduleAction.Clear,
        //% block="delayed runs"
        Delay = MCFunctionAST.ScheduleAction.DelayClear,
        //% block="runs when an area loads"
        Area = MCFunctionAST.ScheduleAction.AreaClearFunction
    }

    /** Cancels scheduled runs of the named function in the selected scope. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_schedule_cancel group="SCHEDULE" weight=101
    //% block="SCHEDULE cancel $scope for function $functionId"
    //% functionId.shadow="text" functionId.defl="lesson/init"
    export function scheduleCancel(scope: ScheduleCancelScope, functionId: string): void {
        let action = scope === ScheduleCancelScope.All || scope === ScheduleCancelScope.Delay ||
            scope === ScheduleCancelScope.Area ? <MCFunctionAST.ScheduleAction><number>scope : <MCFunctionAST.ScheduleAction>-1;
        executeAudioCommand(MCFunctionBlocks.createScheduleCommand(action, functionId));
    }

    //% blockId=command_schedule_delay_clear group="SCHEDULE" blockHidden=true
    //% block="SCHEDULE DELAY CLEAR $functionId"
    //% functionId.shadow="text" functionId.defl="lesson/init"
    export function scheduleDelayClear(functionId: string): void {
        executeAudioCommand(MCFunctionBlocks.createScheduleCommand(MCFunctionAST.ScheduleAction.DelayClear, functionId));
    }

    //% blockId=command_schedule_clear group="SCHEDULE" blockHidden=true
    //% block="SCHEDULE CLEAR $functionId"
    //% functionId.shadow="text" functionId.defl="lesson/init"
    export function scheduleClear(functionId: string): void {
        executeAudioCommand(MCFunctionBlocks.createScheduleCommand(MCFunctionAST.ScheduleAction.Clear, functionId));
    }

    /** Schedule a function file available to Minecraft in the active behavior pack. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_schedule_area_add group="SCHEDULE"
    //% block="SCHEDULE run $functionId when area $area loads"
    //% area.shadow="mcfunction_schedule_named_area" functionId.shadow="text" functionId.defl="lesson/init"
    export function scheduleAreaAdd(area: AreaValue, functionId: string): void {
        executeAudioCommand(MCFunctionBlocks.createScheduleCommand(MCFunctionAST.ScheduleAction.AreaAdd, functionId,
            undefined, undefined, undefined, area ? area.area : undefined));
    }

    //% blockId=command_schedule_area_clear_function group="SCHEDULE" blockHidden=true
    //% block="SCHEDULE ON AREA LOADED CLEAR FUNCTION $functionId"
    //% functionId.shadow="text" functionId.defl="lesson/init"
    export function scheduleAreaClearFunction(functionId: string): void {
        executeAudioCommand(MCFunctionBlocks.createScheduleCommand(MCFunctionAST.ScheduleAction.AreaClearFunction, functionId));
    }

    /** Cancels runs tied to a named ticking area, optionally narrowing by function name. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_schedule_area_clear_named group="SCHEDULE"
    //% block="SCHEDULE cancel runs for ticking area $name || function $functionId"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% name.shadow="text" name.defl="lesson" functionId.shadow="text" functionId.defl=""
    export function scheduleAreaClearNamed(name: string, functionId?: string): void {
        executeAudioCommand(MCFunctionBlocks.createScheduleCommand(MCFunctionAST.ScheduleAction.AreaClearNamed, functionId,
            undefined, undefined, undefined, undefined, name));
    }
}
