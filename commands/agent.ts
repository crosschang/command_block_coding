namespace MCFunctionAST {
    export interface RemoveCommand extends CommandNode {
        target: Selector;
    }

    export enum AgentAction {
        Move,
        Turn,
        Teleport,
        Interact,
        Attack,
        Destroy,
        Place,
        Till,
        Collect,
        Transfer,
        SetItem,
        Drop,
        DropAll,
        GetPosition,
        Detect,
        DetectRedstone,
        Inspect,
        InspectData,
        GetItemCount,
        GetItemSpace,
        GetItemDetail,
        Create
    }

    export const agentActionTokens = [
        "move", "turn", "tp", "interact", "attack", "destroy", "place", "till",
        "collect", "transfer", "setitem", "drop", "dropall", "getposition",
        "detect", "detectredstone", "inspect", "inspectdata", "getitemcount",
        "getitemspace", "getitemdetail", "create"
    ];

    export enum AgentDirection {
        //% block="앞"
        Forward,
        //% block="뒤"
        Back,
        //% block="왼쪽"
        Left,
        //% block="오른쪽"
        Right,
        //% block="위"
        Up,
        //% block="아래"
        Down
    }

    export const agentDirectionTokens = ["forward", "back", "left", "right", "up", "down"];

    export enum AgentTurn {
        //% block="왼쪽"
        Left,
        //% block="오른쪽"
        Right
    }

    export const agentTurnTokens = ["left", "right"];

    export interface AgentArguments {
        direction?: AgentDirection;
        turn?: AgentTurn;
        position?: Position;
        slot?: number;
        destinationSlot?: number;
        itemId?: string;
        count?: number;
        data?: number;
    }

    export interface AgentCommand extends CommandNode {
        action: AgentAction;
        args: AgentArguments;
    }
}
