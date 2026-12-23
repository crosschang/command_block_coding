/**
 * MakeCode Range value blocks
 */

namespace MCFunctionFields {

    export class RangeValue {
        range: MCFunctionAST.NumberRange;

        constructor(range: MCFunctionAST.NumberRange) {
            this.range = range;
        }
    }

    /** Matches numbers greater than or equal to the minimum, with no upper limit. */
    //% group="Common Values"
    //% blockId=mcfunction_range_min
    //% block="range $min or more"
    //% min.defl=0
    export function rangeMin(
        min: number
    ): RangeValue {
        return new RangeValue(
            MCFunctionAST.createMinRange(min)
        );
    }

    /** Matches numbers less than or equal to the maximum, with no lower limit. */
    //% group="Common Values"
    //% blockId=mcfunction_range_max
    //% block="range $max or less"
    //% max.defl=10
    export function rangeMax(
        max: number
    ): RangeValue {
        return new RangeValue(
            MCFunctionAST.createMaxRange(max)
        );
    }

    /** Matches a value within the inclusive minimum and maximum. */
    //% group="Common Values"
    //% blockId=mcfunction_range_min_max
    //% block="range $min to $max"
    //% min.defl=0
    //% max.defl=10
    export function rangeMinMax(
        min: number,
        max: number
    ): RangeValue {
        return new RangeValue(
            MCFunctionAST.createMinMaxRange(min, max)
        );
    }
}