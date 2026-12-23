/** MakeCode value blocks for the shared Rotation AST. */
namespace MCFunctionRotationFields {
    export class RotationValue {
        rotation: MCFunctionAST.Rotation;

        constructor(rotation: MCFunctionAST.Rotation) {
            this.rotation = rotation;
        }
    }

    /** Sets horizontal yaw and vertical pitch to absolute angles. */
    //% blockId=mcfunction_rotation_absolute
    //% blockNamespace=MCFunctionFields group="Rotation"
    //% block="absolute rotation yaw $yaw pitch $pitch"
    //% yaw.defl=0
    //% pitch.defl=0
    export function absolute(
        yaw: number,
        pitch: number
    ): RotationValue {
        return new RotationValue(
            MCFunctionAST.createAbsoluteRotation(yaw, pitch)
        );
    }

    /** Adds yaw and pitch offsets to the current rotation. */
    //% blockId=mcfunction_rotation_relative
    //% blockNamespace=MCFunctionFields group="Rotation"
    //% block="relative rotation yaw ~$yaw pitch ~$pitch"
    //% yaw.defl=0
    //% pitch.defl=0
    export function relative(
        yaw: number,
        pitch: number
    ): RotationValue {
        return new RotationValue(
            MCFunctionAST.createRelativeRotation(yaw, pitch)
        );
    }
}
