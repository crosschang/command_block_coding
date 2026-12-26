/** C4 public blocks; actual command text is compiled from AST, not built here. */
namespace Command {
    export enum TitleLocationChoice {
        //% block="title"
        Title = 0,
        //% block="subtitle"
        Subtitle = 1,
        //% block="actionbar"
        Actionbar = 2
    }
    export class TitleActionValue {
        action: MCFunctionAST.TitleAction; location?: MCFunctionAST.TitleLocation;
        text?: string; fadeIn?: number; stay?: number; fadeOut?: number;
        rawMessage?: MCFunctionResource.TextValue;
        constructor(action: MCFunctionAST.TitleAction, location?: MCFunctionAST.TitleLocation,
            text?: string, fadeIn?: number, stay?: number, fadeOut?: number) {
            this.action = action; this.location = location; this.text = text;
            this.fadeIn = fadeIn; this.stay = stay; this.fadeOut = fadeOut;
        }
    }
    /** Creates a title, subtitle or action-bar message to display on screen. */
    //% subcategory="Messages and Dialogue Commands"
    //% group="TITLE" weight=100
    //% blockId=mcfunction_title_show
    //% block="show $location text $message"
    //% message.shadow="text" message.defl="Hello!"
    export function titleShow(location: TitleLocationChoice, message: string): TitleActionValue {
        return new TitleActionValue(MCFunctionAST.TitleAction.Show,
            <MCFunctionAST.TitleLocation><number>location, message);
    }
    /** Creates an operation clearing the currently displayed title. */
    //% subcategory="Messages and Dialogue Commands"
    //% group="TITLE" weight=99
    //% blockId=mcfunction_title_clear
    //% block="clear title"
    export function titleClear(): TitleActionValue { return new TitleActionValue(MCFunctionAST.TitleAction.Clear); }
    /** Creates an operation resetting title display settings. */
    //% subcategory="Messages and Dialogue Commands"
    //% group="TITLE" weight=98
    //% blockId=mcfunction_title_reset
    //% block="reset title"
    export function titleReset(): TitleActionValue { return new TitleActionValue(MCFunctionAST.TitleAction.Reset); }
    /** Specifies title fade-in, stay and fade-out durations in game ticks. */
    //% subcategory="Messages and Dialogue Commands"
    //% group="TITLE" weight=97
    //% blockId=mcfunction_title_times
    //% block="times fadeIn $fadeIn stay $stay fadeOut $fadeOut"
    //% fadeIn.defl=10 stay.defl=70 fadeOut.defl=20
    export function titleTimes(fadeIn: number, stay: number, fadeOut: number): TitleActionValue {
        return new TitleActionValue(MCFunctionAST.TitleAction.Times,
            undefined, undefined, fadeIn, stay, fadeOut);
    }
    /** Runs the selected title display or timing operation for target players. */
    //% subcategory="Messages and Dialogue Commands"
    //% group="TITLE" weight=110
    //% blockId=command_title
    //% block="TITLE player $target action $action"
    //% target.shadow="mcfunction_target_selector"
    //% action.shadow="mcfunction_title_show"
    //% inlineInputMode=external
    export function title(target: MCFunctionFields.TargetValue, action: TitleActionValue): void {
        executeAudioCommand(MCFunctionBlocks.createTitleCommand(target ? target.target : undefined,
            action ? action.action : <MCFunctionAST.TitleAction>-1,
            action ? action.location : undefined, action ? action.text : undefined,
            action ? action.fadeIn : undefined, action ? action.stay : undefined,
            action ? action.fadeOut : undefined));
    }

    /** Sends a composed RawText message to selected players. */
    //% subcategory="Messages and Dialogue Commands"
    //% group="TELLRAW" weight=110
    //% blockId=command_tellraw
    //% block="TELLRAW player $target message $message"
    //% target.shadow="mcfunction_target_selector" message.shadow="mcresource_text_raw"
    export function tellRaw(target: MCFunctionFields.TargetValue, message: ResourceText.Value): void {
        executeAudioCommand({
            kind: MCFunctionAST.CommandKind.TellRaw,
            target: target ? target.target : undefined,
            message: rawCommandMessage(message)
        } as MCFunctionAST.TellRawCommand);
    }

    /** Displays a composed RawText screen message. Use the shared TITLE actions for clear, reset and timing. */
    //% subcategory="Messages and Dialogue Commands"
    //% blockId=command_titleraw_unified group="TITLERAW" weight=111
    //% block="TITLERAW player $target action $action"
    //% target.shadow="mcfunction_target_selector" action.shadow="mcfunction_titleraw_show"
    //% inlineInputMode=external
    export function titleRaw(target: MCFunctionFields.TargetValue, action: TitleActionValue): void {
        let command: MCFunctionAST.TitleRawCommand = {
            kind: MCFunctionAST.CommandKind.TitleRaw,
            target: target ? target.target : undefined,
            action: action ? action.action : <MCFunctionAST.TitleAction>-1,
            location: action ? action.location : undefined,
            message: action ? action.rawMessage : undefined,
            fadeIn: action ? action.fadeIn : undefined,
            stay: action ? action.stay : undefined,
            fadeOut: action ? action.fadeOut : undefined
        };
        executeAudioCommand(command);
    }

    /** Creates a screen message using RawText, allowing translations and dynamic values. */
    //% subcategory="Messages and Dialogue Commands"
    //% blockId=mcfunction_titleraw_show group="TITLERAW" weight=100
    //% block="display at $location message $message"
    //% message.shadow="mcresource_text_raw"
    export function titleRawShow(location: TitleLocationChoice, message: ResourceText.Value): TitleActionValue {
        let action = new TitleActionValue(MCFunctionAST.TitleAction.Show, <MCFunctionAST.TitleLocation><number>location);
        action.rawMessage = rawCommandMessage(message);
        return action;
    }

    //% group="TITLERAW" weight=110
    //% blockId=command_titleraw_set blockHidden=true
    //% block="TITLERAW player $target show $location message $message"
    //% target.shadow="mcfunction_target_selector" message.shadow="mcresource_text_raw"
    export function titleRawSet(target: MCFunctionFields.TargetValue, location: TitleLocationChoice,
        message: ResourceText.Value): void {
        executeAudioCommand({
            kind: MCFunctionAST.CommandKind.TitleRaw,
            target: target ? target.target : undefined,
            action: MCFunctionAST.TitleAction.Show,
            location: <MCFunctionAST.TitleLocation><number>location,
            message: rawCommandMessage(message)
        } as MCFunctionAST.TitleRawCommand);
    }

    //% group="TITLERAW" weight=109
    //% blockId=command_titleraw_control blockHidden=true
    //% block="TITLERAW player $target action $action"
    //% target.shadow="mcfunction_target_selector" action.shadow="mcfunction_title_clear"
    export function titleRawControl(target: MCFunctionFields.TargetValue, action: TitleActionValue): void {
        let command = MCFunctionAST.createTitleCommand(target ? target.target : undefined,
            action ? action.action : <MCFunctionAST.TitleAction>-1, undefined, undefined,
            action ? action.fadeIn : undefined, action ? action.stay : undefined,
            action ? action.fadeOut : undefined);
        command.kind = MCFunctionAST.CommandKind.TitleRaw;
        executeAudioCommand(command);
    }

    function rawCommandMessage(message: ResourceText.Value): MCFunctionResource.TextValue {
        return message && message.text ? MCFunctionResource.join(message.text, undefined) : undefined;
    }

    export class ReplaceItemHandlingValue {
        handling: MCFunctionAST.ReplaceItemHandling;
        constructor(handling: MCFunctionAST.ReplaceItemHandling) { this.handling = handling; }
    }
    /** Keeps the old item if the destination slot is occupied. */
    //% subcategory="Inventory and Item Commands"
    //% group="REPLACEITEM" weight=99
    //% blockId=mcfunction_replaceitem_keep
    //% block="keep old item"
    export function replaceItemKeep(): ReplaceItemHandlingValue {
        return new ReplaceItemHandlingValue(MCFunctionAST.ReplaceItemHandling.Keep);
    }
    /** Replaces the old item in the destination slot. */
    //% subcategory="Inventory and Item Commands"
    //% group="REPLACEITEM" weight=98
    //% blockId=mcfunction_replaceitem_destroy
    //% block="destroy old item"
    export function replaceItemDestroy(): ReplaceItemHandlingValue {
        return new ReplaceItemHandlingValue(MCFunctionAST.ReplaceItemHandling.Destroy);
    }
    function replaceStack(id: string, count?: GiveCountValue, data?: GiveDataValue,
        components?: MCFunctionFields.ItemComponentsValue): MCFunctionAST.ItemStack {
        let stack = MCFunctionAST.createItemStack(id,
            count ? count.count : undefined, data ? data.data : undefined);
        if (components) stack.components = components.components;
        return stack;
    }
    export class ReplaceItemDestinationValue {
        kind: MCFunctionAST.ReplaceItemDestination;
        slotId: number;
        position?: MCFunctionAST.Position;
        target?: MCFunctionAST.PlayerTarget;
        slot?: MCFunctionAST.SlotLocation;
        constructor(kind: MCFunctionAST.ReplaceItemDestination, slotId: number) {
            this.kind = kind;
            this.slotId = slotId;
        }
    }

    /** Replaces an item in the specified block container or entity slot, with optional amount, data and components. */
    //% subcategory="Inventory and Item Commands"
    //% blockId=command_replaceitem_unified group="REPLACEITEM" weight=111
    //% block="REPLACEITEM destination $destination item $item || existing item $handling | count $count | data $data | components $components"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% destination.shadow="mcfunction_replaceitem_destination_block" item.shadow="mcfunction_item_custom_id"
    //% handling.shadow="mcfunction_replaceitem_destroy" count.shadow="mcfunction_give_count"
    //% data.shadow="mcfunction_give_data" components.shadow="mcfunction_item_components"
    export function replaceItem(destination: ReplaceItemDestinationValue, item: string, handling?: ReplaceItemHandlingValue,
        count?: GiveCountValue, data?: GiveDataValue, components?: MCFunctionFields.ItemComponentsValue): void {
        let command: MCFunctionAST.ReplaceItemCommand = {
            kind: MCFunctionAST.CommandKind.ReplaceItem,
            destination: destination ? destination.kind : <MCFunctionAST.ReplaceItemDestination>-1,
            slotId: destination ? destination.slotId : undefined,
            position: destination ? destination.position : undefined,
            target: destination ? destination.target : undefined,
            slot: destination ? destination.slot : undefined,
            item: replaceStack(item, count, data, components),
            handling: handling ? handling.handling : undefined
        };
        executeAudioCommand(command);
    }

    /** Specifies a block container position and slot index for item replacement. */
    //% subcategory="Inventory and Item Commands"
    //% blockId=mcfunction_replaceitem_destination_block group="REPLACEITEM" weight=102
    //% block="block position $position slot $slotId"
    //% position.shadow="mcfunction_position_absolute" slotId.defl=0
    export function replaceItemDestinationBlock(position: MCFunctionPositionFields.PositionValue,
        slotId: number): ReplaceItemDestinationValue {
        let destination = new ReplaceItemDestinationValue(MCFunctionAST.ReplaceItemDestination.Block, slotId);
        destination.position = position ? position.position : undefined;
        return destination;
    }

    /** Specifies the entity, inventory or equipment slot type and slot index for replacement. */
    //% subcategory="Inventory and Item Commands"
    //% blockId=mcfunction_replaceitem_destination_entity group="REPLACEITEM" weight=101
    //% block="entity $target equipment $slot slot $slotId"
    //% target.shadow="mcfunction_target_selector" slotId.defl=0
    export function replaceItemDestinationEntity(target: MCFunctionFields.TargetValue,
        slot: MCFunctionAST.SlotLocation, slotId: number): ReplaceItemDestinationValue {
        let destination = new ReplaceItemDestinationValue(MCFunctionAST.ReplaceItemDestination.Entity, slotId);
        destination.target = target ? target.target : undefined;
        destination.slot = slot;
        return destination;
    }

    //% group="REPLACEITEM" weight=110
    //% blockId=command_replaceitem_block blockHidden=true
    //% block="REPLACEITEM BLOCK at $position slot $slotId item $item || handling $handling count $count data $data components $components"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% position.shadow="mcfunction_position_absolute"
    //% item.shadow="mcfunction_item_custom_id"
    //% slotId.defl=0
    //% handling.shadow="mcfunction_replaceitem_destroy"
    //% count.shadow="mcfunction_give_count"
    //% data.shadow="mcfunction_give_data"
    //% components.shadow="mcfunction_item_components"
    export function replaceItemBlock(position: MCFunctionPositionFields.PositionValue,
        slotId: number, item: string, handling?: ReplaceItemHandlingValue,
        count?: GiveCountValue, data?: GiveDataValue,
        components?: MCFunctionFields.ItemComponentsValue): void {
        executeAudioCommand(MCFunctionBlocks.createReplaceItemBlockCommand(
            position ? position.position : undefined, slotId, replaceStack(item,count,data,components),
            handling ? handling.handling : undefined));
    }
    //% group="REPLACEITEM" weight=109
    //% blockId=command_replaceitem_entity blockHidden=true
    //% block="REPLACEITEM ENTITY target $target equipment $slot slot $slotId item $item || handling $handling count $count data $data components $components"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% target.shadow="mcfunction_target_selector"
    //% item.shadow="mcfunction_item_custom_id"
    //% slotId.defl=0
    //% handling.shadow="mcfunction_replaceitem_destroy"
    //% count.shadow="mcfunction_give_count"
    //% data.shadow="mcfunction_give_data"
    //% components.shadow="mcfunction_item_components"
    export function replaceItemEntity(target: MCFunctionFields.TargetValue,
        slot: MCFunctionAST.SlotLocation, slotId: number, item: string,
        handling?: ReplaceItemHandlingValue, count?: GiveCountValue,
        data?: GiveDataValue, components?: MCFunctionFields.ItemComponentsValue): void {
        executeAudioCommand(MCFunctionBlocks.createReplaceItemEntityCommand(
            target ? target.target : undefined, slot, slotId, replaceStack(item,count,data,components),
            handling ? handling.handling : undefined));
    }

    export class AbilityActionValue {
        action: MCFunctionAST.AbilityAction; ability?: string; value?: boolean;
        constructor(action: MCFunctionAST.AbilityAction, ability?: string, value?: boolean) {
            this.action = action; this.ability = ability; this.value = value;
        }
    }
    /** Creates an Education ability-setting operation with the chosen value. */
    //% subcategory="Education Commands"
    //% blockNamespace=Command group="ABILITY" weight=100
    //% blockId=mcfunction_ability_set
    //% block="set ability $ability to $value"
    //% ability.shadow="text" ability.defl="mayfly"
    export function abilitySet(ability: string, value: MCFunctionFields.BooleanLiteral): AbilityActionValue {
        return new AbilityActionValue(MCFunctionAST.AbilityAction.Set, ability,
            MCFunctionFields.booleanLiteralValue(value));
    }
    /** Creates a query for one ability or all abilities. Preview output may be limited. */
    //% subcategory="Education Commands"
    //% blockNamespace=Command group="ABILITY" weight=99
    //% blockId=mcfunction_ability_query
    //% block="query abilities || name $ability"
    //% expandableArgumentMode="enabled"
    //% ability.shadow="text" ability.defl=""
    export function abilityQuery(ability?: string): AbilityActionValue {
        return new AbilityActionValue(MCFunctionAST.AbilityAction.Query, ability);
    }
    /** Runs the selected Education ability operation for target players. */
    //% subcategory="Education Commands"
    //% blockNamespace=Command group="ABILITY" weight=110
    //% blockId=command_ability
    //% block="ABILITY player $target action $action"
    //% target.shadow="mcfunction_target_selector"
    //% action.shadow="mcfunction_ability_set"
    //% inlineInputMode=external
    export function ability(target: MCFunctionFields.TargetValue, action: AbilityActionValue): void {
        executeAudioCommand(MCFunctionBlocks.createAbilityCommand(target ? target.target : undefined,
            action ? action.action : <MCFunctionAST.AbilityAction>-1,
            action ? action.ability : undefined, action ? action.value : undefined));
    }
    /** Toggles the executing player's World Builder privilege in Education. */
    //% subcategory="Education Commands"
    //% blockNamespace=Command group="WORLDBUILDER" weight=110
    //% blockId=command_worldbuilder
    //% block="WORLDBUILDER toggle for executor"
    export function worldBuilder(): void {
        executeAudioCommand(MCFunctionBlocks.createWorldBuilderCommand());
    }
    /** Runs IMMUTABLEWORLD, optionally providing the Education world-editing restriction value. */
    //% subcategory="Education Commands"
    //% blockNamespace=Command group="IMMUTABLEWORLD" weight=110
    //% blockId=command_immutableworld
    //% block="IMMUTABLEWORLD || value $value"
    //% expandableArgumentMode="enabled"
    export function immutableWorld(value?: MCFunctionFields.BooleanLiteral): void {
        executeAudioCommand(MCFunctionBlocks.createImmutableWorldCommand(
            value == undefined ? undefined : MCFunctionFields.booleanLiteralValue(value)));
    }
}
