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

    /** Take a picture for a player. You can specify a camera or a camera position. */
    //% subcategory="Education Commands"
    //% blockId=command_takepicture_unified blockNamespace=Command group="TAKEPICTURE" weight=113
    //% block="TAKEPICTURE player $player || $source"
    //% player.shadow="mcfunction_target_selector" source.shadow="mcfunction_takepicture_source_position"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    export function takePicture(player: MCFunctionFields.TargetValue, source?: TakePictureSourceValue): void {
        if (source) {
            executeTakePicture(source.mode, player, source.position, source.camera);
        } else {
            takePicturePlayer(player);
        }
    }

    /** Specify the camera position. */
    //% subcategory="Education Commands"
    //% blockId=mcfunction_takepicture_source_position blockNamespace=Command group="TAKEPICTURE" weight=112
    //% block="camera position $position"
    //% position.shadow="mcfunction_position_relative"
    export function takePictureSourcePosition(position: MCFunctionPositionFields.PositionValue): TakePictureSourceValue {
        return new TakePictureSourceValue(MCFunctionAST.TakePictureMode.Position, position);
    }

    /** Choose the camera to use for the picture. */
    //% subcategory="Education Commands"
    //% blockId=mcfunction_takepicture_source_camera blockNamespace=Command group="TAKEPICTURE" weight=111
    //% block="camera to use $camera"
    //% camera.shadow="mcfunction_takepicture_nearest_camera"
    export function takePictureSourceCamera(camera: MCFunctionFields.SelectorValue): TakePictureSourceValue {
        return new TakePictureSourceValue(MCFunctionAST.TakePictureMode.Camera, undefined, camera);
    }

    /** Take a picture for the specified player. */
    //% blockId=command_takepicture_player blockNamespace=Education group="TAKEPICTURE" weight=110 blockHidden=true
    //% block="TAKEPICTURE player $player"
    //% player.shadow="mcfunction_target_selector"
    export function takePicturePlayer(player: MCFunctionFields.TargetValue): void {
        executeTakePicture(MCFunctionAST.TakePictureMode.Player, player);
    }

    /** Take a picture from the specified position for the target player. */
    //% blockId=command_takepicture_position blockNamespace=Education group="TAKEPICTURE" weight=109 blockHidden=true
    //% block="TAKEPICTURE from position $position for player $player"
    //% position.shadow="mcfunction_position_relative" player.shadow="mcfunction_target_selector"
    //% inlineInputMode=external
    export function takePictureAt(position: MCFunctionPositionFields.PositionValue,
        player: MCFunctionFields.TargetValue): void {
        executeTakePicture(MCFunctionAST.TakePictureMode.Position, player, position);
    }

    /** Take a picture for the target player using the specified camera. Select a camera entity. */
    //% blockId=command_takepicture_camera blockNamespace=Education group="TAKEPICTURE" weight=108 blockHidden=true
    //% block="TAKEPICTURE using camera $camera for player $player"
    //% camera.shadow="mcfunction_takepicture_nearest_camera" player.shadow="mcfunction_target_selector"
    //% inlineInputMode=external
    export function takePictureWithCamera(camera: MCFunctionFields.SelectorValue,
        player: MCFunctionFields.TargetValue): void {
        executeTakePicture(MCFunctionAST.TakePictureMode.Camera, player, undefined, camera);
    }

    //% blockId=mcfunction_takepicture_nearest_camera blockNamespace=Education group="TAKEPICTURE" blockHidden=true
    //% block="nearest camera"
    export function takePictureNearestCamera(): MCFunctionFields.SelectorValue {
        return MCFunctionFields.nearestEntity(MCFunctionFields.addEntityTypeCondition(
            MCFunctionFields.entity("minecraft:tripod_camera"), undefined, MCFunctionFields.noSelectorCondition()));
    }
}
