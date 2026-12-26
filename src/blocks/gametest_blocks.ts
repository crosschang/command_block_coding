namespace Command {
    export enum GameTestSetMode {
        //% block="once"
        Once,
        //% block="until failure"
        UntilFailure
    }

    export enum GameTestNearbyTarget {
        //% block="this test"
        ThisTest,
        //% block="nearby tests"
        Nearby
    }

    export enum GameTestManageAction {
        //% block="stop all"
        StopAll,
        //% block="clear all"
        ClearAll
    }

    /**
     * Create a test area. Specify its width, height and depth in that order.
     * @param width width, eg: 3
     * @param height height, eg: 3
     * @param depth depth, eg: 3
     */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_gametest_create group="GAMETEST" weight=110
    //% block="GAMETEST create $name || width $width | height $height | depth $depth"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% name.shadow="text" name.defl="lesson:test"
    export function gameTestCreate(name: string, width?: number, height?: number, depth?: number): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest, action: MCFunctionAST.GameTestAction.Create,
            name: name, width: width, height: height, depth: depth
        };
        executeAudioCommand(command);
    }

    export class GameTestRunModeValue {
        repeated: boolean;
        stopOnFailure?: boolean;
        repeatCount?: number;
        constructor(repeated: boolean, stopOnFailure?: boolean, repeatCount?: number) {
            this.repeated = repeated;
            this.stopOnFailure = stopOnFailure;
            this.repeatCount = repeatCount;
        }
    }

    /**
     * Runs a registered GameTest once or repeatedly, with optional rotation.
     * @param rotationSteps rotation steps, eg: 0
     */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_gametest_run_unified group="GAMETEST" weight=109
    //% block="GAMETEST run $name mode $mode || rotation steps $rotationSteps"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% name.shadow="text" name.defl="lesson:test" mode.shadow="mcfunction_gametest_run_once"
    export function runGameTest(name: string, mode: GameTestRunModeValue, rotationSteps?: number): void {
        if (mode && mode.repeated) {
            gameTestRunRepeated(name, mode.stopOnFailure, mode.repeatCount, rotationSteps);
        } else {
            gameTestRun(name, rotationSteps);
        }
    }

    /** Selects a single execution of the GameTest. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=mcfunction_gametest_run_once group="GAMETEST" weight=99
    //% block="run once"
    export function gameTestRunOnceMode(): GameTestRunModeValue {
        return new GameTestRunModeValue(false);
    }

    /** Selects repeated GameTest execution and whether to stop at the first failure. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=mcfunction_gametest_run_repeat group="GAMETEST" weight=98
    //% block="repeat $repeatCount times stop on failure $stopOnFailure"
    //% stopOnFailure.shadow="toggleOnOff" stopOnFailure.defl=true repeatCount.defl=2
    export function gameTestRunRepeatMode(repeatCount: number, stopOnFailure: boolean): GameTestRunModeValue {
        return new GameTestRunModeValue(true, stopOnFailure, repeatCount);
    }

    /**
     * Run the named GameTest once.
     * @param rotationSteps rotation steps, eg: 0
     */
    //% blockId=command_gametest_run group="GAMETEST" weight=109 blockHidden=true
    //% block="GAMETEST run $name || rotation steps $rotationSteps"
    //% expandableArgumentMode="enabled" name.shadow="text" name.defl="lesson:test"
    export function gameTestRun(name: string, rotationSteps?: number): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest, action: MCFunctionAST.GameTestAction.Run,
            name: name, rotationSteps: rotationSteps
        };
        executeAudioCommand(command);
    }

    /**
     * Run the same test the specified number of times.
     * @param rotationSteps rotation steps, eg: 0
     */
    //% blockId=command_gametest_run_repeated group="GAMETEST" weight=108 blockHidden=true
    //% block="GAMETEST repeat $name | stop on failure $stopOnFailure | count $repeatCount || rotation steps $rotationSteps"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% name.shadow="text" name.defl="lesson:test" stopOnFailure.shadow="toggleOnOff" stopOnFailure.defl=true
    //% repeatCount.defl=2
    export function gameTestRunRepeated(name: string, stopOnFailure: boolean, repeatCount: number,
        rotationSteps?: number): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest, action: MCFunctionAST.GameTestAction.RunRepeated,
            name: name, stopOnFailure: stopOnFailure, repeatCount: repeatCount, rotationSteps: rotationSteps
        };
        executeAudioCommand(command);
    }

    /**
     * Run a set of tests. Enter the tag before specifying rotation steps.
     * @param tag test tag, eg: suite:default
     * @param rotationSteps rotation steps, eg: 0
     */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_gametest_run_set group="GAMETEST" weight=107
    //% block="GAMETEST run test set $mode || tag $tag | rotation steps $rotationSteps"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% tag.shadow="text"
    export function gameTestRunSet(mode: GameTestSetMode, tag?: string, rotationSteps?: number): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest,
            action: mode == GameTestSetMode.UntilFailure
                ? MCFunctionAST.GameTestAction.RunSetUntilFail : MCFunctionAST.GameTestAction.RunSet,
            tag: tag, rotationSteps: rotationSteps
        };
        executeAudioCommand(command);
    }

    /** Run this test or nearby placed tests. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_gametest_run_placed group="GAMETEST" weight=106
    //% block="GAMETEST run placed tests $target"
    export function gameTestRunPlaced(target: GameTestNearbyTarget): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest,
            action: target == GameTestNearbyTarget.Nearby
                ? MCFunctionAST.GameTestAction.RunThese : MCFunctionAST.GameTestAction.RunThis
        };
        executeAudioCommand(command);
    }

    /** Show the position relative to the test origin. A player must run this command. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_gametest_pos group="GAMETEST" weight=105
    //% block="GAMETEST show position relative to test origin"
    export function gameTestPosition(): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest, action: MCFunctionAST.GameTestAction.Position
        };
        executeAudioCommand(command);
    }

    /** Stop active tests or clear placed tests. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_gametest_manage group="GAMETEST" weight=104
    //% block="GAMETEST manage tests $action"
    export function gameTestManage(action: GameTestManageAction): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest,
            action: action == GameTestManageAction.ClearAll
                ? MCFunctionAST.GameTestAction.ClearAll : MCFunctionAST.GameTestAction.StopAll
        };
        executeAudioCommand(command);
    }

    export enum ScriptCaptureKind {
        //% block="diagnostics capture"
        Diagnostics,
        //% block="profiling"
        Profiler
    }

    /** Start or stop script diagnostics capture or profiling. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_script_capture group="SCRIPT" weight=111
    //% block="SCRIPT $kind $action"
    export function scriptCapture(kind: ScriptCaptureKind, action: MCFunctionAST.ScriptCaptureAction): void {
        if (kind === ScriptCaptureKind.Profiler) {
            scriptProfiler(action);
        } else {
            scriptDiagnostics(kind === ScriptCaptureKind.Diagnostics ? action : <MCFunctionAST.ScriptCaptureAction>-1);
        }
    }

    /** Start or stop script diagnostics capture. Run in game chat with administrator permissions. */
    //% blockId=command_script_diagnostics group="SCRIPT" weight=110 blockHidden=true
    //% block="SCRIPT diagnostics capture $action"
    export function scriptDiagnostics(action: MCFunctionAST.ScriptCaptureAction): void {
        let command: MCFunctionAST.ScriptDiagnosticsCommand = {
            kind: MCFunctionAST.CommandKind.ScriptDiagnostics, action: action
        };
        executeAudioCommand(command);
    }

    /**
     * Connect to a debugger. Enter the host before specifying a port. Run in game chat with administrator permissions.
     * @param host debugger address, eg: 127.0.0.1
     * @param port port, eg: 19144
     */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_script_debugger_connect group="SCRIPT" weight=109
    //% block="SCRIPT debugger connect || host $host | port $port"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% host.shadow="text" port.min=1 port.max=65535
    export function scriptDebuggerConnect(host?: string, port?: number): void {
        let command: MCFunctionAST.ScriptDebuggerCommand = {
            kind: MCFunctionAST.CommandKind.ScriptDebugger, action: MCFunctionAST.ScriptDebuggerAction.Connect,
            host: host, port: port
        };
        executeAudioCommand(command);
    }

    /** Wait for a debugger connection on the specified port. The game may stop accepting further commands while it waits. Run in game chat with administrator permissions. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_script_debugger_listen group="SCRIPT" weight=108
    //% block="SCRIPT debugger listen on port $port"
    //% port.defl=19144 port.min=1 port.max=65535
    export function scriptDebuggerListen(port: number): void {
        let command: MCFunctionAST.ScriptDebuggerCommand = {
            kind: MCFunctionAST.CommandKind.ScriptDebugger, action: MCFunctionAST.ScriptDebuggerAction.Listen,
            port: port
        };
        executeAudioCommand(command);
    }

    /** Close the debugger. Run in game chat with administrator permissions. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_script_debugger_close group="SCRIPT" weight=107
    //% block="SCRIPT debugger close"
    export function scriptDebuggerClose(): void {
        let command: MCFunctionAST.ScriptDebuggerCommand = {
            kind: MCFunctionAST.CommandKind.ScriptDebugger, action: MCFunctionAST.ScriptDebuggerAction.Close
        };
        executeAudioCommand(command);
    }

    /** Start or stop script profiling. Run in game chat with administrator permissions. */
    //% blockId=command_script_profiler group="SCRIPT" weight=106 blockHidden=true
    //% block="SCRIPT profiling $action"
    export function scriptProfiler(action: MCFunctionAST.ScriptCaptureAction): void {
        let command: MCFunctionAST.ScriptProfilerCommand = {
            kind: MCFunctionAST.CommandKind.ScriptProfiler, action: action
        };
        executeAudioCommand(command);
    }
}
