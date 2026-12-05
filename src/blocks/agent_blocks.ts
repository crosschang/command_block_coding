namespace Command {
    function executeAgent(action: MCFunctionAST.AgentAction, args: MCFunctionAST.AgentArguments = {}): void {
        let command: MCFunctionAST.AgentCommand = { kind: MCFunctionAST.CommandKind.Agent, action: action, args: args };
        Command.executeAudioCommand(command);
    }

    export enum AgentMovementAction {
        //% block="이동"
        Move,
        //% block="상호작용"
        Interact,
        //% block="공격"
        Attack,
        //% block="블록 파괴"
        Destroy,
        //% block="경작"
        Till
    }

    //% blockId=command_agent_movement blockNamespace=Education group="AGENT" weight=130
    //% block="AGENT 동작 $action 방향 $direction"
    export function agentMoveOrAct(action: AgentMovementAction, direction: MCFunctionAST.AgentDirection): void {
        let actions = [
            MCFunctionAST.AgentAction.Move, MCFunctionAST.AgentAction.Interact, MCFunctionAST.AgentAction.Attack,
            MCFunctionAST.AgentAction.Destroy, MCFunctionAST.AgentAction.Till
        ];
        executeAgent(actions[<number>action], { direction: direction });
    }

    export enum AgentSenseAction {
        //% block="블록 감지"
        Detect,
        //% block="레드스톤 감지"
        DetectRedstone,
        //% block="블록 종류 조회"
        Inspect,
        //% block="블록 데이터 조회"
        InspectData
    }

    //% blockId=command_agent_sense blockNamespace=Education group="AGENT" weight=99
    //% block="AGENT $action 방향 $direction"
    export function agentSense(action: AgentSenseAction, direction: MCFunctionAST.AgentDirection): void {
        let actions = [
            MCFunctionAST.AgentAction.Detect, MCFunctionAST.AgentAction.DetectRedstone,
            MCFunctionAST.AgentAction.Inspect, MCFunctionAST.AgentAction.InspectData
        ];
        executeAgent(actions[<number>action], { direction: direction });
    }

    export enum AgentSlotQuery {
        //% block="아이템 수 조회"
        GetItemCount,
        //% block="남은 공간 조회"
        GetItemSpace,
        //% block="아이템 종류 조회"
        GetItemDetail
    }

    //% blockId=command_agent_slot_query blockNamespace=Education group="AGENT" weight=95
    //% block="AGENT $action 슬롯 $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentQuerySlot(action: AgentSlotQuery, slot: number): void {
        let actions = [
            MCFunctionAST.AgentAction.GetItemCount, MCFunctionAST.AgentAction.GetItemSpace, MCFunctionAST.AgentAction.GetItemDetail
        ];
        executeAgent(actions[<number>action], { slot: slot });
    }

    /** 에이전트를 선택한 방향으로 한 칸 이동합니다. */
    //% blockId=command_agent_move blockNamespace=Education group="AGENT" weight=130 blockHidden=true
    //% block="AGENT 이동 방향 $direction"
    export function agentMove(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Move, { direction: direction });
    }

    //% blockId=command_agent_turn blockNamespace=Education group="AGENT" weight=129
    //% block="AGENT 회전 $turn"
    export function agentTurn(turn: MCFunctionAST.AgentTurn): void {
        executeAgent(MCFunctionAST.AgentAction.Turn, { turn: turn });
    }

    //% blockId=command_agent_tp blockNamespace=Education group="AGENT" weight=128
    //% block="AGENT 순간이동 위치 $position"
    //% position.shadow="mcfunction_position_relative"
    export function agentTeleport(position: MCFunctionPositionFields.PositionValue): void {
        executeAgent(MCFunctionAST.AgentAction.Teleport, { position: position ? position.position : undefined });
    }

    //% blockId=command_agent_interact blockNamespace=Education group="AGENT" weight=120 blockHidden=true
    //% block="AGENT 상호작용 방향 $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Back
    export function agentInteract(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Interact, { direction: direction });
    }

    //% blockId=command_agent_attack blockNamespace=Education group="AGENT" weight=119 blockHidden=true
    //% block="AGENT 공격 방향 $direction"
    export function agentAttack(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Attack, { direction: direction });
    }

    //% blockId=command_agent_destroy blockNamespace=Education group="AGENT" weight=118 blockHidden=true
    //% block="AGENT 블록 파괴 방향 $direction"
    export function agentDestroy(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Destroy, { direction: direction });
    }

    //% blockId=command_agent_place blockNamespace=Education group="AGENT" weight=117
    //% block="AGENT 설치 슬롯 $slot 방향 $direction"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentPlace(slot: number, direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Place, { slot: slot, direction: direction });
    }

    //% blockId=command_agent_till blockNamespace=Education group="AGENT" weight=116 blockHidden=true
    //% block="AGENT 경작 방향 $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Back
    export function agentTill(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Till, { direction: direction });
    }

    /** 아이템을 펼쳐 지정하면 해당 종류만 수집합니다. */
    //% blockId=command_agent_collect blockNamespace=Education group="AGENT" weight=110
    //% block="AGENT 아이템 수집 || 아이템 $itemId"
    //% expandableArgumentMode="enabled" itemId.shadow="mcfunction_item_registry_minecraft_white_wool"
    export function agentCollect(itemId?: string): void {
        executeAgent(MCFunctionAST.AgentAction.Collect, { itemId: itemId == undefined ? "all" : itemId });
    }

    //% blockId=command_agent_transfer blockNamespace=Education group="AGENT" weight=109
    //% block="AGENT 아이템 이동 출발 슬롯 $slot 개수 $count 도착 슬롯 $destinationSlot"
    //% slot.min=1 slot.max=27 slot.defl=1 destinationSlot.min=1 destinationSlot.max=27 destinationSlot.defl=2
    //% count.min=1 count.defl=1 inlineInputMode=external
    export function agentTransfer(slot: number, count: number, destinationSlot: number): void {
        executeAgent(MCFunctionAST.AgentAction.Transfer, { slot: slot, destinationSlot: destinationSlot, count: count });
    }

    //% blockId=command_agent_setitem blockNamespace=Education group="AGENT" weight=108
    //% block="AGENT 아이템 넣기 슬롯 $slot | 아이템 $itemId | 개수 $count 데이터 값 $data"
    //% slot.min=1 slot.max=27 slot.defl=1 count.min=1 count.defl=1 data.min=0 data.defl=0
    //% itemId.shadow="mcfunction_item_registry_minecraft_orange_wool" inlineInputMode=external
    export function agentSetItem(slot: number, itemId: string, count: number, data: number): void {
        executeAgent(MCFunctionAST.AgentAction.SetItem,
            { slot: slot, itemId: itemId, count: count, data: data });
    }

    //% blockId=command_agent_drop blockNamespace=Education group="AGENT" weight=107
    //% block="AGENT 아이템 버리기 슬롯 $slot 개수 $count 방향 $direction"
    //% slot.min=1 slot.max=27 slot.defl=1 count.min=1 count.defl=1
    export function agentDrop(slot: number, count: number, direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Drop, { slot: slot, count: count, direction: direction });
    }

    //% blockId=command_agent_dropall blockNamespace=Education group="AGENT" weight=106
    //% block="AGENT 모든 아이템 버리기 방향 $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Down
    export function agentDropAll(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.DropAll, { direction: direction });
    }

    /** 에이전트 위치 조회 명령을 실행합니다. */
    //% blockId=command_agent_getposition blockNamespace=Education group="AGENT" weight=100
    //% block="AGENT 위치 조회"
    export function agentGetPosition(): void {
        executeAgent(MCFunctionAST.AgentAction.GetPosition);
    }

    //% blockId=command_agent_detect blockNamespace=Education group="AGENT" weight=99 blockHidden=true
    //% block="AGENT 블록 감지 방향 $direction"
    export function agentDetect(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Detect, { direction: direction });
    }

    //% blockId=command_agent_detectredstone blockNamespace=Education group="AGENT" weight=98 blockHidden=true
    //% block="AGENT 레드스톤 감지 방향 $direction"
    export function agentDetectRedstone(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.DetectRedstone, { direction: direction });
    }

    //% blockId=command_agent_inspect blockNamespace=Education group="AGENT" weight=97 blockHidden=true
    //% block="AGENT 블록 종류 조회 방향 $direction"
    export function agentInspect(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.Inspect, { direction: direction });
    }

    //% blockId=command_agent_inspectdata blockNamespace=Education group="AGENT" weight=96 blockHidden=true
    //% block="AGENT 블록 데이터 조회 방향 $direction"
    export function agentInspectData(direction: MCFunctionAST.AgentDirection): void {
        executeAgent(MCFunctionAST.AgentAction.InspectData, { direction: direction });
    }

    //% blockId=command_agent_getitemcount blockNamespace=Education group="AGENT" weight=95 blockHidden=true
    //% block="AGENT 아이템 수 조회 슬롯 $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentGetItemCount(slot: number): void {
        executeAgent(MCFunctionAST.AgentAction.GetItemCount, { slot: slot });
    }

    //% blockId=command_agent_getitemspace blockNamespace=Education group="AGENT" weight=94 blockHidden=true
    //% block="AGENT 슬롯 남은 공간 조회 슬롯 $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentGetItemSpace(slot: number): void {
        executeAgent(MCFunctionAST.AgentAction.GetItemSpace, { slot: slot });
    }

    //% blockId=command_agent_getitemdetail blockNamespace=Education group="AGENT" weight=93 blockHidden=true
    //% block="AGENT 아이템 종류 조회 슬롯 $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentGetItemDetail(slot: number): void {
        executeAgent(MCFunctionAST.AgentAction.GetItemDetail, { slot: slot });
    }

    /** 현재 실행 주체의 에이전트 생성 명령을 실행합니다. */
    //% blockId=command_agent_create blockNamespace=Education group="AGENT" weight=90
    //% block="AGENT 생성"
    export function agentCreate(): void {
        executeAgent(MCFunctionAST.AgentAction.Create);
    }

    /** 선택한 엔티티를 제거합니다. 기본 대상은 내 에이전트(@c)입니다. */
    //% blockId=command_remove_entity blockNamespace=Education group="REMOVE" weight=110
    //% block="REMOVE 대상 $target"
    //% target.shadow="mcfunction_selector_own_agent"
    export function removeEntity(target: MCFunctionFields.SelectorValue): void {
        let command: MCFunctionAST.RemoveCommand = {
            kind: MCFunctionAST.CommandKind.Remove, target: target ? target.selector : undefined
        };
        executeAudioCommand(command);
    }
}
