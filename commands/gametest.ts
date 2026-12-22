namespace MCFunctionAST {
    export enum GameTestAction {
        Create,
        Run,
        RunRepeated,
        RunSet,
        RunSetUntilFail,
        RunThis,
        RunThese,
        Position,
        StopAll,
        ClearAll
    }

    export interface GameTestCommand extends CommandNode {
        action: GameTestAction;
        name?: string;
        width?: number;
        height?: number;
        depth?: number;
        rotationSteps?: number;
        stopOnFailure?: boolean;
        repeatCount?: number;
        tag?: string;
    }

    export enum ScriptCaptureAction {
        //% block="start"
        Start,
        //% block="stop"
        Stop
    }

    export interface ScriptDiagnosticsCommand extends CommandNode {
        action: ScriptCaptureAction;
    }

    export interface ScriptProfilerCommand extends CommandNode {
        action: ScriptCaptureAction;
    }

    export enum ScriptDebuggerAction {
        Connect,
        Listen,
        Close
    }

    export interface ScriptDebuggerCommand extends CommandNode {
        action: ScriptDebuggerAction;
        host?: string;
        port?: number;
    }
}
