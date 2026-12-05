namespace Command {
    function executeTakePicture(mode: MCFunctionAST.TakePictureMode, player: MCFunctionFields.TargetValue,
        position?: MCFunctionPositionFields.PositionValue, camera?: MCFunctionFields.SelectorValue): void {
        let command: MCFunctionAST.TakePictureCommand = {
            kind: MCFunctionAST.CommandKind.TakePicture,
            mode: mode,
            player: player ? player.target : undefined,
            position: MCFunctionBlocks.areaPosition(position),
            camera: camera ? camera.selector : undefined
        };
        executeAudioCommand(command);
    }

    /** 지정한 플레이어를 촬영합니다. */
    //% blockId=command_takepicture_player blockNamespace=Education group="TAKEPICTURE" weight=110
    //% block="TAKEPICTURE 플레이어 $player"
    //% player.shadow="mcfunction_target_selector"
    export function takePicturePlayer(player: MCFunctionFields.TargetValue): void {
        executeTakePicture(MCFunctionAST.TakePictureMode.Player, player);
    }

    /** 지정한 위치에서 대상 플레이어를 촬영합니다. */
    //% blockId=command_takepicture_position blockNamespace=Education group="TAKEPICTURE" weight=109
    //% block="TAKEPICTURE 촬영 위치 $position 플레이어 $player"
    //% position.shadow="mcfunction_position_relative" player.shadow="mcfunction_target_selector"
    //% inlineInputMode=external
    export function takePictureAt(position: MCFunctionPositionFields.PositionValue,
        player: MCFunctionFields.TargetValue): void {
        executeTakePicture(MCFunctionAST.TakePictureMode.Position, player, position);
    }

    /** 지정한 카메라로 대상 플레이어를 촬영합니다. 카메라 엔티티를 선택하세요. */
    //% blockId=command_takepicture_camera blockNamespace=Education group="TAKEPICTURE" weight=108
    //% block="TAKEPICTURE 카메라 $camera 플레이어 $player"
    //% camera.shadow="mcfunction_takepicture_nearest_camera" player.shadow="mcfunction_target_selector"
    //% inlineInputMode=external
    export function takePictureWithCamera(camera: MCFunctionFields.SelectorValue,
        player: MCFunctionFields.TargetValue): void {
        executeTakePicture(MCFunctionAST.TakePictureMode.Camera, player, undefined, camera);
    }

    //% blockId=mcfunction_takepicture_nearest_camera blockNamespace=Education group="TAKEPICTURE" blockHidden=true
    //% block="가장 가까운 카메라"
    export function takePictureNearestCamera(): MCFunctionFields.SelectorValue {
        return MCFunctionFields.nearestEntity(MCFunctionFields.addEntityTypeCondition(
            MCFunctionFields.entity("minecraft:tripod_camera"), undefined, MCFunctionFields.noSelectorCondition()));
    }
}
