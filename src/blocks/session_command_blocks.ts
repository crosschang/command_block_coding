namespace Command {
    /**
     * Assigns a MakeCode tutorial to a player. In a command block use a target selector such as `@p`; in an NPC button use `@initiator` when supported.
     * @param autoOpen Open immediately when enabled. Otherwise the player can press C to open it.
     * @param url MakeCode tutorial URL
     * @param language display language for the MakeCode editor
     */
    //% subcategory="Education Commands"
    //% blockId=command_codebuilder_navigate blockNamespace=Command group="CODEBUILDER" weight=110
    //% block="CODEBUILDER assign tutorial to $target | open now $autoOpen | URL $url || lock tutorial $lock | starting editor $editor | editor language $language"
    //% target.shadow="mcfunction_target_selector" autoOpen.shadow="toggleOnOff" autoOpen.defl=true
    //% url.shadow="text" url.defl="" inlineInputMode=external expandableArgumentMode="toggle"
    export function codeBuilderNavigate(target: MCFunctionFields.TargetValue, autoOpen: boolean, url: string,
        lock?: MCFunctionAST.CodeBuilderLock, editor?: MCFunctionAST.CodeBuilderEditor,
        language?: MCFunctionAST.CodeBuilderLanguage): void {
        Command.executeAudioCommand(MCFunctionBlocks.createCodeBuilderNavigateCommand(
            target, autoOpen, url, lock, editor, language));
    }

    /** Reset the specified player's Code Builder session. */
    //% subcategory="Education Commands"
    //% blockId=command_codebuilder_reset blockNamespace=Command group="CODEBUILDER" weight=109
    //% block="CODEBUILDER reset for $target"
    //% target.shadow="mcfunction_target_selector"
    export function codeBuilderReset(target: MCFunctionFields.TargetValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createCodeBuilderResetCommand(target));
    }

    /** Connect to a server. Run this command in game chat with administrator permissions. */
    //% subcategory="Server and Administration Commands"
    //% blockId=command_wsserver group="WSSERVER" weight=110
    //% block="CONNECT / WSSERVER server $serverUri"
    //% serverUri.shadow="text" serverUri.defl=""
    export function wsServer(serverUri: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createWsServerCommand(serverUri));
    }

    export enum ResourceUriManageAction {
        //% block="query (unsupported)"
        Show = MCFunctionAST.ResourceUriAction.Show,
        //% block="clear all links"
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

    /** Runs the selected resource-link display or clear operation. */
    //% subcategory="Education Commands"
    //% blockId=command_resourceuri_manage blockNamespace=Command group="RESOURCEURI" weight=112
    //% block="RESOURCEURI $action"
    export function resourceUriManage(action: ResourceUriManageAction): void {
        let manage = action === ResourceUriManageAction.Show || action === ResourceUriManageAction.Clear
            ? <MCFunctionAST.ResourceUriAction><number>action : <MCFunctionAST.ResourceUriAction>-1;
        executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(manage));
    }

    /** Set the default or named resource link to the specified URI. */
    //% subcategory="Education Commands"
    //% blockId=command_resourceuri_configure blockNamespace=Command group="RESOURCEURI" weight=111
    //% block="RESOURCEURI set link for $target URI $uri"
    //% target.shadow="mcfunction_resourceuri_target_default"
    //% uri.shadow="text" uri.defl=""
    export function resourceUriConfigure(target: ResourceUriTargetValue, uri?: string): void {
        executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(
            target ? target.action : <MCFunctionAST.ResourceUriAction>-1, target ? target.name : undefined, uri));
    }

    /** Clears the specified default or named resource link. */
    //% subcategory="Education Commands"
    //% blockId=command_resourceuri_clear_target blockNamespace=Command group="RESOURCEURI" weight=108
    //% block="RESOURCEURI clear link $target"
    //% target.shadow="mcfunction_resourceuri_target_default"
    export function resourceUriClearTarget(target: ResourceUriTargetValue): void {
        executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(
            target ? target.action : <MCFunctionAST.ResourceUriAction>-1, target ? target.name : undefined,
            undefined, true));
    }

    /** Selects the default resource link for a resource URI operation. */
    //% subcategory="Education Commands"
    //% blockId=mcfunction_resourceuri_target_default blockNamespace=Command group="RESOURCEURI" weight=106
    //% block="default resource"
    export function resourceUriTargetDefault(): ResourceUriTargetValue {
        return new ResourceUriTargetValue(MCFunctionAST.ResourceUriAction.Default);
    }

    /** Selects a resource link by its assigned name. */
    //% subcategory="Education Commands"
    //% blockId=mcfunction_resourceuri_target_named blockNamespace=Command group="RESOURCEURI" weight=105
    //% block="name $name"
    //% name.shadow="text" name.defl="Lesson"
    export function resourceUriTargetNamed(name: string): ResourceUriTargetValue {
        return new ResourceUriTargetValue(MCFunctionAST.ResourceUriAction.Named, name);
    }

    //% blockId=command_resourceuri blockNamespace=Education group="RESOURCEURI" weight=110 blockHidden=true
    //% block="RESOURCEURI query (unsupported)"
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

    /** Toggles precipitation in the world. */
    //% subcategory="World and Environment Commands"
    //% blockId=command_toggledownfall group="WEATHER" weight=90
    //% block="TOGGLEDOWNFALL"
    export function toggleDownfall(): void {
        Command.executeAudioCommand(MCFunctionBlocks.createToggleDownfallCommand());
    }

    /** Queries or changes the specified mob event setting, according to the supplied option. */
    //% subcategory="Entity and Combat Commands"
    //% blockId=command_mobevent group="MOBEVENT" weight=110
    //% block="MOBEVENT $event || value $value"
    //% expandableArgumentMode="enabled"
    export function mobEvent(event: MCFunctionAST.MobEvent, value?: MCFunctionAST.OptionalCommandFlag): void {
        Command.executeAudioCommand(MCFunctionBlocks.createMobEventCommand(event, value));
    }

    /** Runs DAYLOCK, optionally providing the daylight-cycle lock value. */
    //% subcategory="World and Environment Commands"
    //% blockId=command_daylock group="TIME" weight=90
    //% block="DAYLOCK || lock $lock"
    //% expandableArgumentMode="enabled"
    export function dayLock(lock?: MCFunctionAST.OptionalCommandFlag): void {
        Command.executeAudioCommand(MCFunctionBlocks.createDayLockCommand(lock));
    }

    /** Sends a message with a namespaced event ID to a Script API receiver. A compatible active pack is required for handling. */
    //% subcategory="Functions and Automation Commands"
    //% blockId=command_scriptevent group="SCRIPTEVENT" weight=110
    //% block="SCRIPTEVENT ID $messageId message $message"
    //% messageId.shadow="text" messageId.defl="lesson:start"
    //% message.shadow="text" message.defl="ready"
    //% inlineInputMode=external
    export function scriptEvent(messageId: string, message: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createScriptEventCommand(messageId, message));
    }

    /** Broadcasts an action-style chat message attributed to the executor. */
    //% subcategory="Messages and Dialogue Commands"
    //% blockId=command_me group="ME" weight=110
    //% block="ME $message"
    //% message.shadow="text" message.defl="is ready"
    export function me(message: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createMeCommand(message));
    }

    /** Generates a command to remove a player from the session. Preview execution is disabled; export only. */
    //% subcategory="Server and Administration Commands"
    //% blockId=command_kick group="KICK" weight=110
    //% block="KICK player $target reason $reason (export only)"
    //% target.shadow="mcfunction_target_named_player"
    //% reason.shadow="text" reason.defl="Session ended"
    //% inlineInputMode=external
    export function kick(target: MCFunctionFields.TargetValue, reason: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createKickCommand(target, reason));
    }

    export enum OperatorAction {
        //% block="grant"
        Grant,
        //% block="remove"
        Revoke
    }

    /** Generates a command granting or revoking operator permissions for the selected player. Export only; Preview execution is disabled. */
    //% subcategory="Server and Administration Commands"
    //% blockId=command_operator_unified group="OP / DEOP" weight=111
    //% block="OP / DEOP player $target operator permission $action (export only)"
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
    //% block="OP player $target (export only)"
    //% target.shadow="mcfunction_target_named_player"
    export function op(target: MCFunctionFields.TargetValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createOperatorCommand(target, true));
    }

    //% blockId=command_deop group="OP / DEOP" weight=109 blockHidden=true
    //% block="DEOP player $target (export only)"
    //% target.shadow="mcfunction_target_named_player"
    export function deop(target: MCFunctionFields.TargetValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createOperatorCommand(target, false));
    }

    /** Generates an Education command setting a player's permission level. Export only; Preview execution is disabled. */
    //% subcategory="Server and Administration Commands"
    //% blockId=command_permission_set group="PERMISSION" weight=110
    //% block="PERMISSION SET player $target (export only) || permission $permission"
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

    /** List connected players. Preview uses the bridge behavior pack to fetch the list. */
    //% subcategory="Scoreboard Tags and Queries"
    //% blockId=command_list_players group="LIST" weight=110
    //% block="LIST connected players"
    export function listPlayers(): void {
        executeAudioCommand(MCFunctionBlocks.createListPlayersCommand());
    }

    /** Requests the server or client pack list. Preview may show a limited count or execution result, not a verified pack list or count. Use game chat for the actual list and the verbose command for names, UUIDs and versions. */
    //% subcategory="Server and Administration Commands"
    //% blockId=command_packstack group="PACKSTACK" weight=110
    //% block="PACKSTACK list $stackType packs || $details"
    //% expandableArgumentMode="enabled"
    export function packStack(stackType: MCFunctionAST.PackStackType, details?: MCFunctionAST.PackStackDetails): void {
        executeAudioCommand(MCFunctionBlocks.createPackStackCommand(stackType, details));
    }

    export enum ReloadChoice {
        //% block="default"
        Default,
        //% block="all"
        All
    }

    /** This block is for display only. No option runs or exports the command. */
    //% subcategory="Server and Administration Commands"
    //% blockId=command_reload_disabled group="RELOAD" weight=110
    //% block="RELOAD $scope (execution disabled)"
    //% scope.defl=Command.ReloadChoice.Default
    export function reload(scope: ReloadChoice): void {
        // Keep the selected option in the editor without adding a command to any execution or export path.
    }
}
