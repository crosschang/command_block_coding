/** MakeCode value blocks for the shared Position AST. */
namespace MCFunctionPositionFields {
    export class PositionValue {
        position: MCFunctionAST.Position;

        constructor(position: MCFunctionAST.Position) {
            this.position = position;
        }
    }

    /** Uses fixed world coordinates X, Y and Z. */
    //% blockId=mcfunction_position_absolute
    //% blockNamespace=MCFunctionFields group="Coordinates"
    //% block="absolute position x $x y $y z $z"
    //% x.defl=0
    //% y.defl=64
    //% z.defl=0
    export function absolute(
        x: number,
        y: number,
        z: number
    ): PositionValue {
        return new PositionValue(
            MCFunctionAST.createAbsolutePosition(x, y, z)
        );
    }

    /** Uses offsets from the current execution position; zero preserves that axis. */
    //% blockId=mcfunction_position_relative
    //% blockNamespace=MCFunctionFields group="Coordinates"
    //% block="relative position x ~$x y ~$y z ~$z"
    //% x.defl=0
    //% y.defl=0
    //% z.defl=0
    export function relative(
        x: number,
        y: number,
        z: number
    ): PositionValue {
        return new PositionValue(
            MCFunctionAST.createRelativePosition(x, y, z)
        );
    }

    /** Uses offsets based on the current facing: left, up and forward. */
    //% blockId=mcfunction_position_local
    //% blockNamespace=MCFunctionFields group="Coordinates"
    //% block="local position x ^$x y ^$y z ^$z"
    //% x.defl=0
    //% y.defl=0
    //% z.defl=1
    export function local(
        x: number,
        y: number,
        z: number
    ): PositionValue {
        return new PositionValue(
            MCFunctionAST.createLocalPosition(x, y, z)
        );
    }
}
