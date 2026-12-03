namespace Command {
    //% blockId=command_wsserver group="WSSERVER" weight=110
    //% block="CONNECT / WSSERVER server $serverUri"
    //% serverUri.shadow="text" serverUri.defl=""
    export function wsServer(serverUri: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createWsServerCommand(serverUri));
    }

    //% blockId=command_resourceuri group="RESOURCEURI" weight=110
    //% block="RESOURCEURI"
    export function resourceUri(): void {
        Command.executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(MCFunctionAST.ResourceUriAction.Show));
    }

    //% blockId=command_resourceuri_clear group="RESOURCEURI" weight=109
    //% block="RESOURCEURI CLEAR"
    export function resourceUriClear(): void {
        Command.executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(MCFunctionAST.ResourceUriAction.Clear));
    }

    //% blockId=command_resourceuri_default group="RESOURCEURI" weight=108
    //% block="RESOURCEURI DEFAULT || URI $uri"
    //% expandableArgumentMode="enabled" uri.shadow="text" uri.defl=""
    export function resourceUriDefault(uri?: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createResourceUriCommand(MCFunctionAST.ResourceUriAction.Default,
            undefined, uri));
    }

    //% blockId=command_resourceuri_named group="RESOURCEURI" weight=107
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
    //% block="KICK player $target reason $reason"
    //% target.shadow="mcfunction_target_named_player"
    //% reason.shadow="text" reason.defl="Session ended"
    //% inlineInputMode=external
    export function kick(target: MCFunctionFields.TargetValue, reason: string): void {
        Command.executeAudioCommand(MCFunctionBlocks.createKickCommand(target, reason));
    }

    //% blockId=command_op group="OP / DEOP" weight=110
    //% block="OP player $target"
    //% target.shadow="mcfunction_target_named_player"
    export function op(target: MCFunctionFields.TargetValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createOperatorCommand(target, true));
    }

    //% blockId=command_deop group="OP / DEOP" weight=109
    //% block="DEOP player $target"
    //% target.shadow="mcfunction_target_named_player"
    export function deop(target: MCFunctionFields.TargetValue): void {
        Command.executeAudioCommand(MCFunctionBlocks.createOperatorCommand(target, false));
    }
}
