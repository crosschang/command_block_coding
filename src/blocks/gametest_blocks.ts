namespace Command {
    export enum GameTestSetMode {
        //% block="한 번"
        Once,
        //% block="실패할 때까지"
        UntilFailure
    }

    export enum GameTestNearbyTarget {
        //% block="이 테스트"
        ThisTest,
        //% block="주변 테스트"
        Nearby
    }

    export enum GameTestManageAction {
        //% block="모두 중단"
        StopAll,
        //% block="모두 지우기"
        ClearAll
    }

    /**
     * 테스트 영역을 생성합니다. 크기는 너비부터 순서대로 지정합니다.
     * @param width 너비, eg: 3
     * @param height 높이, eg: 3
     * @param depth 깊이, eg: 3
     */
    //% blockId=command_gametest_create group="GAMETEST" weight=110
    //% block="GAMETEST 테스트 생성 $name || 너비 $width | 높이 $height | 깊이 $depth"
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

    /** @param rotationSteps 회전 단계, eg: 0 */
    //% blockId=command_gametest_run_unified group="GAMETEST" weight=109
    //% block="GAMETEST 실행 $name 방식 $mode || 회전 단계 $rotationSteps"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% name.shadow="text" name.defl="lesson:test" mode.shadow="mcfunction_gametest_run_once"
    export function runGameTest(name: string, mode: GameTestRunModeValue, rotationSteps?: number): void {
        if (mode && mode.repeated) {
            gameTestRunRepeated(name, mode.stopOnFailure, mode.repeatCount, rotationSteps);
        } else {
            gameTestRun(name, rotationSteps);
        }
    }

    //% blockId=mcfunction_gametest_run_once group="GAMETEST" weight=99
    //% block="한 번 실행"
    export function gameTestRunOnceMode(): GameTestRunModeValue {
        return new GameTestRunModeValue(false);
    }

    //% blockId=mcfunction_gametest_run_repeat group="GAMETEST" weight=98
    //% block="반복 횟수 $repeatCount 실패 시 중단 $stopOnFailure"
    //% stopOnFailure.shadow="toggleOnOff" stopOnFailure.defl=true repeatCount.defl=2
    export function gameTestRunRepeatMode(repeatCount: number, stopOnFailure: boolean): GameTestRunModeValue {
        return new GameTestRunModeValue(true, stopOnFailure, repeatCount);
    }

    /**
     * 지정한 GameTest를 한 번 실행합니다.
     * @param rotationSteps 회전 단계, eg: 0
     */
    //% blockId=command_gametest_run group="GAMETEST" weight=109 blockHidden=true
    //% block="GAMETEST 실행 $name || 회전 단계 $rotationSteps"
    //% expandableArgumentMode="enabled" name.shadow="text" name.defl="lesson:test"
    export function gameTestRun(name: string, rotationSteps?: number): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest, action: MCFunctionAST.GameTestAction.Run,
            name: name, rotationSteps: rotationSteps
        };
        executeAudioCommand(command);
    }

    /**
     * 같은 테스트를 지정한 횟수만큼 실행합니다.
     * @param rotationSteps 회전 단계, eg: 0
     */
    //% blockId=command_gametest_run_repeated group="GAMETEST" weight=108 blockHidden=true
    //% block="GAMETEST 반복 실행 $name | 실패 시 중단 $stopOnFailure | 횟수 $repeatCount || 회전 단계 $rotationSteps"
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
     * 테스트 묶음을 실행합니다. 회전 단계를 지정하려면 태그를 먼저 입력합니다.
     * @param tag 시험 태그, eg: suite:default
     * @param rotationSteps 회전 단계, eg: 0
     */
    //% blockId=command_gametest_run_set group="GAMETEST" weight=107
    //% block="GAMETEST 묶음 실행 $mode || 태그 $tag | 회전 단계 $rotationSteps"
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

    /** 이 테스트 또는 주변에 배치된 테스트를 실행합니다. */
    //% blockId=command_gametest_run_placed group="GAMETEST" weight=106
    //% block="GAMETEST 배치된 테스트 실행 $target"
    export function gameTestRunPlaced(target: GameTestNearbyTarget): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest,
            action: target == GameTestNearbyTarget.Nearby
                ? MCFunctionAST.GameTestAction.RunThese : MCFunctionAST.GameTestAction.RunThis
        };
        executeAudioCommand(command);
    }

    /** 테스트 기준점으로부터의 상대 위치를 표시합니다. 플레이어가 실행해야 합니다. */
    //% blockId=command_gametest_pos group="GAMETEST" weight=105
    //% block="GAMETEST 테스트 기준점 위치 표시"
    export function gameTestPosition(): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest, action: MCFunctionAST.GameTestAction.Position
        };
        executeAudioCommand(command);
    }

    /** 진행 중인 테스트를 중단하거나 배치된 테스트를 정리합니다. */
    //% blockId=command_gametest_manage group="GAMETEST" weight=104
    //% block="GAMETEST 테스트 관리 $action"
    export function gameTestManage(action: GameTestManageAction): void {
        let command: MCFunctionAST.GameTestCommand = {
            kind: MCFunctionAST.CommandKind.GameTest,
            action: action == GameTestManageAction.ClearAll
                ? MCFunctionAST.GameTestAction.ClearAll : MCFunctionAST.GameTestAction.StopAll
        };
        executeAudioCommand(command);
    }

    export enum ScriptCaptureKind {
        //% block="진단 기록"
        Diagnostics,
        //% block="성능 측정"
        Profiler
    }

    /** 스크립트 진단 기록 또는 성능 측정을 시작하거나 종료합니다. */
    //% blockId=command_script_capture group="SCRIPT" weight=111
    //% block="SCRIPT $kind $action"
    export function scriptCapture(kind: ScriptCaptureKind, action: MCFunctionAST.ScriptCaptureAction): void {
        if (kind === ScriptCaptureKind.Profiler) {
            scriptProfiler(action);
        } else {
            scriptDiagnostics(kind === ScriptCaptureKind.Diagnostics ? action : <MCFunctionAST.ScriptCaptureAction>-1);
        }
    }

    /** 스크립트 진단 기록을 시작하거나 종료합니다. 관리자 권한으로 게임 채팅에서 실행합니다. */
    //% blockId=command_script_diagnostics group="SCRIPT" weight=110 blockHidden=true
    //% block="SCRIPT 진단 기록 $action"
    export function scriptDiagnostics(action: MCFunctionAST.ScriptCaptureAction): void {
        let command: MCFunctionAST.ScriptDiagnosticsCommand = {
            kind: MCFunctionAST.CommandKind.ScriptDiagnostics, action: action
        };
        executeAudioCommand(command);
    }

    /**
     * 디버거에 연결합니다. 포트를 지정하려면 호스트를 먼저 입력합니다. 관리자 권한으로 게임 채팅에서 실행합니다.
     * @param host 디버거 주소, eg: 127.0.0.1
     * @param port 포트, eg: 19144
     */
    //% blockId=command_script_debugger_connect group="SCRIPT" weight=109
    //% block="SCRIPT 디버거 연결 || 호스트 $host | 포트 $port"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% host.shadow="text" port.min=1 port.max=65535
    export function scriptDebuggerConnect(host?: string, port?: number): void {
        let command: MCFunctionAST.ScriptDebuggerCommand = {
            kind: MCFunctionAST.CommandKind.ScriptDebugger, action: MCFunctionAST.ScriptDebuggerAction.Connect,
            host: host, port: port
        };
        executeAudioCommand(command);
    }

    /** 지정한 포트에서 디버거 연결을 기다립니다. 대기 중에는 게임이 후속 명령을 받지 않을 수 있습니다. 관리자 권한으로 게임 채팅에서 실행합니다. */
    //% blockId=command_script_debugger_listen group="SCRIPT" weight=108
    //% block="SCRIPT 디버거 연결 대기 포트 $port"
    //% port.defl=19144 port.min=1 port.max=65535
    export function scriptDebuggerListen(port: number): void {
        let command: MCFunctionAST.ScriptDebuggerCommand = {
            kind: MCFunctionAST.CommandKind.ScriptDebugger, action: MCFunctionAST.ScriptDebuggerAction.Listen,
            port: port
        };
        executeAudioCommand(command);
    }

    /** 디버거를 닫습니다. 관리자 권한으로 게임 채팅에서 실행합니다. */
    //% blockId=command_script_debugger_close group="SCRIPT" weight=107
    //% block="SCRIPT 디버거 닫기"
    export function scriptDebuggerClose(): void {
        let command: MCFunctionAST.ScriptDebuggerCommand = {
            kind: MCFunctionAST.CommandKind.ScriptDebugger, action: MCFunctionAST.ScriptDebuggerAction.Close
        };
        executeAudioCommand(command);
    }

    /** 스크립트 성능 측정을 시작하거나 종료합니다. 관리자 권한으로 게임 채팅에서 실행합니다. */
    //% blockId=command_script_profiler group="SCRIPT" weight=106 blockHidden=true
    //% block="SCRIPT 성능 측정 $action"
    export function scriptProfiler(action: MCFunctionAST.ScriptCaptureAction): void {
        let command: MCFunctionAST.ScriptProfilerCommand = {
            kind: MCFunctionAST.CommandKind.ScriptProfiler, action: action
        };
        executeAudioCommand(command);
    }
}
