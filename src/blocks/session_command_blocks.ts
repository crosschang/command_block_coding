namespace Command {
    /**
     * 플레이어에게 MakeCode 튜토리얼을 지정합니다. 커맨드 블록에서 직접 실행할 때는
     * 대상에 @p 등을, NPC 버튼에서는 @initiator를 사용합니다.
     * @param autoOpen 켜면 즉시 열고, 끄면 플레이어가 C 키를 눌러 열 수 있습니다.
     * @param url MakeCode 튜토리얼 URL
     * @param language MakeCode 편집기의 표시 언어
     */
    //% blockId=command_codebuilder_navigate blockNamespace=Education group="CODEBUILDER" weight=110
    //% block="CODEBUILDER 튜토리얼 지정 대상 $target | 즉시 열기 $autoOpen | URL $url || 튜토리얼 잠금 $lock | 시작 편집기 $editor | 편집기 표시 언어 $language"
    //% target.shadow="mcfunction_target_selector" autoOpen.shadow="toggleOnOff" autoOpen.defl=true
    //% url.shadow="text" url.defl="" inlineInputMode=external expandableArgumentMode="toggle"
    export function codeBuilderNavigate(target: MCFunctionFields.TargetValue, autoOpen: boolean, url: string,
        lock?: MCFunctionAST.CodeBuilderLock, editor?: MCFunctionAST.CodeBuilderEditor,
        language?: MCFunctionAST.CodeBuilderLanguage): void {
        Command.executeAudioCommand(MCFunctionBlocks.createCodeBuilderNavigateCommand(
            target, autoOpen, url, lock, editor, language));
    }

    /** 지정한 플레이어의 Code Builder 세션을 초기화합니다. */
    //% blockId=command_codebuilder_reset blockNamespace=Education group="CODEBUILDER" weight=109
    //% block="CODEBUILDER 초기화 대상 $target"
    //% target.shadow="mcfunction_target_selector"
    export function codeBuilderReset(target: MCFunctionFields.TargetValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createCodeBuilderResetCommand(target));
    }

    /** Connect to a server. Run this command in game chat with administrator permissions. */
    //% blockId=command_wsserver group="WSSERVER" weight=110
    //% block="CONNECT / WSSERVER server $serverUri"
    //% serverUri.shadow="text" serverUri.defl=""
    export function wsServer(serverUri: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createWsServerCommand(serverUri));
    }

    export enum ResourceUriManageAction {
        //% block="조회 (미지원)"
        Show = MCFunctionAST.ResourceUriAction.Show,
        //% block="모든 링크 초기화"
        Clear = MCFunctionAST.ResourceUriAction.Clear
    }

    export class ResourceUriTargetValue {
        action: MCFunctionAST.ResourceUriAction;
        name?: string;
        constructor(action: MCFunctionAST.ResourceUriAction, name?: string) {
            this.action = action;
            this.name = name;
        }
    }

    //% blockId=command_resourceuri_manage blockNamespace=Education group="RESOURCEURI" weight=112
    //% block="RESOURCEURI $action"
    export function resourceUriManage(action: ResourceUriManageAction): void {
        let manage = action === ResourceUriManageAction.Show || action === ResourceUriManageAction.Clear
            ? <MCFunctionAST.ResourceUriAction><number>action : <MCFunctionAST.ResourceUriAction>-1;
        executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(manage));
    }

    /** 기본 또는 이름별 리소스 링크를 지정한 URI로 설정합니다. */
    //% blockId=command_resourceuri_configure blockNamespace=Education group="RESOURCEURI" weight=111
    //% block="RESOURCEURI 설정 대상 $target URI $uri"
    //% target.shadow="mcfunction_resourceuri_target_default"
    //% uri.shadow="text" uri.defl=""
    export function resourceUriConfigure(target: ResourceUriTargetValue, uri?: string): void {
        executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(
            target ? target.action : <MCFunctionAST.ResourceUriAction>-1, target ? target.name : undefined, uri));
    }

    //% blockId=command_resourceuri_clear_target blockNamespace=Education group="RESOURCEURI" weight=108
    //% block="RESOURCEURI 링크 비우기 $target"
    //% target.shadow="mcfunction_resourceuri_target_default"
    export function resourceUriClearTarget(target: ResourceUriTargetValue): void {
        executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(
            target ? target.action : <MCFunctionAST.ResourceUriAction>-1, target ? target.name : undefined,
            undefined, true));
    }

    //% blockId=mcfunction_resourceuri_target_default blockNamespace=Education group="RESOURCEURI" weight=106
    //% block="기본 리소스"
    export function resourceUriTargetDefault(): ResourceUriTargetValue {
        return new ResourceUriTargetValue(MCFunctionAST.ResourceUriAction.Default);
    }

    //% blockId=mcfunction_resourceuri_target_named blockNamespace=Education group="RESOURCEURI" weight=105
    //% block="이름 $name"
    //% name.shadow="text" name.defl="Lesson"
    export function resourceUriTargetNamed(name: string): ResourceUriTargetValue {
        return new ResourceUriTargetValue(MCFunctionAST.ResourceUriAction.Named, name);
    }

    //% blockId=command_resourceuri blockNamespace=Education group="RESOURCEURI" weight=110 blockHidden=true
    //% block="RESOURCEURI 조회 (미지원)"
    export function resourceUri(): void {
        Command.executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(MCFunctionAST.ResourceUriAction.Show));
    }

    //% blockId=command_resourceuri_clear blockNamespace=Education group="RESOURCEURI" weight=109 blockHidden=true
    //% block="RESOURCEURI CLEAR"
    export function resourceUriClear(): void {
        Command.executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(MCFunctionAST.ResourceUriAction.Clear));
    }

    //% blockId=command_resourceuri_default blockNamespace=Education group="RESOURCEURI" weight=108 blockHidden=true
    //% block="RESOURCEURI DEFAULT || URI $uri"
    //% expandableArgumentMode="enabled" uri.shadow="text" uri.defl=""
    export function resourceUriDefault(uri?: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(MCFunctionAST.ResourceUriAction.Default,
            undefined, uri));
    }

    //% blockId=command_resourceuri_named blockNamespace=Education group="RESOURCEURI" weight=107 blockHidden=true
    //% block="RESOURCEURI NAMED $name || URI $uri"
    //% expandableArgumentMode="enabled" uri.shadow="text" uri.defl=""
    //% name.shadow="text" name.defl="Lesson"
    export function resourceUriNamed(name: string, uri?: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(MCFunctionAST.ResourceUriAction.Named,
            name, uri));
    }

    //% blockId=command_toggledownfall group="WEATHER" weight=90
    //% block="TOGGLEDOWNFALL"
    export function toggleDownfall(): void {
        Command.executeAudioCommand(MCFunctionBlocks.createToggleDownfallCommand());
    }

    //% blockId=command_mobevent group="MOBEVENT" weight=110
    //% block="MOBEVENT $event || value $value"
    //% expandableArgumentMode="enabled"
    export function mobEvent(event: MCFunctionAST.MobEvent, value?: MCFunctionAST.OptionalCommandFlag): void {
        Command.executeAudioCommand(MCFunctionBlocks.createMobEventCommand(event, value));
    }

    //% blockId=command_daylock group="TIME" weight=90
    //% block="DAYLOCK || lock $lock"
    //% expandableArgumentMode="enabled"
    export function dayLock(lock?: MCFunctionAST.OptionalCommandFlag): void {
        Command.executeAudioCommand(MCFunctionBlocks.createDayLockCommand(lock));
    }

    //% blockId=command_scriptevent group="SCRIPTEVENT" weight=110
    //% block="SCRIPTEVENT ID $messageId message $message"
    //% messageId.shadow="text" messageId.defl="lesson:start"
    //% message.shadow="text" message.defl="ready"
    //% inlineInputMode=external
    export function scriptEvent(messageId: string, message: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createScriptEventCommand(messageId, message));
    }

    //% blockId=command_me group="ME" weight=110
    //% block="ME $message"
    //% message.shadow="text" message.defl="is ready"
    export function me(message: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createMeCommand(message));
    }

    //% blockId=command_kick group="KICK" weight=110
    //% block="KICK player $target reason $reason (내보내기 전용)"
    //% target.shadow="mcfunction_target_named_player"
    //% reason.shadow="text" reason.defl="Session ended"
    //% inlineInputMode=external
    export function kick(target: MCFunctionFields.TargetValue, reason: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createKickCommand(target, reason));
    }

    export enum OperatorAction {
        //% block="부여"
        Grant,
        //% block="해제"
        Revoke
    }

    /** 지정한 플레이어에게 운영자 권한을 부여하거나 해제합니다. */
    //% blockId=command_operator_unified group="OP / DEOP" weight=111
    //% block="OP / DEOP 플레이어 $target 운영자 권한 $action (내보내기 전용)"
    //% target.shadow="mcfunction_target_named_player" action.defl=Command.OperatorAction.Grant
    export function setOperator(target: MCFunctionFields.TargetValue, action: OperatorAction): void {
        let grant: boolean = undefined;
        if (action === OperatorAction.Grant) {
            grant = true;
        } else if (action === OperatorAction.Revoke) {
            grant = false;
        }
        executeAudioCommand(MCFunctionBlocks.createOperatorCommand(target, grant));
    }

    //% blockId=command_op group="OP / DEOP" weight=110 blockHidden=true
    //% block="OP player $target (내보내기 전용)"
    //% target.shadow="mcfunction_target_named_player"
    export function op(target: MCFunctionFields.TargetValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createOperatorCommand(target, true));
    }

    //% blockId=command_deop group="OP / DEOP" weight=109 blockHidden=true
    //% block="DEOP player $target (내보내기 전용)"
    //% target.shadow="mcfunction_target_named_player"
    export function deop(target: MCFunctionFields.TargetValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createOperatorCommand(target, false));
    }

    /** 플레이어의 권한을 설정합니다. 권한 값은 Education의 명령 문법을 따릅니다. */
    //% blockId=command_permission_set group="PERMISSION" weight=110
    //% block="PERMISSION SET 플레이어 $target (내보내기 전용) || 권한 $permission"
    //% target.shadow="mcfunction_target_named_player"
    //% expandableArgumentMode="enabled"
    export function permissionSet(target: MCFunctionFields.TargetValue, permission?: MCFunctionAST.PermissionLevel): void {
        let command: MCFunctionAST.PermissionSetCommand = {
            kind: MCFunctionAST.CommandKind.PermissionSet,
            target: target ? target.target : undefined,
            permission: permission
        };
        executeAudioCommand(command);
    }

    /** 접속자 목록을 표시합니다. 미리보기에서 조회 브릿지 행동 팩을 사용합니다. */
    //% blockId=command_list_players group="LIST" weight=110
    //% block="LIST connected players"
    export function listPlayers(): void {
        executeAudioCommand({ kind: MCFunctionAST.CommandKind.ListPlayers });
    }

    /** 미리보기에서 팩 개수를 표시합니다. 이름·UUID·버전은 게임 채팅에서 상세 명령으로 확인하세요. */
    //% blockId=command_packstack group="PACKSTACK" weight=110
    //% block="PACKSTACK list $stackType packs || $details"
    //% expandableArgumentMode="enabled"
    export function packStack(stackType: MCFunctionAST.PackStackType, details?: MCFunctionAST.PackStackDetails): void {
        let command: MCFunctionAST.PackStackCommand = {
            kind: MCFunctionAST.CommandKind.PackStack, stackType: stackType, details: details
        };
        executeAudioCommand(command);
    }

    export enum ReloadChoice {
        //% block="기본"
        Default,
        //% block="전체 (all)"
        All
    }

    /** 표시 전용입니다. 어떤 옵션을 선택해도 실행하거나 명령어로 내보내지 않습니다. */
    //% blockId=command_reload_disabled group="RELOAD" weight=110
    //% block="RELOAD $scope (실행 비활성)"
    //% scope.defl=Command.ReloadChoice.Default
    export function reload(scope: ReloadChoice): void {
        // Keep the selected option in the editor without adding a command to any execution or export path.
    }
}
