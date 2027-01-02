/** C3 EXECUTE RUN command reporters.
 * Run reporters shown in the ExecuteOne toolbox category return the canonical AST wrapper
 * accepted by Command.execute(...). Legacy Command.executeRunX() still works.
 * Do not serialize .mcfunction strings here.
 */
namespace MCFunctionExecuteRun {
    /** Creates an Education ABILITY mayfly setting command value, without executing it. Chat EXECUTE RUN verified true and false for the executing player; actual flight, other abilities and the bridge path are not verified. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_ability_mayfly group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run ABILITY player $target mayfly $value"
    //% target.shadow="mcfunction_target_selector"
    export function abilityMayfly(target: MCFunctionFields.TargetValue,
        value: MCFunctionFields.BooleanLiteral): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createAbilityCommand(
            target ? target.target : undefined, MCFunctionAST.AbilityAction.Set, "mayfly",
            MCFunctionFields.booleanLiteralValue(value)));
    }

    export enum RunAbility {
        //% block="mute"
        Mute,
        //% block="worldbuilder"
        WorldBuilder
    }

    /** Set mute to control chat or worldbuilder to control building privileges for the selected player. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_ability_set group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run ABILITY player $target ability $ability value $value"
    //% target.shadow="mcfunction_target_selector"
    export function abilitySet(target: MCFunctionFields.TargetValue, ability: RunAbility,
        value: MCFunctionFields.BooleanLiteral): Command.ExecuteRunValue {
        let names = ["mute", "worldbuilder"];
        let valid = value === MCFunctionFields.BooleanLiteral.True || value === MCFunctionFields.BooleanLiteral.False;
        return new Command.ExecuteRunValue(MCFunctionBlocks.createAbilityCommand(
            target ? target.target : undefined, MCFunctionAST.AbilityAction.Set, names[<number>ability],
            valid ? MCFunctionFields.booleanLiteralValue(value) : undefined));
    }

    /** Creates a command value to toggle the executing player's World Builder privilege, without executing it. Education only. The chat RUN test confirmed the privilege toggle; DENY placement and the bridge path need separate verification. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_worldbuilder group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run WORLDBUILDER toggle for executor"
    export function worldBuilder(): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createWorldBuilderCommand());
    }

    /** Creates a command value to set the Education world's immutable setting, without executing it. Chat RUN verified both setting values; actual placement and breaking restrictions and the bridge path remain unverified. Changes the entire world. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_immutableworld group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run IMMUTABLEWORLD value $value"
    export function immutableWorld(value: MCFunctionFields.BooleanLiteral): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createImmutableWorldCommand(
            MCFunctionFields.booleanLiteralValue(value)));
    }

    /** Creates an Education entity removal command value, without executing it. Chat RUN removed one tagged test entity and left the control entity intact. Choose only intended entities; other target variants and the bridge path are unverified. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_remove_entity group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run REMOVE target $target"
    //% target.shadow="mcfunction_selector_self"
    export function removeEntity(target: MCFunctionFields.SelectorValue): Command.ExecuteRunValue {
        let command: MCFunctionAST.RemoveCommand = {
            kind: MCFunctionAST.CommandKind.Remove, target: target ? target.selector : undefined
        };
        return new Command.ExecuteRunValue(command);
    }

    /** Creates an Agent interaction command value, without executing it. Education only; the NPC execute-as-initiator test verified forward interaction. The executor must own an Agent. Other directions and the MakeCode bridge path need separate verification. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_interact group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run AGENT interact $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Forward
    export function agentInteract(direction: MCFunctionAST.AgentDirection): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.Interact, { direction: direction });
    }

    // Only expose the actions with verified RUN effects. INTERACT keeps its own block ID.
    export enum AgentRunAction {
        //% block="move"
        Move,
        //% block="attack"
        Attack,
        //% block="destroy block"
        Destroy,
        //% block="till"
        Till
    }

    function agentValue(action: MCFunctionAST.AgentAction, args: MCFunctionAST.AgentArguments = {}): Command.ExecuteRunValue {
        let command: MCFunctionAST.AgentCommand = {
            kind: MCFunctionAST.CommandKind.Agent, action: action, args: args
        };
        return new Command.ExecuteRunValue(command);
    }

    /** Move the executor's Agent or have it attack, destroy a block or till soil in the selected direction. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_movement group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT action $action direction $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Forward
    export function agentMoveOrAct(action: AgentRunAction, direction: MCFunctionAST.AgentDirection): Command.ExecuteRunValue {
        let actions = [
            MCFunctionAST.AgentAction.Move, MCFunctionAST.AgentAction.Attack,
            MCFunctionAST.AgentAction.Destroy, MCFunctionAST.AgentAction.Till
        ];
        return agentValue(actions[<number>action], { direction: direction });
    }

    /** Turn the executor's Agent left or right in place. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_turn group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT turn $turn"
    export function agentTurn(turn: MCFunctionAST.AgentTurn): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.Turn, { turn: turn });
    }

    /** Teleport the executor's Agent to the selected position. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_tp group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT teleport to $position"
    //% position.shadow="mcfunction_position_relative"
    export function agentTeleport(position: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.Teleport, { position: position ? position.position : undefined });
    }

    /** Place an item from the selected Agent slot in the chosen direction. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_place group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT place from slot $slot direction $direction"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentPlace(slot: number, direction: MCFunctionAST.AgentDirection): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.Place, { slot: slot, direction: direction });
    }

    /** Collect dropped items. Expand the item input to collect only the specified type. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_collect group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT collect items || item $itemId"
    //% expandableArgumentMode="enabled" itemId.shadow="mcfunction_item_input_white_wool"
    export function agentCollect(itemId?: string): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.Collect, { itemId: itemId == undefined ? "all" : itemId });
    }

    /** Move the specified number of items from one Agent slot to another. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_transfer group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT transfer from slot $slot count $count to slot $destinationSlot"
    //% slot.min=1 slot.max=27 slot.defl=1 destinationSlot.min=1 destinationSlot.max=27 destinationSlot.defl=2
    //% count.min=1 count.defl=1 inlineInputMode=external
    export function agentTransfer(slot: number, count: number, destinationSlot: number): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.Transfer, { slot: slot, destinationSlot: destinationSlot, count: count });
    }

    /** Replace the contents of an Agent slot with the specified item, count and data value. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_setitem group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT set item in slot $slot | item $itemId | count $count data value $data"
    //% slot.min=1 slot.max=27 slot.defl=1 count.min=1 count.defl=1 data.min=0 data.defl=0
    //% itemId.shadow="mcfunction_item_input_orange_wool" inlineInputMode=external
    export function agentSetItem(slot: number, itemId: string, count: number, data: number): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.SetItem,
            { slot: slot, itemId: itemId, count: count, data: data });
    }

    /** Drop the specified number of items from an Agent slot in the selected direction. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_drop group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT drop from slot $slot count $count direction $direction"
    //% slot.min=1 slot.max=27 slot.defl=1 count.min=1 count.defl=1
    export function agentDrop(slot: number, count: number, direction: MCFunctionAST.AgentDirection): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.Drop, { slot: slot, count: count, direction: direction });
    }

    /** Empty all 27 Agent slots by dropping their contents in the selected direction. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_dropall group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT drop all items $direction"
    //% direction.defl=MCFunctionAST.AgentDirection.Down
    export function agentDropAll(direction: MCFunctionAST.AgentDirection): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.DropAll, { direction: direction });
    }

    /** Create an Agent for an executor who does not have one yet. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_create group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run AGENT create"
    export function agentCreate(): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.Create);
    }

    /** Show the executor's Agent position and rotation in EXECUTE Preview chat with runtime 0.0.29. This command does not return a variable. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_getposition group="RUN - Education Commands" weight=108
    //% blockNamespace=Command
    //% block="run AGENT get position"
    export function agentGetPosition(): Command.ExecuteRunValue {
        return agentValue(MCFunctionAST.AgentAction.GetPosition);
    }

    export enum AgentRunSlotQuery {
        //% block="get item count"
        GetItemCount,
        //% block="get item details"
        GetItemDetail
    }

    /** Show the count or item details for slot 1–27 in EXECUTE Preview chat with runtime 0.0.29. An empty slot is distinct from a skipped command. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_agent_slot_query group="RUN - Education Commands" weight=108
    //% blockNamespace=Command
    //% block="run AGENT $action slot $slot"
    //% slot.min=1 slot.max=27 slot.defl=1
    export function agentQuerySlot(action: AgentRunSlotQuery, slot: number): Command.ExecuteRunValue {
        let actions = [MCFunctionAST.AgentAction.GetItemCount, MCFunctionAST.AgentAction.GetItemDetail];
        return agentValue(actions[<number>action], { slot: slot });
    }

    /** Creates a Code Builder tutorial assignment command value, without executing it. Education only. EXECUTE RUN worked in a command block; NPC and function execution have reported failures. Verify the runtime and version. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_codebuilder_navigate group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run CODEBUILDER assign tutorial to $target | open now $autoOpen | URL $url"
    //% target.shadow="mcfunction_target_selector" autoOpen.shadow="toggleOnOff" autoOpen.defl=true
    //% url.shadow="text" url.defl="" inlineInputMode=external
    export function codeBuilderNavigate(target: MCFunctionFields.TargetValue, autoOpen: boolean,
        url: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createCodeBuilderNavigateCommand(target, autoOpen, url));
    }

    /** Creates a Code Builder reset command value, without executing it. Education only. Reset may erase the player's current work; save it first. EXECUTE RUN was confirmed in a command block, but execution depends on the runtime and version. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_codebuilder_reset group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run CODEBUILDER reset for $target"
    //% target.shadow="mcfunction_target_selector"
    export function codeBuilderReset(target: MCFunctionFields.TargetValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createCodeBuilderResetCommand(target));
    }

    /** Creates an Education photo command value, without executing it. Chat EXECUTE RUN verified player, absolute position and tripod camera modes. A selected tripod was consumed after capture. Check the player's portfolio; the preview may be delayed. Other execution paths are unverified. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_takepicture group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run TAKEPICTURE player $player || $source"
    //% player.shadow="mcfunction_target_selector" source.shadow="mcfunction_takepicture_source_position"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    export function takePicture(player: MCFunctionFields.TargetValue,
        source?: Command.TakePictureSourceValue): Command.ExecuteRunValue {
        let command: MCFunctionAST.TakePictureCommand = {
            kind: MCFunctionAST.CommandKind.TakePicture,
            mode: source ? source.mode : MCFunctionAST.TakePictureMode.Player,
            player: player ? player.target : undefined,
            position: source ? MCFunctionBlocks.areaPosition(source.position) : undefined,
            camera: source && source.camera ? source.camera.selector : undefined
        };
        return new Command.ExecuteRunValue(command);
    }

    function resourceUriTargetAction(target: Command.ResourceUriTargetValue): MCFunctionAST.ResourceUriAction {
        return target && (target.action === MCFunctionAST.ResourceUriAction.Default ||
            target.action === MCFunctionAST.ResourceUriAction.Named)
            ? target.action : <MCFunctionAST.ResourceUriAction>-1;
    }

    /** Creates an Education resource link command value, without executing it. Default and named links, including URL changes, passed chat EXECUTE RUN. A named link can replace the default button. Enter a URI; this is not a lookup. Other execution paths are unverified. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_resourceuri_configure group="RUN - Education Commands" weight=110
    //% blockNamespace=Command
    //% block="run RESOURCEURI set link for $target URI $uri"
    //% target.shadow="mcfunction_resourceuri_target_default" uri.shadow="text" uri.defl=""
    //% inlineInputMode=external
    export function resourceUriConfigure(target: Command.ResourceUriTargetValue, uri: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createResourceUriCommand(
            resourceUriTargetAction(target), target ? target.name : undefined, uri));
    }

    /** Creates an Education resource link removal command value, without executing it. Omitting the URI clears the default link or disables the named button, as verified in chat EXECUTE RUN. The named button can remain inactive. This is not a lookup; other execution paths are unverified. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_resourceuri_clear_target group="RUN - Education Commands" weight=109
    //% blockNamespace=Command
    //% block="run RESOURCEURI clear link $target"
    //% target.shadow="mcfunction_resourceuri_target_default"
    export function resourceUriClearTarget(target: Command.ResourceUriTargetValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createResourceUriCommand(
            resourceUriTargetAction(target), target ? target.name : undefined, undefined, true));
    }

    /** Creates an Education RESOURCEURI clear command value, without executing it. Chat EXECUTE RUN removed the active default or named link, removed the menu button and restored the default name. Changes the world resource link, so preserve any existing settings first. Multiple simultaneous links and other execution paths are unverified. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_resourceuri_clear group="RUN - Education Commands" weight=108
    //% blockNamespace=Command
    //% block="run RESOURCEURI clear all links"
    export function resourceUriClear(): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createResourceUriCommand(MCFunctionAST.ResourceUriAction.Clear));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Toggles precipitation in the world. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_toggledownfall group="RUN - World and Environment" weight=90
    //% blockNamespace=Command
    //% block="run TOGGLEDOWNFALL"
    export function toggleDownfall(): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createToggleDownfallCommand());
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Queries or changes the specified mob event setting, according to the supplied option. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_mobevent group="RUN - Entities and Combat" weight=110
    //% blockNamespace=Command
    //% block="run MOBEVENT $event || value $value"
    //% expandableArgumentMode="enabled"
    export function mobEvent(event: MCFunctionAST.MobEvent,
        value?: MCFunctionAST.OptionalCommandFlag): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createMobEventCommand(event, value));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Runs DAYLOCK, optionally providing the daylight-cycle lock value. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_daylock group="RUN - World and Environment" weight=90
    //% blockNamespace=Command
    //% block="run DAYLOCK || lock $lock"
    //% expandableArgumentMode="enabled"
    export function dayLock(lock?: MCFunctionAST.OptionalCommandFlag): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createDayLockCommand(lock));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sends a message with a namespaced event ID to a Script API receiver. A compatible active pack is required for handling. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_scriptevent group="RUN - Functions and Automation" weight=110
    //% blockNamespace=Command
    //% block="run SCRIPTEVENT ID $messageId message $message"
    //% messageId.shadow="text" messageId.defl="lesson:start"
    //% message.shadow="text" message.defl="ready"
    //% inlineInputMode=external
    export function scriptEvent(messageId: string, message: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createScriptEventCommand(messageId, message));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Broadcasts an action-style chat message attributed to the executor. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_me group="RUN - Messages and Dialogue" weight=110
    //% blockNamespace=Command
    //% block="run ME $message"
    //% message.shadow="text" message.defl="is ready"
    export function me(message: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createMeCommand(message));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Gives or removes the selected recipe for the target players. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_recipe group="RUN - Inventory and Items" weight=110
    //% blockNamespace=Command
    //% block="run RECIPE $action player $target recipe $recipe"
    //% target.shadow="mcfunction_target_selector"
    //% recipe.shadow="text" recipe.defl="minecraft:wooden_pickaxe"
    //% inlineInputMode=external
    export function recipe(action: MCFunctionAST.RecipeAction, target: MCFunctionFields.TargetValue,
        recipe: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createRecipeCommand(action, target, recipe));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Places a registered world-generation feature at the specified or current position. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_place_feature group="RUN - Building and Exploration" weight=110
    //% blockNamespace=Command
    //% block="run PLACE FEATURE $feature || position $position"
    //% feature.shadow="text" feature.defl="minecraft:undecorated_jungle_tree_feature"
    //% expandableArgumentMode="enabled" position.shadow="mcfunction_place_position_none"
    export function placeFeature(feature: string, position?: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createPlaceCommand(MCFunctionAST.PlaceKind.Feature,
            feature, { position: MCFunctionBlocks.areaPosition(position) }));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Places a registered feature rule at the specified or current position. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_place_featurerule group="RUN - Building and Exploration" weight=109
    //% blockNamespace=Command
    //% block="run PLACE FEATURERULE $rule || position $position"
    //% rule.shadow="text" rule.defl="minecraft:warped_fungus_feature"
    //% expandableArgumentMode="enabled" position.shadow="mcfunction_place_position_none"
    export function placeFeatureRule(rule: string, position?: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createPlaceCommand(MCFunctionAST.PlaceKind.FeatureRule,
            rule, { position: MCFunctionBlocks.areaPosition(position) }));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Places a jigsaw generation from a pool and target, bounded by maximum depth. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_place_jigsaw group="RUN - Building and Exploration" weight=108
    //% blockNamespace=Command
    //% block="run PLACE JIGSAW pool $pool target $jigsawTarget max depth $maxDepth || options $options"
    //% pool.shadow="text" jigsawTarget.shadow="text" maxDepth.defl=1
    //% inlineInputMode=external expandableArgumentMode="enabled"
    //% options.shadow="mcfunction_place_options_none"
    export function placeJigsaw(pool: string, jigsawTarget: string, maxDepth: number, options?: Command.PlaceOptionsValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createPlaceCommand(MCFunctionAST.PlaceKind.Jigsaw,
            pool, options ? options.options : undefined, jigsawTarget, maxDepth));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Places a registered world-generation structure by ID with optional placement settings. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_place_structure group="RUN - Building and Exploration" weight=107
    //% blockNamespace=Command
    //% block="run PLACE STRUCTURE $structure || options $options"
    //% structure.shadow="text" structure.defl="minecraft:trial_chambers"
    //% expandableArgumentMode="enabled" options.shadow="mcfunction_place_options_none"
    export function placeStructure(structure: string, options?: Command.PlaceOptionsValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createPlaceCommand(MCFunctionAST.PlaceKind.Structure,
            structure, options ? options.options : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Generates loot from the selected source and sends it to the selected destination. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_loot group="RUN - Inventory and Items" weight=110
    //% blockNamespace=Command
    //% block="run LOOT destination $destination source $source"
    //% destination.shadow="mcfunction_loot_give" source.shadow="mcfunction_loot_table"
    //% inlineInputMode=external
    export function loot(destination: Command.LootDestinationValue, source: Command.LootSourceValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createLootCommand(destination, source));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Spreads selected targets around the center, respecting minimum distance and maximum range. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_spreadplayers group="RUN - Player and Movement" weight=110
    //% blockNamespace=Command
    //% block="run SPREADPLAYERS center x $x z $z minimum distance $minimumDistance max range $maxRange target $target || max height $maxHeight"
    //% x.shadow="mcfunction_spread_coordinate_absolute" z.shadow="mcfunction_spread_coordinate_absolute"
    //% minimumDistance.defl=5 maxRange.defl=20 target.shadow="mcfunction_target_selector"
    //% inlineInputMode=external expandableArgumentMode="enabled"
    //% maxHeight.shadow="mcfunction_spread_height_none"
    export function spreadPlayers(x: Command.SpreadCoordinateValue, z: Command.SpreadCoordinateValue,
        minimumDistance: number, maxRange: number, target: MCFunctionFields.TargetValue,
        maxHeight?: Command.SpreadCoordinateValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createSpreadPlayersCommand(x, z, minimumDistance, maxRange, target, maxHeight));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Searches for the specified biome from the execution position. Result availability depends on the runtime. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_locate_biome group="RUN - Building and Exploration" weight=110
    //% blockNamespace=Command
    //% block="run LOCATE BIOME $biome"
    //% biome.shadow="text" biome.defl="minecraft:plains"
    export function locateBiome(biome: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createLocateCommand(MCFunctionAST.LocateKind.Biome, biome));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Searches for the specified structure with optional search settings. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_locate_structure group="RUN - Building and Exploration" weight=109
    //% blockNamespace=Command
    //% block="run LOCATE STRUCTURE $structure || $options"
    //% structure.shadow="text" structure.defl="minecraft:village"
    //% expandableArgumentMode="enabled" options.shadow="mcfunction_locate_chunks_none"
    export function locateStructure(structure: string, options?: Command.LocateNewChunksValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createLocateCommand(MCFunctionAST.LocateKind.Structure, structure, options));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Saves the selected block region under a structure name with optional storage settings. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=100
    //% blockId=mcfunction_execute_run_group_structure_save
    //% blockNamespace=Command
    //% block="run STRUCTURE SAVE $name from $from to $to || options $options"
    //% expandableArgumentMode="enabled"
    //% name.shadow="text" name.defl="my_build"
    //% from.shadow="mcfunction_position_relative" to.shadow="mcfunction_position_relative"
    //% inlineInputMode=external
    //% options.shadow="mcfunction_structure_save_options_none"
    export function structureSave(name: string, from: MCFunctionPositionFields.PositionValue,
        to: MCFunctionPositionFields.PositionValue, options?: MCFunctionAST.StructureSaveOptions): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createStructureSaveCommand(name, from, to, options));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Places a saved structure at the specified position with optional rotation and other loading settings. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=99
    //% blockId=mcfunction_execute_run_group_structure_load
    //% blockNamespace=Command
    //% block="run STRUCTURE LOAD $name at $to || options $options"
    //% expandableArgumentMode="enabled"
    //% name.shadow="text" name.defl="my_build"
    //% to.shadow="mcfunction_position_relative"
    //% options.shadow="mcfunction_structure_load_options_none"
    export function structureLoad(name: string, to: MCFunctionPositionFields.PositionValue, options?: MCFunctionAST.StructureLoadOptions): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createStructureLoadCommand(name, to, options));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Removes a saved structure by name; it does not remove its already placed blocks. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=98
    //% blockId=mcfunction_execute_run_group_structure_delete
    //% blockNamespace=Command
    //% block="run STRUCTURE DELETE $name"
    //% name.shadow="text" name.defl="my_build"
    export function structureDelete(name: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createStructureDeleteCommand(name));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Adds or removes experience according to the chosen unit and amount; levels and points use different rules. */
    //% subcategory="EXECUTE"
    //% group="RUN - Inventory and Items" weight=100
    //% blockId=mcfunction_execute_run_group_xp
    //% blockNamespace=Command
    //% block="run XP $amount $unit || target $target"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% amount.defl=10 target.shadow="mcfunction_target_selector"
    export function xp(amount: number, unit: MCFunctionAST.XpUnit,
        target?: MCFunctionFields.TargetValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createXpCommand(amount, unit, target));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Broadcasts a chat message from the current execution context. */
    //% subcategory="EXECUTE"
    //% group="RUN - Messages and Dialogue" weight=110
    //% blockId=mcfunction_execute_run_group_say
    //% blockNamespace=Command
    //% block="run SAY $message"
    //% message.shadow="text" message.defl="C3 condition matched"
    export function say(message: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createSayCommand(message));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Runs the selected scoreboard objective or player-score operation. */
    //% subcategory="EXECUTE"
    //% group="RUN - Scoreboard Tags and Queries" weight=100
    //% blockId=mcfunction_execute_run_group_scoreboard
    //% blockNamespace=Command
    //% block="run SCOREBOARD $action"
    export function scoreboard(action: Command.ScoreboardActionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(action ? MCFunctionBlocks.createScoreboardCommand(action.command) : undefined);
    }
    /** Creates a command value to list connected players. Connect it to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Scoreboard Tags and Queries" weight=98
    //% blockId=mcfunction_execute_run_group_list_players
    //% blockNamespace=Command
    //% block="run LIST connected players"
    export function listPlayers(): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createListPlayersCommand());
    }

    /** Creates a command value for the connected TESTFOR, TESTFORBLOCK or TESTFORBLOCKS check. Connect it to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Scoreboard Tags and Queries" weight=97
    //% blockId=mcfunction_execute_run_group_testfor_unified
    //% blockNamespace=Command
    //% block="run TESTFOR check $check"
    //% check.shadow="mcfunction_testfor_entity_check"
    export function testFor(check: Command.TestForCheckValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTestForCommand(check));
    }

    /** Creates a command value to schedule a function from the active behavior pack after the selected time. Connect it to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Functions and Automation" weight=105
    //% blockId=mcfunction_execute_run_group_schedule_delay_add
    //% blockNamespace=Command
    //% block="run SCHEDULE run $functionId after $time $unit || $mode"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% functionId.shadow="text" functionId.defl="lesson/init" time.defl=20
    //% mode.shadow="mcfunction_schedule_delay_mode_none"
    export function scheduleDelayAdd(functionId: string, time: number,
        unit: MCFunctionAST.ScheduleTimeUnit, mode?: Command.ScheduleDelayModeValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createScheduleCommand(MCFunctionAST.ScheduleAction.DelayAdd,
            functionId, time, unit, mode ? mode.mode : undefined));
    }

    /** Creates a command value to cancel only the specified function scheduled for a named ticking area. Both names are required; connect to RUN or a dialogue command input. */
    //% subcategory="EXECUTE"
    //% group="RUN - Functions and Automation" weight=104
    //% blockId=mcfunction_execute_run_group_schedule_area_clear_named
    //% blockNamespace=Command
    //% block="run SCHEDULE cancel runs for ticking area $name function $functionId"
    //% name.shadow="text" name.defl="lesson" functionId.shadow="text" functionId.defl=""
    export function scheduleAreaClearNamed(name: string, functionId: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createScheduleAreaClearNamedCommand(name, functionId, true));
    }

    /** Creates a command value to schedule a function when the connected rectangular, circular or named ticking area loads. Connect it to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Functions and Automation" weight=103
    //% blockId=mcfunction_execute_run_group_schedule_area_add
    //% blockNamespace=Command
    //% block="run SCHEDULE run $functionId when area $area loads"
    //% area.shadow="mcfunction_schedule_named_area" functionId.shadow="text" functionId.defl="lesson/init"
    export function scheduleAreaAdd(area: Command.AreaValue, functionId: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createScheduleCommand(MCFunctionAST.ScheduleAction.AreaAdd,
            functionId, undefined, undefined, undefined, area ? area.area : undefined));
    }

    /** Creates a command value to cancel delayed, area-loaded or all scheduled runs of the specified function. Enter the function ID. Connect it to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Functions and Automation" weight=102
    //% blockId=mcfunction_execute_run_group_schedule_cancel
    //% blockNamespace=Command
    //% block="run SCHEDULE cancel $scope for function $functionId"
    //% functionId.shadow="text" functionId.defl="lesson/init"
    export function scheduleCancel(scope: Command.ScheduleCancelScope, functionId: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createScheduleCancelCommand(scope, functionId));
    }

    /** Creates a command value to add a rectangular or circular ticking area with an optional name and preload setting. Connect to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=97
    //% blockId=mcfunction_execute_run_group_ticking_area_add_region
    //% blockNamespace=Command
    //% block="run TICKINGAREA add $area || name $name | $preload"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% area.shadow="mcfunction_schedule_box" name.shadow="text" name.defl="lesson"
    //% preload.shadow="mcfunction_area_preload_none"
    export function tickingAreaAddRegion(area: Command.AreaValue, name?: string, preload?: Command.AreaPreloadValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.Add,
            area ? area.area : undefined, name, undefined, preload ? preload.enabled : undefined));
    }

    /** Creates a command value to remove the referenced ticking area. Connect to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=96
    //% blockId=mcfunction_execute_run_group_ticking_area_remove
    //% blockNamespace=Command
    //% block="run TICKINGAREA remove $reference"
    //% reference.shadow="mcfunction_area_reference_name"
    export function tickingAreaRemove(reference: Command.TickingAreaReferenceValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.Remove,
            undefined, undefined, reference ? reference.reference : undefined));
    }

    /** Creates a command value to query or change a ticking area's preload setting. Omit the setting to query. Session history in Preview is not a live world reading. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=95
    //% blockId=mcfunction_execute_run_group_ticking_area_preload
    //% blockNamespace=Command
    //% block="run TICKINGAREA preload $reference || $preload"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% reference.shadow="mcfunction_area_reference_name"
    //% preload.shadow="mcfunction_area_preload_none"
    export function tickingAreaPreload(reference: Command.TickingAreaReferenceValue, preload?: Command.AreaPreloadValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.Preload,
            undefined, undefined, reference ? reference.reference : undefined, preload ? preload.enabled : undefined));
    }

    /** Creates a command value to list ticking areas in the current dimension or all dimensions. Preview may show acknowledged session history, not a live world list. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=94
    //% blockId=mcfunction_execute_run_group_ticking_area_list
    //% blockNamespace=Command
    //% block="run TICKINGAREA list || all dimensions $allDimensions"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    export function tickingAreaList(allDimensions?: boolean): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.List,
            undefined, undefined, undefined, undefined, allDimensions));
    }

    /** Creates a command value to remove all ticking areas in the executing dimension. Other dimensions are not targeted by this command. Check the scope before running; the value does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=93
    //% blockId=mcfunction_execute_run_group_ticking_area_remove_all
    //% blockNamespace=Command
    //% block="run TICKINGAREA remove all"
    export function tickingAreaRemoveAll(): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTickingAreaCommand(MCFunctionAST.TickingAreaAction.RemoveAll));
    }

    /** Creates a PACKSTACK command value for server or client packs with optional detail level. In EXECUTE Preview the reported success count is not a pack count. Use game chat for actual packs, names, UUIDs and versions. Connect to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Server and Administration" weight=110
    //% blockId=mcfunction_execute_run_group_packstack
    //% blockNamespace=Command
    //% block="run PACKSTACK list $stackType packs || $details"
    //% expandableArgumentMode="enabled"
    export function packStack(stackType: MCFunctionAST.PackStackType, details?: MCFunctionAST.PackStackDetails): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createPackStackCommand(stackType, details));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Uses an explicitly entered Minecraft command line. Enter supported syntax without the leading slash. */
    //% subcategory="EXECUTE"
    //% group="RUN - Raw Command" weight=90
    //% blockId=mcfunction_execute_run_group_raw
    //% blockNamespace=Command
    //% block="run RAW COMMAND $line"
    //% line.shadow="text" line.defl="say Hello"
    export function raw(line: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionAST.createRawCommand(line));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Calls the function identified by the given name. The function must be available to the chosen runtime. */
    //% subcategory="EXECUTE"
    //% group="RUN - Functions and Automation" weight=106
    //% blockId=mcfunction_execute_run_group_mcfunction
    //% blockNamespace=Command
    //% block="run FUNCTION $functionId"
    //% functionId.shadow="text" functionId.defl="test/example"
    export function mcfunction(functionId: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionAST.createMcFunctionCommand(functionId));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Kills the selected entities, or the executing entity when the target is omitted. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=106
    //% blockId=mcfunction_execute_run_group_kill
    //% blockNamespace=Command
    //% block="run KILL || target $target"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_self"
    export function kill(target?: MCFunctionFields.SelectorValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionAST.createKillCommand(target ? target.selector : undefined));
    }
    //% group="SETBLOCK" weight=110
    //% blockHidden=true
    //% blockId=mcfunction_execute_run_group_setblock
    //% block="run SETBLOCK position $position block $block states $states"
    //% position.shadow="mcfunction_position_absolute"
    //% block.shadow="mcfunction_block_custom_id"
    //% states.shadow="mcfunction_block_states_none"
    //% inlineInputMode=external
    export function setblock(position: MCFunctionPositionFields.PositionValue,
        block: MCFunctionFields.BlockValue,
        states: MCFunctionBlockStateFields.BlockStatesValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionAST.createSetBlockCommand(
            position ? position.position : undefined, block ? block.blockId : "",
            MCFunctionFields.blockStatesFor(block, states ? states.states : undefined)));
    }
    //% group="SUMMON" weight=110
    //% blockHidden=true
    //% blockId=mcfunction_execute_run_group_summon
    //% block="run SUMMON entity $entity at $position"
    //% entity.shadow="mcfunction_entity_custom_id"
    //% position.shadow="mcfunction_position_absolute"
    //% inlineInputMode=external
    export function summon(entity: MCFunctionFields.EntityValue,
        position: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionAST.createSummonSimpleCommand(
            entity ? entity.entityId : "", undefined, position ? position.position : undefined));
    }
    //% group="TAG" weight=107
    //% blockHidden=true
    //% blockId=mcfunction_execute_run_group_tag
    //% block="run TAG target $target add $tag"
    //% target.shadow="mcfunction_selector_self"
    //% tag.shadow="text" tag.defl="c3_test"
    //% inlineInputMode=external
    export function tag(target: MCFunctionFields.SelectorValue,
        tag: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionAST.createTagCommand(target ? target.selector : undefined,
            MCFunctionAST.TagActionKind.Add, tag));
    }
    //% group="TELEPORT" weight=110
    //% blockHidden=true
    //% blockId=mcfunction_execute_run_group_teleport
    //% block="run TP target $target destination $position"
    //% target.shadow="mcfunction_target_selector"
    //% position.shadow="mcfunction_position_absolute"
    //% inlineInputMode=external
    export function teleport(target: MCFunctionFields.TargetValue,
        position: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionAST.createTeleportReferenceCommand(
            target ? target.target : undefined,
            MCFunctionAST.createTeleportPositionDestination(position ? position.position : undefined)));
    }
    //% group="GIVE" weight=107
    //% blockHidden=true
    //% blockId=mcfunction_execute_run_group_give
    //% block="run GIVE $target item $item count $amount"
    //% target.shadow="mcfunction_selector_self"
    //% item.shadow="mcfunction_item_custom_id"
    //% amount.defl=1
    //% inlineInputMode=external
    export function give(target: MCFunctionFields.SelectorValue,
        item: string, amount: number): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createGiveCommand(
            target ? target.selector : undefined, item, amount));
    }
    //% group="FILL" weight=107
    //% blockHidden=true
    //% blockId=mcfunction_execute_run_group_fill
    //% block="run FILL from $from to $to block $block states $states"
    //% from.shadow="mcfunction_position_absolute"
    //% to.shadow="mcfunction_position_absolute"
    //% block.shadow="mcfunction_block_custom_id"
    //% states.shadow="mcfunction_block_states_none"
    //% inlineInputMode=external
    export function fill(from: MCFunctionPositionFields.PositionValue,
        to: MCFunctionPositionFields.PositionValue, block: MCFunctionFields.BlockValue,
        states: MCFunctionBlockStateFields.BlockStatesValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionAST.createFillCommand(
            from ? from.position : undefined, to ? to.position : undefined,
            block ? block.blockId : "", MCFunctionFields.blockStatesFor(block, states ? states.states : undefined)));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Runs the selected game-rule query or setting operation. */
    //% subcategory="EXECUTE"
    //% group="RUN - World and Environment" weight=103
    //% blockId=mcfunction_execute_run_group_gamerule
    //% blockNamespace=Command
    //% block="run GAMERULE $action"
    export function gamerule(action: Command.GameRuleOperationValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(action ? action.command : undefined);
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Runs the selected mount, dismount or summon operation for target entities. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=103
    //% blockId=mcfunction_execute_run_group_ride
    //% blockNamespace=Command
    //% block="run RIDE target $target action $action"
    //% target.shadow="mcfunction_target_selector"
    //% action.shadow="mcfunction_ride_action_stop"
    //% inlineInputMode=external
    export function ride(target: MCFunctionFields.TargetValue,
        action: Command.RideActionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createRideCommand(
            action ? action.action : undefined, target ? target.target : undefined,
            action ? action.mount : undefined, action ? action.entityType : undefined,
            action ? action.teleportRule : undefined, action ? action.fillType : undefined,
            action ? action.rideRule : undefined, action ? action.spawnEvent : undefined,
            action ? action.nameTag : undefined));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Runs the selected dialogue operation for the NPC. Authored scenes may use the dialogue preview bridge. */
    //% subcategory="EXECUTE"
    //% group="RUN - Messages and Dialogue" weight=100
    //% blockId=mcfunction_execute_run_group_dialogue
    //% blockNamespace=Command
    //% block="run DIALOGUE NPC $npc action $action"
    //% npc.shadow="mcfunction_target_selector"
    //% action.shadow="mcfunction_dialogue_action_open"
    //% inlineInputMode=external
    export function dialogue(npc: MCFunctionFields.TargetValue,
        action: Command.DialogueActionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createDialogueCommand(
            action ? action.action : undefined, npc ? npc.target : undefined,
            action ? action.player : undefined, action ? action.sceneName : undefined));
    }

    // C3 RUN extension. All entries return the same canonical AST as Command.
    // They are reporters: no side effects occur while composing an EXECUTE.

    //% group="EXECUTE" weight=109
    //% blockId=mcfunction_execute_run_group_nested_execute
    //% blockHidden=true
    //% block="run EXECUTE clauses $clauses RUN $run"
    //% clauses.shadow="mcfunction_execute_end"
    //% run.shadow="mcfunction_execute_run_group_say"
    //% inlineInputMode=external
    export function nestedExecute(clauses: Command.ExecuteClauseValue,
        run: Command.ExecuteRunValue): Command.ExecuteRunValue {
        let slow = clauses;
        let fast = clauses;
        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
            if (slow == fast) {
                return new Command.ExecuteRunValue(MCFunctionBlocks.createExecuteCommand([], undefined));
            }
        }
        let list: MCFunctionAST.ExecuteClause[] = [];
        let cur = clauses;
        while (cur && cur.clause) {
            list.push(cur.clause);
            cur = cur.next;
        }
        return new Command.ExecuteRunValue(MCFunctionBlocks.createExecuteCommand(
            list, run ? run.command : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Plays a registered animation on the selected entities with optional playback settings. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=110
    //% blockId=mcfunction_execute_run_group_playanimation
    //% blockNamespace=Command
    //% block="run PLAYANIMATION entity $target animation $animation || options $options"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% target.shadow="mcfunction_target_selector"
    //% animation.shadow="mcfunction_animation_custom_id"
    //% options.shadow="mcfunction_playanimation_options"
    export function playAnimation(target: MCFunctionFields.TargetValue,
        animation: MCFunctionAnimationLibrary.AnimationValue,
        options?: Command.PlayAnimationOptionsValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createPlayAnimationCommand(
            target ? target.target : undefined, animation ? animation.id : undefined,
            options ? options.nextState : undefined,
            options ? options.blendOutTime : undefined,
            options ? options.stopExpression : undefined,
            options ? options.controllerId : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Runs the selected fog-stack operation for target players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Camera and Visual Effects" weight=110
    //% blockId=mcfunction_execute_run_group_fog
    //% blockNamespace=Command
    //% block="run FOG player $target action $action"
    //% target.shadow="mcfunction_target_selector"
    //% action.shadow="mcfunction_fog_action_push"
    //% inlineInputMode=external
    export function fog(target: MCFunctionFields.TargetValue,
        action: Command.FogActionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createFogCommand(
            target ? target.target : undefined,
            action ? action.action : undefined,
            action ? action.userProvidedId : undefined,
            action ? action.fogId : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Applies the specified amount of damage to target entities with an optional cause. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=110
    //% blockId=mcfunction_execute_run_group_damage
    //% blockNamespace=Command
    //% block="run DAMAGE target $target amount $amount || cause $cause"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_target_selector"
    //% cause.shadow="mcfunction_damage_cause_choice"
    //% amount.defl=1
    //% inlineInputMode=external
    export function damage(target: MCFunctionFields.TargetValue,
        amount: number, cause?: Command.DamageCauseValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createDamageCommand(
            target ? target.target : undefined, amount, cause ? cause.id : undefined));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Applies damage with a specified cause and attacking entity. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=109
    //% blockId=mcfunction_execute_run_group_damage_from_entity
    //% blockNamespace=Command
    //% block="run DAMAGE target $target amount $amount cause $cause from $damager"
    //% target.shadow="mcfunction_target_selector"
    //% cause.shadow="mcfunction_damage_cause_choice"
    //% damager.shadow="mcfunction_target_selector"
    //% amount.defl=1
    //% inlineInputMode=external
    export function damageFromEntity(target: MCFunctionFields.TargetValue,
        amount: number, cause: Command.DamageCauseValue,
        damager: MCFunctionFields.TargetValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createDamageCommand(
            target ? target.target : undefined, amount, cause ? cause.id : undefined,
            damager ? damager.target : undefined, MCFunctionAST.DamageAction.FromEntity));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Triggers the specified entity event, with an optional owner type hint for validation. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=110
    //% blockId=mcfunction_execute_run_group_event
    //% blockNamespace=Command
    //% block="run EVENT entity $target trigger $eventId || owner $ownerEntityId"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_target_selector"
    //% eventId.shadow="mcfunction_entity_event_custom_id"
    //% ownerEntityId.shadow="mcfunction_entity_input_cow"
    //% inlineInputMode=external
    export function eventEntity(target: MCFunctionFields.TargetValue,
        eventId: string, ownerEntityId?: string | MCFunctionFields.EntityValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createEventCommand(
            target ? target.target : undefined, eventId, MCFunctionFields.entityIdOf(ownerEntityId)));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sets the chosen control scheme for selected players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=110
    //% blockId=mcfunction_execute_run_group_controlscheme_set
    //% blockNamespace=Command
    //% block="run CONTROLSCHEME player $target set $scheme"
    //% target.shadow="mcfunction_target_selector"
    //% inlineInputMode=external
    export function controlSchemeSet(target: MCFunctionFields.TargetValue,
        scheme: Command.ControlSchemeChoice): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createControlSchemeCommand(
            target ? target.target : undefined, MCFunctionAST.ControlSchemeAction.Set,
            <MCFunctionAST.ControlSchemeType><number>scheme));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Clears the control scheme override for selected players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=109
    //% blockId=mcfunction_execute_run_group_controlscheme_clear
    //% blockNamespace=Command
    //% block="run CONTROLSCHEME player $target clear"
    //% target.shadow="mcfunction_target_selector"
    export function controlSchemeClear(target: MCFunctionFields.TargetValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createControlSchemeCommand(
            target ? target.target : undefined, MCFunctionAST.ControlSchemeAction.Clear));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Applies aim-assist settings for selected players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Camera and Visual Effects" weight=110
    //% blockId=mcfunction_execute_run_group_aimassist_set
    //% blockNamespace=Command
    //% block="run AIMASSIST player $target set || options $options"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_target_selector"
    //% options.shadow="mcfunction_aimassist_options"
    //% inlineInputMode=external
    export function aimAssistSet(target: MCFunctionFields.TargetValue,
        options?: Command.AimAssistOptionsValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createAimAssistCommand(
            target ? target.target : undefined, MCFunctionAST.AimAssistAction.Set,
            options ? options.xAngle : undefined,
            options ? options.yAngle : undefined,
            options ? options.maxDistance : undefined,
            options ? options.mode : undefined,
            options ? options.presetId : undefined));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Clears active aim-assist settings for selected players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Camera and Visual Effects" weight=109
    //% blockId=mcfunction_execute_run_group_aimassist_clear
    //% blockNamespace=Command
    //% block="run AIMASSIST player $target clear"
    //% target.shadow="mcfunction_target_selector"
    export function aimAssistClear(target: MCFunctionFields.TargetValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createAimAssistCommand(
            target ? target.target : undefined, MCFunctionAST.AimAssistAction.Clear));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Applies an aim-assist preset identified by ID. */
    //% subcategory="EXECUTE"
    //% group="RUN - Camera and Visual Effects" weight=108
    //% blockId=mcfunction_execute_run_group_aimassist_preset
    //% blockNamespace=Command
    //% block="run AIMASSIST player $target preset $presetId"
    //% target.shadow="mcfunction_target_selector"
    //% presetId.shadow="text" presetId.defl="example:my_preset"
    export function aimAssistPreset(target: MCFunctionFields.TargetValue,
        presetId: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createAimAssistCommand(
            target ? target.target : undefined, MCFunctionAST.AimAssistAction.Set,
            undefined, undefined, undefined, undefined, presetId));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Clone a region using optional mask/filter and clone mode reporters. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=110
    //% blockId=mcfunction_execute_run_group_clone
    //% blockNamespace=Command
    //% block="run CLONE begin $begin end $end destination $destination || $mask $mode"
    //% expandableArgumentMode="enabled"
    //% begin.shadow="mcfunction_position_relative"
    //% end.shadow="mcfunction_position_relative"
    //% destination.shadow="mcfunction_position_relative"
    //% mask.shadow="mcfunction_clone_mask_replace"
    //% mode.shadow="mcfunction_clone_mode"
    //% inlineInputMode=external
    export function clone(begin: MCFunctionPositionFields.PositionValue,
        end: MCFunctionPositionFields.PositionValue,
        destination: MCFunctionPositionFields.PositionValue,
        mask?: Command.CloneMaskValue,
        mode?: Command.CloneModeValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createCloneCommand(
            begin ? begin.position : undefined, end ? end.position : undefined,
            destination ? destination.position : undefined,
            mask ? mask.maskKind : undefined, mode ? mode.mode : undefined,
            mask && mask.hasFilterBlock ? mask.filterBlockId : undefined,
            mask && mask.hasFilterStates ? mask.filterBlockStates : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Emit a Bedrock/Education particle at the executor or an optional Position. */
    //% subcategory="EXECUTE"
    //% group="RUN - Camera and Visual Effects" weight=110
    //% blockId=mcfunction_execute_run_group_particle
    //% blockNamespace=Command
    //% block="run PARTICLE $particle || at $position"
    //% expandableArgumentMode="enabled"
    //% particle.shadow="mcfunction_particle_custom_id"
    //% position.shadow="mcfunction_position_relative"
    //% inlineInputMode=external
    export function particle(particle: MCFunctionFields.ParticleValue,
        position?: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createParticleCommand(
            particle ? particle.particleId : "", position ? position.position : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Plays a sound for selected players with optional position, volume, pitch and minimum volume. */
    //% subcategory="EXECUTE"
    //% group="RUN - Audio" weight=110
    //% blockId=mcfunction_execute_run_group_playsound
    //% blockNamespace=Command
    //% block="run PLAYSOUND $sound || target $target position $position $volume $pitch $minimumVolume"
    //% expandableArgumentMode="enabled"
    //% sound.shadow="mcfunction_sound_custom_id"
    //% target.shadow="mcfunction_selector_all_players"
    //% position.shadow="mcfunction_position_relative"
    //% volume.shadow="mcfunction_sound_volume"
    //% pitch.shadow="mcfunction_sound_pitch"
    //% minimumVolume.shadow="mcfunction_sound_min_volume"
    //% inlineInputMode=external
    export function playSound(sound: MCFunctionFields.SoundValue,
        target?: MCFunctionFields.SelectorValue,
        position?: MCFunctionPositionFields.PositionValue,
        volume?: Command.SoundVolumeValue,
        pitch?: Command.SoundPitchValue,
        minimumVolume?: Command.SoundMinimumVolumeValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createPlaySoundCommand(
            sound ? sound.soundId : "", target ? target.selector : undefined,
            position ? position.position : undefined,
            volume ? volume.value : undefined, pitch ? pitch.value : undefined,
            minimumVolume ? minimumVolume.value : undefined));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Stops the specified sound, or all sounds when the sound is omitted. */
    //% subcategory="EXECUTE"
    //% group="RUN - Audio" weight=109
    //% blockId=mcfunction_execute_run_group_stopsound
    //% blockNamespace=Command
    //% block="run STOPSOUND $target || sound $sound"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_all_players"
    //% sound.shadow="mcfunction_sound_custom_id"
    //% inlineInputMode=external
    export function stopSound(target: MCFunctionFields.SelectorValue,
        sound?: MCFunctionFields.SoundValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createStopSoundCommand(
            target ? target.selector : undefined, sound ? sound.soundId : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Runs the selected music playback, stop or volume operation. */
    //% subcategory="EXECUTE"
    //% group="RUN - Audio" weight=110
    //% blockId=mcfunction_execute_run_group_music
    //% blockNamespace=Command
    //% block="run MUSIC $operation"
    //% operation.shadow="mcfunction_music_playback_action"
    //% inlineInputMode=external
    export function music(operation: Command.MusicOperationValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(operation ? operation.command : undefined);
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Applies the chosen enchantment to the targeted player's held item at the specified level. */
    //% subcategory="EXECUTE"
    //% group="RUN - Inventory and Items" weight=110
    //% blockId=mcfunction_execute_run_group_enchant
    //% blockNamespace=Command
    //% block="run ENCHANT target $target enchantment $enchantment || level $level"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_self"
    //% enchantment.shadow="mcfunction_enchantment_direct"
    //% level.shadow="mcfunction_enchant_level"
    //% inlineInputMode=external
    export function enchant(target: MCFunctionFields.SelectorValue,
        enchantment: MCFunctionEnchantmentLibrary.EnchantmentRef,
        level?: Command.EnchantLevelValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createEnchantCommand(
            target ? target.selector : undefined,
            enchantment ? enchantment.idKind : MCFunctionAST.EnchantmentIdKind.Name,
            enchantment ? enchantment.name : "",
            enchantment ? enchantment.numericId : undefined,
            level ? level.value : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sends a private message to selected players using the chosen command alias. */
    //% subcategory="EXECUTE"
    //% group="RUN - Messages and Dialogue" weight=110
    //% blockId=mcfunction_execute_run_group_tell
    //% blockNamespace=Command
    //% block="run TELL $target message $message || command alias $alias"
    //% target.shadow="mcfunction_selector_self"
    //% message.shadow="text" message.defl="Hello!"
    //% inlineInputMode=external expandableArgumentMode="enabled"
    export function tell(target: MCFunctionFields.SelectorValue,
        message: string, alias?: MCFunctionAST.TellAlias): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTellCommand(
            target ? target.selector : undefined, message, alias));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sends composed RawText to the target players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Messages and Dialogue" weight=110
    //% blockId=mcfunction_execute_run_group_tellraw
    //% blockNamespace=Command
    //% block="run TELLRAW player $target message $message"
    //% target.shadow="mcfunction_target_selector" message.shadow="mcresource_text_raw"
    export function tellRaw(target: MCFunctionFields.TargetValue, message: ResourceText.Value): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTellRawFromInput(target, message));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Displays a title, subtitle or action-bar message, or changes the title settings. */
    //% subcategory="EXECUTE"
    //% group="RUN - Messages and Dialogue" weight=110
    //% blockId=mcfunction_execute_run_group_title
    //% blockNamespace=Command
    //% block="run TITLE player $target action $action"
    //% target.shadow="mcfunction_target_selector"
    //% action.shadow="mcfunction_title_show"
    //% inlineInputMode=external
    export function title(target: MCFunctionFields.TargetValue, action: Command.TitleActionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTitleFromAction(target, action));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Displays composed RawText or changes title settings. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_titleraw group="RUN - Messages and Dialogue" weight=111
    //% blockNamespace=Command
    //% block="run TITLERAW player $target action $action"
    //% target.shadow="mcfunction_target_selector" action.shadow="mcfunction_titleraw_show"
    //% inlineInputMode=external
    export function titleRaw(target: MCFunctionFields.TargetValue, action: Command.TitleActionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTitleRawFromAction(target, action));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Replaces a block-container or entity-slot item with optional handling, count, data and components. */
    //% subcategory="EXECUTE"
    //% blockId=mcfunction_execute_run_group_replaceitem group="RUN - Inventory and Items" weight=111
    //% blockNamespace=Command
    //% block="run REPLACEITEM destination $destination item $item || existing item $handling | count $count | data $data | components $components"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    //% destination.shadow="mcfunction_replaceitem_destination_block" item.shadow="mcfunction_item_custom_id"
    //% handling.shadow="mcfunction_replaceitem_destroy" count.shadow="mcfunction_give_count"
    //% data.shadow="mcfunction_give_data" components.shadow="mcfunction_item_components"
    export function replaceItem(destination: Command.ReplaceItemDestinationValue, item: string, handling?: Command.ReplaceItemHandlingValue,
        count?: Command.GiveCountValue, data?: Command.GiveDataValue, components?: MCFunctionFields.ItemComponentsValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createReplaceItemFromInputs(destination, item, handling, count, data, components));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sets the world time to the selected time-of-day preset. */
    //% subcategory="EXECUTE"
    //% group="RUN - World and Environment" weight=110
    //% blockId=mcfunction_execute_run_group_time_preset
    //% blockNamespace=Command
    //% block="run TIME set $preset"
    export function timeSetPreset(preset: Command.TimePresetChoice): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTimeCommand(
            MCFunctionAST.TimeAction.SetPreset, <MCFunctionAST.TimePreset><number>preset));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sets the world time to a specified tick value. */
    //% subcategory="EXECUTE"
    //% group="RUN - World and Environment" weight=109
    //% blockId=mcfunction_execute_run_group_time_ticks
    //% blockNamespace=Command
    //% block="run TIME set ticks $ticks" ticks.defl=6000
    export function timeSetTicks(ticks: number): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTimeCommand(
            MCFunctionAST.TimeAction.SetTicks, undefined, ticks));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Advances the world time by the specified number of ticks. */
    //% subcategory="EXECUTE"
    //% group="RUN - World and Environment" weight=108
    //% blockId=mcfunction_execute_run_group_time_add
    //% blockNamespace=Command
    //% block="run TIME add ticks $ticks" ticks.defl=1000
    export function timeAddTicks(ticks: number): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTimeCommand(
            MCFunctionAST.TimeAction.AddTicks, undefined, ticks));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Queries the selected time value, such as daytime, gametime or day. */
    //% subcategory="EXECUTE"
    //% group="RUN - World and Environment" weight=107
    //% blockId=mcfunction_execute_run_group_time_query
    //% blockNamespace=Command
    //% block="run TIME query $query"
    export function timeQuery(query: Command.TimeQueryChoice): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTimeCommand(
            MCFunctionAST.TimeAction.Query, undefined, undefined,
            <MCFunctionAST.TimeQueryKind><number>query));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sets the world's weather with an optional duration in ticks. */
    //% subcategory="EXECUTE"
    //% group="RUN - World and Environment" weight=110
    //% blockId=mcfunction_execute_run_group_weather
    //% blockNamespace=Command
    //% block="run WEATHER $weather || duration $duration"
    //% expandableArgumentMode="enabled"
    //% duration.shadow="mcfunction_weather_duration_seconds"
    //% inlineInputMode=external
    export function weather(weather: Command.WeatherChoice,
        duration?: Command.WeatherDurationValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createWeatherCommand(
            <MCFunctionAST.WeatherType><number>weather, duration ? duration.duration : undefined));
    }

    /** Creates a command value to query weather. Connect it to RUN or a dialogue command input; it does not execute on its own. Preview distinguishes current, observed, saved and unavailable weather when displaying the query. */
    //% subcategory="EXECUTE"
    //% group="RUN - World and Environment" weight=109
    //% blockId=mcfunction_execute_run_group_weather_query
    //% blockNamespace=Command
    //% block="run WEATHER query current weather"
    export function weatherQuery(): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createWeatherQueryCommand());
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Changes the world's game difficulty. */
    //% subcategory="EXECUTE"
    //% group="RUN - World and Environment" weight=110
    //% blockId=mcfunction_execute_run_group_difficulty
    //% blockNamespace=Command
    //% block="run DIFFICULTY $difficulty"
    export function difficulty(difficulty: Command.DifficultyChoice): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createDifficultyCommand(
            <MCFunctionAST.DifficultyType><number>difficulty));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Starts camera shake for selected players, with optional intensity, duration and type. */
    //% subcategory="EXECUTE"
    //% group="RUN - Camera and Visual Effects" weight=110
    //% blockId=mcfunction_execute_run_group_camerashake_add
    //% blockNamespace=Command
    //% block="run CAMERASHAKE add target $target || $intensity $seconds $shakeType"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_self"
    //% intensity.shadow="mcfunction_camerashake_intensity"
    //% seconds.shadow="mcfunction_camerashake_seconds"
    //% shakeType.shadow="mcfunction_camerashake_type"
    //% inlineInputMode=external
    export function cameraShakeAdd(target: MCFunctionFields.SelectorValue,
        intensity?: Command.CameraShakeIntensityValue,
        seconds?: Command.CameraShakeSecondsValue,
        shakeType?: Command.CameraShakeTypeValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createCameraShakeAddCommand(
            target ? target.selector : undefined, intensity ? intensity.value : undefined,
            seconds ? seconds.value : undefined,
            shakeType ? shakeType.value : undefined));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Stops camera shake for selected players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Camera and Visual Effects" weight=109
    //% blockId=mcfunction_execute_run_group_camerashake_stop
    //% blockNamespace=Command
    //% block="run CAMERASHAKE stop || target $target"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_self"
    export function cameraShakeStop(target?: MCFunctionFields.SelectorValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createCameraShakeStopCommand(
            target ? target.selector : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Runs the selected camera action for the target players. Some actions require compatible presets or resources. */
    //% subcategory="EXECUTE"
    //% group="RUN - Camera and Visual Effects" weight=110
    //% blockId=mcfunction_execute_run_group_camera
    //% blockNamespace=Command
    //% block="run CAMERA target $target action $action"
    //% target.shadow="mcfunction_selector_self"
    //% action.shadow="mcfunction_camera_action_set_chain"
    //% inlineInputMode=external
    export function camera(target: MCFunctionFields.SelectorValue,
        action: Command.CameraActionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createCameraFromAction(
            target ? target.selector : undefined, action ? action.command : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Changes the visibility of a selected HUD element for the target players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Messages and Dialogue" weight=110
    //% blockId=mcfunction_execute_run_group_hud
    //% blockNamespace=Command
    //% block="run HUD target $target $visibility || element $element"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_self"
    //% element.shadow="mcfunction_hud_element_choice"
    //% inlineInputMode=external
    export function hud(target: MCFunctionFields.SelectorValue,
        visibility: Command.HudVisibilityChoice,
        element?: Command.HudElementValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createHudCommand(
            target ? target.selector : undefined, <MCFunctionAST.HudVisibility><number>visibility,
            element ? element.element : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Enables or disables the specified input permission for the target players. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=110
    //% blockId=mcfunction_execute_run_group_inputpermission
    //% blockNamespace=Command
    //% block="run INPUTPERMISSION target $target permission $permission state $state"
    //% target.shadow="mcfunction_selector_self"
    //% inlineInputMode=external
    export function inputPermission(target: MCFunctionFields.SelectorValue,
        permission: Command.InputPermissionChoice,
        state: Command.InputStateChoice): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createInputPermissionCommand(
            target ? target.selector : undefined,
            <MCFunctionAST.InputPermissionType><number>permission,
            <MCFunctionAST.InputPermissionState><number>state));
    }

    /** Creates a command value to query the selected player input permission, with an optional enabled or disabled state filter. Connect it to RUN or a dialogue command input; it does not execute on its own. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=109
    //% blockId=mcfunction_execute_run_group_inputpermission_query
    //% blockNamespace=Command
    //% block="run INPUTPERMISSION query target $target permission $permission || state filter $state"
    //% target.shadow="mcfunction_selector_self"
    //% expandableArgumentMode="enabled" inlineInputMode=external
    export function inputPermissionQuery(target: MCFunctionFields.SelectorValue,
        permission: Command.InputPermissionChoice, state?: Command.InputStateChoice): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createInputPermissionQueryCommand(target, permission, state));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sets a player's personal spawn point, optionally specifying a target and position. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=110
    //% blockId=mcfunction_execute_run_group_spawnpoint
    //% blockNamespace=Command
    //% block="run SPAWNPOINT || target $target position $position"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_target_selector"
    //% position.shadow="mcfunction_position_absolute"
    //% inlineInputMode=external
    export function spawnpoint(target?: MCFunctionFields.TargetValue,
        position?: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        let mode = position ? MCFunctionAST.SpawnPointMode.TargetAt :
            target ? MCFunctionAST.SpawnPointMode.TargetCurrent : MCFunctionAST.SpawnPointMode.Default;
        return new Command.ExecuteRunValue(MCFunctionBlocks.createSpawnPointCommand(
            mode, target ? target.target : undefined, position ? position.position : undefined));
    }
    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Clears a player's personal spawn point. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=109
    //% blockId=mcfunction_execute_run_group_clearspawnpoint
    //% blockNamespace=Command
    //% block="run CLEARSPAWNPOINT || target $target"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_target_selector"
    export function clearSpawnpoint(target?: MCFunctionFields.TargetValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createClearSpawnPointCommand(
            target ? MCFunctionAST.ClearSpawnPointMode.Target : MCFunctionAST.ClearSpawnPointMode.Default,
            target ? target.target : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Sets the world spawn position, optionally providing coordinates. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=110
    //% blockId=mcfunction_execute_run_group_setworldspawn
    //% blockNamespace=Command
    //% block="run SETWORLDSPAWN || position $position"
    //% expandableArgumentMode="enabled"
    //% position.shadow="mcfunction_position_absolute"
    export function setWorldSpawn(position?: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createSetWorldSpawnCommand(
            position ? MCFunctionAST.SetWorldSpawnMode.At : MCFunctionAST.SetWorldSpawnMode.Current,
            position ? position.position : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Set game mode for the executor or an optional player target. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=110
    //% blockId=mcfunction_execute_run_group_gamemode
    //% blockNamespace=Command
    //% block="run GAMEMODE $mode || target $target"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_self"
    //% inlineInputMode=external
    export function gamemode(mode: MCFunctionAST.GameMode,
        target?: MCFunctionFields.SelectorValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createGameModeCommand(
            mode, target ? target.selector : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Clear player inventory items. Optional Bedrock argument order is target -> item -> data -> maxCount. */
    //% subcategory="EXECUTE"
    //% group="RUN - Inventory and Items" weight=110
    //% blockId=mcfunction_execute_run_group_clear
    //% blockNamespace=Command
    //% block="run CLEAR || target $target $item $data $maxCount"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_self"
    //% item.shadow="mcfunction_clear_item"
    //% data.shadow="mcfunction_clear_data"
    //% maxCount.shadow="mcfunction_clear_max_count"
    //% inlineInputMode=external
    export function clear(target?: MCFunctionFields.SelectorValue,
        item?: Command.ClearItemValue, data?: Command.ClearDataValue,
        maxCount?: Command.ClearMaxCountValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createClearCommand(
            target ? target.selector : undefined, item ? item.itemId : undefined,
            data ? data.data : undefined, maxCount ? maxCount.maxCount : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Applies or clears a status effect. For applying an effect, optional inputs follow duration, amplifier and hide particles in that order. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=110
    //% blockId=mcfunction_execute_run_group_effect
    //% blockNamespace=Command
    //% block="run EFFECT target $target action $action || $duration $amplifier $particles"
    //% expandableArgumentMode="enabled"
    //% target.shadow="mcfunction_selector_self"
    //% action.shadow="mcfunction_effect_action_apply"
    //% duration.shadow="mcfunction_effect_duration_seconds"
    //% amplifier.shadow="mcfunction_effect_amplifier"
    //% particles.shadow="mcfunction_effect_particles"
    //% inlineInputMode=external
    export function effect(target: MCFunctionFields.SelectorValue,
        action: Command.EffectActionValue,
        duration?: Command.EffectDurationValue,
        amplifier?: Command.EffectAmplifierValue,
        particles?: Command.EffectParticlesValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createEffectCommand(
            target ? target.selector : undefined,
            action ? action.mode : undefined, action ? action.effectId : undefined,
            duration ? duration.mode : undefined, duration ? duration.seconds : undefined,
            amplifier ? amplifier.amplifier : undefined,
            particles ? particles.hideParticles : undefined));
    }


    // C3 RUN parity wrappers: mirror the established Command variants.
    // Keep the original simple RUN blockIds above for backward compatibility.

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Summons the specified entity with an optional name and position. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=109
    //% blockId=mcfunction_execute_run_summon_simple_full
    //% blockNamespace=Command
    //% block="run SUMMON entity $entity || name $nameTag at $spawnPosition"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% entity.shadow="mcfunction_entity_custom_id"
    //% nameTag.shadow="text" nameTag.defl=""
    //% spawnPosition.shadow="mcfunction_position_relative"
    export function summonSimpleFull(entity: MCFunctionFields.EntityValue,
        nameTag?: string, spawnPosition?: MCFunctionPositionFields.PositionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createSummonSimpleCommand(
            entity ? entity.entityId : "", nameTag,
            spawnPosition ? spawnPosition.position : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Summons an entity at a position using the selected orientation and optional spawn event and name. */
    //% subcategory="EXECUTE"
    //% group="RUN - Entities and Combat" weight=108
    //% blockId=mcfunction_execute_run_summon_advanced
    //% blockNamespace=Command
    //% block="run SUMMON ADVANCED entity $entity at $spawnPosition orientation $orientation || spawn event $spawnEvent name $nameTag"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% entity.shadow="mcfunction_entity_custom_id"
    //% spawnPosition.shadow="mcfunction_position_relative"
    //% orientation.shadow="mcfunction_summon_orientation_none"
    //% spawnEvent.shadow="mcfunction_spawn_event_input_optional"
    //% nameTag.shadow="text" nameTag.defl=""
    export function summonAdvanced(entity: MCFunctionFields.EntityValue,
        spawnPosition: MCFunctionPositionFields.PositionValue,
        orientation: Command.SummonOrientationValue,
        spawnEvent?: string, nameTag?: string): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createSummonAdvancedCommand(
            entity ? entity.entityId : "", spawnPosition ? spawnPosition.position : undefined,
            orientation ? orientation.orientation : undefined,
            spawnEvent, nameTag));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Teleports the executing entity to a destination with optional orientation and collision checking. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=109
    //% blockId=mcfunction_execute_run_tp_self
    //% blockNamespace=Command
    //% block="run TP destination $destination check blocks $checkForBlocks || $orientation"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% destination.shadow="mcfunction_tp_destination_position"
    //% orientation.shadow="mcfunction_tp_orientation_rotation"
    export function teleportSelf(destination: Command.TeleportDestinationValue,
        checkForBlocks: MCFunctionFields.BooleanLiteral,
        orientation?: Command.TeleportOrientationValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTeleportSelfCommand(
            destination ? destination.destination : undefined,
            orientation ? orientation.orientation : undefined,
            MCFunctionFields.booleanLiteralValue(checkForBlocks)));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Teleports the selected entity to a destination with optional orientation and collision checking. */
    //% subcategory="EXECUTE"
    //% group="RUN - Player and Movement" weight=108
    //% blockId=mcfunction_execute_run_tp_target
    //% blockNamespace=Command
    //% block="run TP TARGET victim $victim destination $destination check blocks $checkForBlocks || $orientation"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% victim.shadow="mcfunction_target_selector"
    //% destination.shadow="mcfunction_tp_destination_position"
    //% orientation.shadow="mcfunction_tp_orientation_rotation"
    export function teleportTargetReference(victim: MCFunctionFields.TargetValue,
        destination: Command.TeleportDestinationValue,
        checkForBlocks: MCFunctionFields.BooleanLiteral,
        orientation?: Command.TeleportOrientationValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTeleportReferenceCommand(
            victim ? victim.target : undefined,
            destination ? destination.destination : undefined,
            orientation ? orientation.orientation : undefined,
            MCFunctionFields.booleanLiteralValue(checkForBlocks)));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Manage tags stored on entities. */
    //% subcategory="EXECUTE"
    //% group="RUN - Scoreboard Tags and Queries" weight=106
    //% blockId=mcfunction_execute_run_tag_action
    //% blockNamespace=Command
    //% block="run TAG target $target action $action"
    //% target.shadow="mcfunction_selector_self"
    //% action.shadow="mcfunction_tag_action_add"
    //% inlineInputMode=external
    export function tagAction(target: MCFunctionFields.SelectorValue,
        action: Command.TagActionValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createTagCommand(
            target ? target.selector : undefined,
            action ? action.action : undefined,
            action ? action.name : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Gives an item to selected players. Optional arguments are count, data and item components, in that order. Unconnected count or data inputs are omitted unless a verified MakeCode selection requires data. Explicit data wins with a warning on conflict. */
    //% subcategory="EXECUTE"
    //% group="RUN - Inventory and Items" weight=106
    //% blockId=mcfunction_execute_run_give_full
    //% blockNamespace=Command
    //% block="run GIVE target $target item $item || $count $data $components"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% target.shadow="mcfunction_selector_self"
    //% item.shadow="mcfunction_item_custom_id"
    //% count.shadow="mcfunction_give_count"
    //% data.shadow="mcfunction_give_data"
    //% components.shadow="mcfunction_item_components"
    export function giveFull(target: MCFunctionFields.SelectorValue,
        item: string, count?: Command.GiveCountValue,
        data?: Command.GiveDataValue,
        components?: MCFunctionFields.ItemComponentsValue): Command.ExecuteRunValue {
        let itemValue = MCFunctionFields.item(item);
        return new Command.ExecuteRunValue(MCFunctionBlocks.createGiveCommand(
            target ? target.selector : undefined,
            itemValue.itemId,
            count ? count.count : undefined,
            data ? data.data : undefined,
            components ? components.components : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Set one block using shared Position / Block / block-state values. Required native states are preserved; explicit states win with a warning on conflict. Bed colour cannot be specified by SETBLOCK. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=109
    //% blockId=mcfunction_execute_run_setblock_full
    //% blockNamespace=Command
    //% block="run SETBLOCK position $position block $block || $states $mode"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% position.shadow="mcfunction_position_relative"
    //% block.shadow="mcfunction_block_custom_id"
    //% states.shadow="mcfunction_block_states_none"
    //% mode.shadow="mcfunction_setblock_mode"
    export function setblockFull(position: MCFunctionPositionFields.PositionValue,
        block: MCFunctionFields.BlockValue,
        states?: MCFunctionBlockStateFields.BlockStatesValue,
        mode?: Command.SetBlockModeValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createSetBlockCommand(
            position ? position.position : undefined,
            block ? block.blockId : "",
            MCFunctionFields.blockStatesFor(block, states ? states.states : undefined),
            mode ? mode.mode : undefined));
    }

    /** Creates a command value for a RUN or dialogue command input; it does not execute on its own. Fill a region with a block, optional block states, and fill handling. */
    //% subcategory="EXECUTE"
    //% group="RUN - Building and Exploration" weight=106
    //% blockId=mcfunction_execute_run_fill_full
    //% blockNamespace=Command
    //% block="run FILL from $from to $to block $block || $states $handling"
    //% expandableArgumentMode="enabled"
    //% inlineInputMode=external
    //% from.shadow="mcfunction_position_relative"
    //% to.shadow="mcfunction_position_relative"
    //% block.shadow="mcfunction_block_custom_id"
    //% states.shadow="mcfunction_block_states_none"
    //% handling.shadow="mcfunction_fill_replace"
    export function fillFull(from: MCFunctionPositionFields.PositionValue,
        to: MCFunctionPositionFields.PositionValue,
        block: MCFunctionFields.BlockValue,
        states?: MCFunctionBlockStateFields.BlockStatesValue,
        handling?: Command.FillHandlingValue): Command.ExecuteRunValue {
        return new Command.ExecuteRunValue(MCFunctionBlocks.createFillCommand(
            from ? from.position : undefined, to ? to.position : undefined,
            block ? block.blockId : "", MCFunctionFields.blockStatesFor(block, states ? states.states : undefined),
            handling ? handling.mode : undefined,
            handling && handling.hasReplaceBlock ? handling.replaceBlockId : undefined,
            handling && handling.hasReplaceStates ? handling.replaceBlockStates : undefined));
    }


}
