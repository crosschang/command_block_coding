namespace Command {
    export class TakePictureSourceValue {
        mode: MCFunctionAST.TakePictureMode;
        position?: MCFunctionPositionFields.PositionValue;
        camera?: MCFunctionFields.SelectorValue;

        constructor(mode: MCFunctionAST.TakePictureMode, position?: MCFunctionPositionFields.PositionValue,
            camera?: MCFunctionFields.SelectorValue) {
            this.mode = mode;
            this.position = position;
            this.camera = camera;
        }
    }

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

    /** 플레이어를 촬영합니다. 필요하면 촬영 위치나 카메라를 지정하세요. */
    //% blockId=command_takepicture_unified blockNamespace=Education group="TAKEPICTURE" weight=113
    //% block="TAKEPICTURE 플레이어 $player || $source"
    //% player.shadow="mcfunction_target_selector" source.shadow="mcfunction_takepicture_source_position"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    export function takePicture(player: MCFunctionFields.TargetValue, source?: TakePictureSourceValue): void {
        if (source) {
            executeTakePicture(source.mode, player, source.position, source.camera);
        } else {
            takePicturePlayer(player);
        }
    }

    /** 촬영 위치를 지정합니다. */
    //% blockId=mcfunction_takepicture_source_position blockNamespace=Education group="TAKEPICTURE" weight=112
    //% block="촬영 위치 $position"
    //% position.shadow="mcfunction_position_relative"
    export function takePictureSourcePosition(position: MCFunctionPositionFields.PositionValue): TakePictureSourceValue {
        return new TakePictureSourceValue(MCFunctionAST.TakePictureMode.Position, position);
    }

    /** 촬영에 사용할 카메라를 선택합니다. */
    //% blockId=mcfunction_takepicture_source_camera blockNamespace=Education group="TAKEPICTURE" weight=111
    //% block="촬영 카메라 $camera"
    //% camera.shadow="mcfunction_takepicture_nearest_camera"
    export function takePictureSourceCamera(camera: MCFunctionFields.SelectorValue): TakePictureSourceValue {
        return new TakePictureSourceValue(MCFunctionAST.TakePictureMode.Camera, undefined, camera);
    }

    /** 지정한 플레이어를 촬영합니다. */
    //% blockId=command_takepicture_player blockNamespace=Education group="TAKEPICTURE" weight=110 blockHidden=true
    //% block="TAKEPICTURE 플레이어 $player"
    //% player.shadow="mcfunction_target_selector"
    export function takePicturePlayer(player: MCFunctionFields.TargetValue): void {
        executeTakePicture(MCFunctionAST.TakePictureMode.Player, player);
    }

    /** 지정한 위치에서 대상 플레이어를 촬영합니다. */
    //% blockId=command_takepicture_position blockNamespace=Education group="TAKEPICTURE" weight=109 blockHidden=true
    //% block="TAKEPICTURE 촬영 위치 $position 플레이어 $player"
    //% position.shadow="mcfunction_position_relative" player.shadow="mcfunction_target_selector"
    //% inlineInputMode=external
    export function takePictureAt(position: MCFunctionPositionFields.PositionValue,
        player: MCFunctionFields.TargetValue): void {
        executeTakePicture(MCFunctionAST.TakePictureMode.Position, player, position);
    }

    /** 지정한 카메라로 대상 플레이어를 촬영합니다. 카메라 엔티티를 선택하세요. */
    //% blockId=command_takepicture_camera blockNamespace=Education group="TAKEPICTURE" weight=108 blockHidden=true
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
