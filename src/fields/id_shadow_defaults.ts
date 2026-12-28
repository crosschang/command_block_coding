/** Hidden default-specific shadows for shared ID reporters.
 * Keep nested text/BlockValue inputs and standalone defaults intact: PXT parent .defl
 * writes a field on a custom shadow, not its nested text input. Only the normal
 * custom reporters are shown in the toolbox; these delegate to the same adapters.
 * Do not assign a nonempty default to an optional spawn event.
 */
namespace MCFunctionItemLibrary {
    /** Same direct ID input with the original command-specific default. */
    //% group="Direct Input"
    //% blockId=mcfunction_item_input_white_wool blockHidden=true
    //% block="item ID $itemId"
    //% itemId.shadow="text" itemId.defl="minecraft:white_wool"
    export function whiteWoolInput(itemId: string | MCFunctionFields.BlockValue): string {
        return custom(itemId);
    }

    /** Same direct ID input with the original command-specific default. */
    //% group="Direct Input"
    //% blockId=mcfunction_item_input_orange_wool blockHidden=true
    //% block="item ID $itemId"
    //% itemId.shadow="text" itemId.defl="minecraft:orange_wool"
    export function orangeWoolInput(itemId: string | MCFunctionFields.BlockValue): string {
        return custom(itemId);
    }

}

namespace MCFunctionEntityLibrary {
    /** Same direct ID input with the original command-specific default. */
    //% group="Direct Input"
    //% blockId=mcfunction_entity_input_cow blockHidden=true
    //% block="entity custom id $entityId"
    //% entityId.shadow="text" entityId.defl="minecraft:cow"
    export function cowInput(entityId: string): MCFunctionFields.EntityValue {
        return custom(entityId);
    }

}

namespace MCFunctionGameruleLibrary {
    /** Same direct ID input with the original command-specific default. */
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% subcategory="Game Rule IDs"
    //% group="Direct Input"
    //% blockId=mcfunction_gamerule_input_randomtickspeed blockHidden=true
    //% block="gamerule direct value $ruleId"
    //% ruleId.shadow="text" ruleId.defl="randomtickspeed"
    export function randomTickSpeedInput(ruleId: string): GameRuleRef {
        return custom(ruleId);
    }

    /** Same direct ID input with the original command-specific default. */
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% subcategory="Game Rule IDs"
    //% group="Direct Input"
    //% blockId=mcfunction_gamerule_input_playerwaypoints blockHidden=true
    //% block="gamerule direct value $ruleId"
    //% ruleId.shadow="text" ruleId.defl="playerwaypoints"
    export function playerWaypointsInput(ruleId: string): GameRuleRef {
        return custom(ruleId);
    }

}

namespace MCFunctionFogLibrary {
    /** Same direct ID input with the original command-specific default. */
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% subcategory="Fog IDs"
    //% group="Direct Input"
    //% blockId=mcfunction_fog_input_default blockHidden=true
    //% block="fog custom ID $id"
    //% id.shadow="text" id.defl="minecraft:fog_default"
    export function defaultFogInput(id: string): FogValue {
        return custom(id);
    }

}

namespace MCFunctionCameraPresetLibrary {
    /** Same direct ID input with the original command-specific default. */
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% subcategory="Camera Presets"
    //% group="Direct Input"
    //% blockId=mcfunction_camera_input_first_person blockHidden=true
    //% block="camera custom preset $presetId"
    //% presetId.shadow="text" presetId.defl="minecraft:first_person"
    export function firstPersonInput(presetId: string): Command.CameraPresetValue {
        return custom(presetId);
    }

}

namespace MCFunctionSpawnEventLibrary {
    /** Same direct ID input with the original command-specific default. */
    //% group="Direct Input"
    //% blockId=mcfunction_spawn_event_input_optional blockHidden=true
    //% block="spawn event custom $eventId"
    //% eventId.shadow="text" eventId.defl=""
    export function optionalInput(eventId: string): string {
        return custom(eventId);
    }

}
