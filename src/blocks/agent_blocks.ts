namespace Command {
    function executeAgent(action: MCFunctionAST.AgentAction, args: MCFunctionAST.AgentArguments = {}): void {
        let command: MCFunctionAST.AgentCommand = { kind: MCFunctionAST.CommandKind.Agent, action: action, args: args };
        Command.executeAudioCommand(command);
    }

    export enum AgentMovementAction {
        //% block="move"
        Move,
        //% block="interact"
        Interact,
        //% block="attack"
        Attack,
        //% block="destroy block"
        Destroy,
        //% block="till"
        Till
    }

    /** Runs the chosen movement or action in the specified direction for the executor's Agent. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_movement blockNamespace=Command group="AGENT" weight=130
    //% block="AGENT action $action direction $direction"
    export function agentMoveOrAct(action: AgentMovementAction, direction: MCFunctionAST.AgentDirection): void {
        let actions = [
            MCFunctionAST.AgentAction.Move, MCFunctionAST.AgentAction.Interact, MCFunctionAST.AgentAction.Attack,
            MCFunctionAST.AgentAction.Destroy, MCFunctionAST.AgentAction.Till
        ];
        executeAgent(actions[<number>action], { direction: direction });
    }

    export enum AgentSenseAction {
        //% block="detect block"
        Detect,
        //% block="detect redstone"
        DetectRedstone,
        //% block="inspect block type"
        Inspect,
        //% block="inspect block data"
        InspectData
    }

    /** Queries a block or redstone in the specified direction of the Agent. Some result paths need additional verification. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_sense blockNamespace=Command group="AGENT" weight=99
    //% block="AGENT $action direction $direction"
    export function agentSense(action: AgentSenseAction, direction: MCFunctionAST.AgentDirection): void {
        let actions = [
            MCFunctionAST.AgentAction.Detect, MCFunctionAST.AgentAction.DetectRedstone,
            MCFunctionAST.AgentAction.Inspect, MCFunctionAST.AgentAction.InspectData
        ];
        executeAgent(actions[<number>action], { direction: direction });
    }

    export enum AgentSlotQuery {
        //% block="get item count"
        GetItemCount,
        //% block="get remaining space"
        GetItemSpace,
        //% block="get item type"
        GetItemDetail
    }

    /** Queries item count, free space or item details in an Agent inventory slot. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_slot_query blockNamespace=Command group="AGENT" weight=95
    //% block="AGENT $action slot $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentQuerySlot(action: AgentSlotQuery, slot: number): void {
        let actions = [
            MCFunctionAST.AgentAction.GetItemCount, MCFunctionAST.AgentAction.GetItemSpace, MCFunctionAST.AgentAction.GetItemDetail
        ];
        executeAgent(actions[<number>action], { slot: slot });
    }

    /** Move the Agent one block in the selected direction. */
    //% blockId=command_agent_move blockNamespace=Education group="AGENT" weight=130 blockHidden=true
    //% block="AGENT move $direction"
    export function agentMove(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Move, { direction: direction });
    }

    /** Turns the executor's Agent in the specified direction. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_turn blockNamespace=Command group="AGENT" weight=129
    //% block="AGENT turn $turn"
    export function agentTurn(turn: MCFunctionAST.AgentTurn): void {
        executeAgent(MCFunctionAST.AgentAction.Turn, { turn: turn });
    }

    /** Teleports the executor's Agent to the specified position. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_tp blockNamespace=Command group="AGENT" weight=128
    //% block="AGENT teleport to $position"
    //% position.shadow="mcfunction_position_relative"
    export function agentTeleport(position: MCFunctionPositionFields.PositionValue): void {
        executeAgent(MCFunctionAST.AgentAction.Teleport, { position: position ? position.position : undefined });
    }

    //% blockId=command_agent_interact blockNamespace=Education group="AGENT" weight=120 blockHidden=true
    //% block="AGENT interact $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Back
    export function agentInteract(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Interact, { direction: direction });
    }

    //% blockId=command_agent_attack blockNamespace=Education group="AGENT" weight=119 blockHidden=true
    //% block="AGENT attack $direction"
    export function agentAttack(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Attack, { direction: direction });
    }

    //% blockId=command_agent_destroy blockNamespace=Education group="AGENT" weight=118 blockHidden=true
    //% block="AGENT destroy block $direction"
    export function agentDestroy(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Destroy, { direction: direction });
    }

    /** Places an item from the selected Agent inventory slot in the specified direction. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_place blockNamespace=Command group="AGENT" weight=117
    //% block="AGENT place from slot $slot direction $direction"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentPlace(slot: number, direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Place, { slot: slot, direction: direction });
    }

    //% blockId=command_agent_till blockNamespace=Education group="AGENT" weight=116 blockHidden=true
    //% block="AGENT till $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Back
    export function agentTill(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Till, { direction: direction });
    }

    /** Expand the item input to collect only the specified item type. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_collect blockNamespace=Command group="AGENT" weight=110
    //% block="AGENT collect items || item $itemId"
    //% expandableArgumentMode="enabled" itemId.shadow="mcfunction_item_registry_minecraft_white_wool"
    export function agentCollect(itemId?: string): void {
        executeAgent(MCFunctionAST.AgentAction.Collect, { itemId: itemId == undefined ? "all" : itemId });
    }

    /** Moves the specified item count between two Agent inventory slots. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_transfer blockNamespace=Command group="AGENT" weight=109
    //% block="AGENT transfer from slot $slot count $count to slot $destinationSlot"
    //% slot.min=1 slot.max=27 slot.defl=1 destinationSlot.min=1 destinationSlot.max=27 destinationSlot.defl=2
    //% count.min=1 count.defl=1 inlineInputMode=external
    export function agentTransfer(slot: number, count: number, destinationSlot: number): void {
        executeAgent(MCFunctionAST.AgentAction.Transfer, { slot: slot, destinationSlot: destinationSlot, count: count });
    }

    /** Sets the item, count and data value in the selected Agent inventory slot. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_setitem blockNamespace=Command group="AGENT" weight=108
    //% block="AGENT set item in slot $slot | item $itemId | count $count data value $data"
    //% slot.min=1 slot.max=27 slot.defl=1 count.min=1 count.defl=1 data.min=0 data.defl=0
    //% itemId.shadow="mcfunction_item_registry_minecraft_orange_wool" inlineInputMode=external
    export function agentSetItem(slot: number, itemId: string, count: number, data: number): void {
        executeAgent(MCFunctionAST.AgentAction.SetItem,
            { slot: slot, itemId: itemId, count: count, data: data });
    }

    /** Drops the specified item count from an Agent slot in the chosen direction. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_drop blockNamespace=Command group="AGENT" weight=107
    //% block="AGENT drop from slot $slot count $count direction $direction"
    //% slot.min=1 slot.max=27 slot.defl=1 count.min=1 count.defl=1
    export function agentDrop(slot: number, count: number, direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Drop, { slot: slot, count: count, direction: direction });
    }

    /** Drops all items from the Agent inventory in the chosen direction. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_dropall blockNamespace=Command group="AGENT" weight=106
    //% block="AGENT drop all items $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Down
    export function agentDropAll(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.DropAll, { direction: direction });
    }

    /** Query the Agent's position. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_getposition blockNamespace=Command group="AGENT" weight=100
    //% block="AGENT get position"
    export function agentGetPosition(): void {
        executeAgent(MCFunctionAST.AgentAction.GetPosition);
    }

    //% blockId=command_agent_detect blockNamespace=Education group="AGENT" weight=99 blockHidden=true
    //% block="AGENT detect block $direction"
    export function agentDetect(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Detect, { direction: direction });
    }

    //% blockId=command_agent_detectredstone blockNamespace=Education group="AGENT" weight=98 blockHidden=true
    //% block="AGENT detect redstone $direction"
    export function agentDetectRedstone(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.DetectRedstone, { direction: direction });
    }

    //% blockId=command_agent_inspect blockNamespace=Education group="AGENT" weight=97 blockHidden=true
    //% block="AGENT inspect block type $direction"
    export function agentInspect(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Inspect, { direction: direction });
    }

    //% blockId=command_agent_inspectdata blockNamespace=Education group="AGENT" weight=96 blockHidden=true
    //% block="AGENT inspect block data $direction"
    export function agentInspectData(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.InspectData, { direction: direction });
    }

    //% blockId=command_agent_getitemcount blockNamespace=Education group="AGENT" weight=95 blockHidden=true
    //% block="AGENT get item count in slot $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentGetItemCount(slot: number): void {
        executeAgent(MCFunctionAST.AgentAction.GetItemCount, { slot: slot });
    }

    //% blockId=command_agent_getitemspace blockNamespace=Education group="AGENT" weight=94 blockHidden=true
    //% block="AGENT get remaining space in slot $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentGetItemSpace(slot: number): void {
        executeAgent(MCFunctionAST.AgentAction.GetItemSpace, { slot: slot });
    }

    //% blockId=command_agent_getitemdetail blockNamespace=Education group="AGENT" weight=93 blockHidden=true
    //% block="AGENT get item type in slot $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentGetItemDetail(slot: number): void {
        executeAgent(MCFunctionAST.AgentAction.GetItemDetail, { slot: slot });
    }

    /** Create the Agent for the current executor. */
    //% subcategory="Education Commands"
    //% blockId=command_agent_create blockNamespace=Command group="AGENT" weight=90
    //% block="AGENT create"
    export function agentCreate(): void {
        executeAgent(MCFunctionAST.AgentAction.Create);
    }

    /** Remove the selected entity. The default target is your Agent (@c). */
    //% subcategory="Education Commands"
    //% blockId=command_remove_entity blockNamespace=Command group="REMOVE" weight=110
    //% block="REMOVE target $target"
    //% target.shadow="mcfunction_selector_own_agent"
    export function removeEntity(target: MCFunctionFields.SelectorValue): void {
        let command: MCFunctionAST.RemoveCommand = {
            kind: MCFunctionAST.CommandKind.Remove, target: target ? target.selector : undefined
        };
        executeAudioCommand(command);
    }
}
