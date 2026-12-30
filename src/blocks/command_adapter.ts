/** MakeCode block input -> Minecraft command AST adapter. */
namespace MCFunctionBlocks {
    export function createCodeBuilderNavigateCommand(target: MCFunctionFields.TargetValue,
        autoOpen: boolean, url: string, lock?: MCFunctionAST.CodeBuilderLock,
        editor?: MCFunctionAST.CodeBuilderEditor, language?: MCFunctionAST.CodeBuilderLanguage
    ): MCFunctionAST.CodeBuilderNavigateCommand {
        return {
            kind: MCFunctionAST.CommandKind.CodeBuilderNavigate,
            target: target ? target.target : undefined,
            autoOpen: autoOpen,
            url: url,
            lock: lock,
            editor: editor,
            language: language
        };
    }

    export function createCodeBuilderResetCommand(target: MCFunctionFields.TargetValue): MCFunctionAST.CodeBuilderResetCommand {
        return { kind: MCFunctionAST.CommandKind.CodeBuilderReset, target: target ? target.target : undefined };
    }

    export function createWsServerCommand(serverUri: string): MCFunctionAST.WsServerCommand {
        return { kind: MCFunctionAST.CommandKind.WsServer, serverUri: serverUri };
    }

    export function createResourceUriCommand(action: MCFunctionAST.ResourceUriAction,
        name?: string, uri?: string, clearTargetUri?: boolean): MCFunctionAST.ResourceUriCommand {
        return { kind: MCFunctionAST.CommandKind.ResourceUri, action: action,
            name: name, uri: uri === "" ? undefined : uri, clearTargetUri: clearTargetUri };
    }

    export function createToggleDownfallCommand(): MCFunctionAST.CommandNode {
        return { kind: MCFunctionAST.CommandKind.ToggleDownfall };
    }

    export function createMobEventCommand(event: MCFunctionAST.MobEvent,
        value?: MCFunctionAST.OptionalCommandFlag): MCFunctionAST.MobEventCommand {
        return { kind: MCFunctionAST.CommandKind.MobEvent, event: event, value: value };
    }

    export function createDayLockCommand(lock?: MCFunctionAST.OptionalCommandFlag): MCFunctionAST.DayLockCommand {
        return { kind: MCFunctionAST.CommandKind.DayLock, lock: lock };
    }

    export function createScriptEventCommand(messageId: string, message: string): MCFunctionAST.ScriptEventCommand {
        return { kind: MCFunctionAST.CommandKind.ScriptEvent, messageId: messageId, message: message };
    }

    export function createMeCommand(message: string): MCFunctionAST.MeCommand {
        return { kind: MCFunctionAST.CommandKind.Me, message: message };
    }

    export function createKickCommand(target: MCFunctionFields.TargetValue, reason: string): MCFunctionAST.KickCommand {
        return { kind: MCFunctionAST.CommandKind.Kick, target: target ? target.target : undefined, reason: reason };
    }

    export function createOperatorCommand(target: MCFunctionFields.TargetValue, grant: boolean): MCFunctionAST.OperatorCommand {
        return { kind: MCFunctionAST.CommandKind.Operator, target: target ? target.target : undefined, grant: grant };
    }

    export function createRecipeCommand(action: MCFunctionAST.RecipeAction,
        target: MCFunctionFields.TargetValue, recipe: string): MCFunctionAST.RecipeCommand {
        return { kind: MCFunctionAST.CommandKind.Recipe, action: action,
            target: target ? target.target : undefined, recipe: recipe };
    }

    export function createPlaceCommand(placement: MCFunctionAST.PlaceKind, id: string,
        options?: MCFunctionAST.PlaceOptions, jigsawTarget?: string, maxDepth?: number): MCFunctionAST.PlaceCommand {
        return { kind: MCFunctionAST.CommandKind.Place, placement: placement, id: id,
            options: options, jigsawTarget: jigsawTarget, maxDepth: maxDepth };
    }

    export function createSetMaxPlayersCommand(maxPlayers: number): MCFunctionAST.SetMaxPlayersCommand {
        return { kind: MCFunctionAST.CommandKind.SetMaxPlayers, maxPlayers: maxPlayers };
    }

    export function createLootCommand(destination: Command.LootDestinationValue,
        source: Command.LootSourceValue): MCFunctionAST.LootCommand {
        return {kind: MCFunctionAST.CommandKind.Loot,
            destination: destination ? destination.destination : undefined,
            source: source ? source.source : undefined};
    }

    export function createSpreadPlayersCommand(x: Command.SpreadCoordinateValue, z: Command.SpreadCoordinateValue,
        minimumDistance: number, maxRange: number, target: MCFunctionFields.TargetValue,
        maxHeight?: Command.SpreadCoordinateValue): MCFunctionAST.SpreadPlayersCommand {
        return {kind: MCFunctionAST.CommandKind.SpreadPlayers, x: x ? x.coordinate : undefined,
            z: z ? z.coordinate : undefined, minimumDistance: minimumDistance, maxRange: maxRange,
            target: target ? target.target : undefined, maxHeight: maxHeight ? maxHeight.coordinate : undefined};
    }

    export function createListPlayersCommand(): MCFunctionAST.CommandNode {
        return { kind: MCFunctionAST.CommandKind.ListPlayers };
    }

    export function createPackStackCommand(stackType: MCFunctionAST.PackStackType,
        details?: MCFunctionAST.PackStackDetails): MCFunctionAST.PackStackCommand {
        return {kind: MCFunctionAST.CommandKind.PackStack, stackType: stackType, details: details};
    }

    export function createTestForCommand(check: Command.TestForCheckValue): MCFunctionAST.TestForCommand {
        return { kind: MCFunctionAST.CommandKind.TestFor, check: check ? check.check : undefined };
    }

    export function createLocateCommand(kind: MCFunctionAST.LocateKind, id: string,
        options?: Command.LocateNewChunksValue): MCFunctionAST.LocateCommand {
        return {kind: MCFunctionAST.CommandKind.Locate, locateKind: kind, id: id,
            newChunksOnly: options ? options.newChunksOnly : undefined};
    }

    export function areaPosition(value: MCFunctionPositionFields.PositionValue): MCFunctionAST.Position {
        return value ? value.position : undefined;
    }

    export function createBoxArea(from: MCFunctionPositionFields.PositionValue,
        to: MCFunctionPositionFields.PositionValue): MCFunctionAST.AreaSpec {
        return {kind: MCFunctionAST.AreaKind.Box, origin: areaPosition(from), end: areaPosition(to)};
    }

    export function createCircleArea(center: MCFunctionPositionFields.PositionValue, radius: number): MCFunctionAST.AreaSpec {
        return {kind: MCFunctionAST.AreaKind.Circle, origin: areaPosition(center), radius: radius};
    }

    export function createTickingAreaCommand(action: MCFunctionAST.TickingAreaAction, area?: MCFunctionAST.AreaSpec,
        name?: string, reference?: MCFunctionAST.TickingAreaReference, preload?: boolean,
        allDimensions?: boolean): MCFunctionAST.TickingAreaCommand {
        return {kind: MCFunctionAST.CommandKind.TickingArea, action: action, area: area, name: name,
            reference: reference, preload: preload, allDimensions: allDimensions};
    }

    export function createScheduleCommand(action: MCFunctionAST.ScheduleAction, functionId?: string,
        time?: number, unit?: MCFunctionAST.ScheduleTimeUnit, mode?: MCFunctionAST.ScheduleDelayMode,
        area?: MCFunctionAST.AreaSpec, name?: string): MCFunctionAST.ScheduleCommand {
        if (action === MCFunctionAST.ScheduleAction.AreaClearNamed && functionId === "") functionId = undefined;
        return {kind: MCFunctionAST.CommandKind.Schedule, action: action, functionId: functionId,
            time: time, unit: unit, mode: mode, area: area, name: name};
    }

    /** Restrict the scope to the three function-specific cancellation actions. */
    export function createScheduleCancelCommand(scope: Command.ScheduleCancelScope,
        functionId: string): MCFunctionAST.ScheduleCommand {
        const action = scope === Command.ScheduleCancelScope.All || scope === Command.ScheduleCancelScope.Delay ||
            scope === Command.ScheduleCancelScope.Area ? <MCFunctionAST.ScheduleAction><number>scope : <MCFunctionAST.ScheduleAction>-1;
        return createScheduleCommand(action, functionId);
    }

    /** The typed RUN cancellation requires a function; ordinary COMMAND keeps its optional suffix. */
    export function createScheduleAreaClearNamedCommand(name: string, functionId?: string,
        requireFunction = false): MCFunctionAST.ScheduleCommand {
        const command = createScheduleCommand(MCFunctionAST.ScheduleAction.AreaClearNamed, functionId,
            undefined, undefined, undefined, undefined, name);
        // Defined empty string is invalid in the canonical Validator. Never turn
        // an empty required RUN input into the broader name-only cancellation.
        if (requireFunction && !functionId) command.functionId = "";
        return command;
    }

    export function createStructureSaveCommand(name: string, from: MCFunctionPositionFields.PositionValue,
        to: MCFunctionPositionFields.PositionValue, options?: MCFunctionAST.StructureSaveOptions): MCFunctionAST.StructureCommand {
        return MCFunctionAST.createStructureCommand(MCFunctionAST.StructureAction.Save, name,
            to ? to.position : undefined, from ? from.position : undefined, options && !options.omitted ? options : undefined);
    }

    export function createStructureLoadCommand(name: string,
        to: MCFunctionPositionFields.PositionValue, options?: MCFunctionAST.StructureLoadOptions): MCFunctionAST.StructureCommand {
        return MCFunctionAST.createStructureCommand(MCFunctionAST.StructureAction.Load, name,
            to ? to.position : undefined, undefined, undefined, options && !options.omitted ? options : undefined);
    }

    export function createStructureDeleteCommand(name: string): MCFunctionAST.StructureCommand {
        return MCFunctionAST.createStructureCommand(MCFunctionAST.StructureAction.Delete, name);
    }

    export function createXpCommand(amount: number, unit: MCFunctionAST.XpUnit,
        target?: MCFunctionFields.TargetValue): MCFunctionAST.XpCommand {
        return MCFunctionAST.createXpCommand(amount, unit, target ? target.target : undefined);
    }

    export function createExecuteCommand(clauses: MCFunctionAST.ExecuteClause[],
        run: MCFunctionAST.CommandNode): MCFunctionAST.ExecuteCommand {
        return MCFunctionAST.createExecuteCommand(clauses, run);
    }

    // Shared input adaptation for ordinary commands and typed RUN values.
    export function copyRawCommandMessage(message: ResourceText.Value): MCFunctionResource.TextValue {
        return message && message.text ? MCFunctionResource.join(message.text, undefined) : undefined;
    }

    export function createTitleFromAction(target: MCFunctionFields.TargetValue,
        action: Command.TitleActionValue): MCFunctionAST.TitleCommand {
        return createTitleCommand(target ? target.target : undefined,
            action ? action.action : <MCFunctionAST.TitleAction>-1,
            action ? action.location : undefined, action ? action.text : undefined,
            action ? action.fadeIn : undefined, action ? action.stay : undefined,
            action ? action.fadeOut : undefined);
    }

    export function createTellRawFromInput(target: MCFunctionFields.TargetValue,
        message: ResourceText.Value): MCFunctionAST.TellRawCommand {
        return {
            kind: MCFunctionAST.CommandKind.TellRaw,
            target: target ? target.target : undefined,
            message: copyRawCommandMessage(message)
        };
    }

    export function createTitleRawFromAction(target: MCFunctionFields.TargetValue,
        action: Command.TitleActionValue): MCFunctionAST.TitleRawCommand {
        return {
            kind: MCFunctionAST.CommandKind.TitleRaw,
            target: target ? target.target : undefined,
            action: action ? action.action : <MCFunctionAST.TitleAction>-1,
            location: action ? action.location : undefined,
            message: action ? action.rawMessage : undefined,
            fadeIn: action ? action.fadeIn : undefined,
            stay: action ? action.stay : undefined,
            fadeOut: action ? action.fadeOut : undefined
        };
    }

    export function createReplaceStack(id: string, count?: Command.GiveCountValue,
        data?: Command.GiveDataValue, components?: MCFunctionFields.ItemComponentsValue): MCFunctionAST.ItemStack {
        let stack = MCFunctionAST.createItemStack(id,
            count ? count.count : undefined, data ? data.data : undefined);
        if (components) stack.components = components.components;
        return stack;
    }

    export function createReplaceItemFromInputs(destination: Command.ReplaceItemDestinationValue,
        item: string, handling?: Command.ReplaceItemHandlingValue, count?: Command.GiveCountValue,
        data?: Command.GiveDataValue, components?: MCFunctionFields.ItemComponentsValue): MCFunctionAST.ReplaceItemCommand {
        return {
            kind: MCFunctionAST.CommandKind.ReplaceItem,
            destination: destination ? destination.kind : <MCFunctionAST.ReplaceItemDestination>-1,
            slotId: destination ? destination.slotId : undefined,
            position: destination ? destination.position : undefined,
            target: destination ? destination.target : undefined,
            slot: destination ? destination.slot : undefined,
            item: createReplaceStack(item, count, data, components),
            handling: handling ? handling.handling : undefined
        };
    }

    // C4 command reporters use the same adapter boundary as the existing blocks.
    export function createTitleCommand(target: MCFunctionAST.PlayerTarget,
        action: MCFunctionAST.TitleAction, location?: MCFunctionAST.TitleLocation,
        text?: string, fadeIn?: number, stay?: number, fadeOut?: number): MCFunctionAST.TitleCommand {
        return MCFunctionAST.createTitleCommand(target,action,location,text,fadeIn,stay,fadeOut);
    }
    export function createReplaceItemBlockCommand(position: MCFunctionAST.Position,slotId: number,
        item: MCFunctionAST.ItemStack,handling?: MCFunctionAST.ReplaceItemHandling): MCFunctionAST.ReplaceItemCommand {
        return MCFunctionAST.createReplaceItemBlockCommand(position,slotId,item,handling);
    }
    export function createReplaceItemEntityCommand(target: MCFunctionAST.PlayerTarget,
        slot: MCFunctionAST.SlotLocation,slotId: number,item: MCFunctionAST.ItemStack,
        handling?: MCFunctionAST.ReplaceItemHandling): MCFunctionAST.ReplaceItemCommand {
        return MCFunctionAST.createReplaceItemEntityCommand(target,slot,slotId,item,handling);
    }
    export function createAbilityCommand(target: MCFunctionAST.PlayerTarget,action: MCFunctionAST.AbilityAction,
        ability?: string,value?: boolean): MCFunctionAST.AbilityCommand {
        return MCFunctionAST.createAbilityCommand(target,action,ability,value);
    }
    export function createWorldBuilderCommand(): MCFunctionAST.WorldBuilderCommand {
        return MCFunctionAST.createWorldBuilderCommand();
    }
    export function createImmutableWorldCommand(value?: boolean): MCFunctionAST.ImmutableWorldCommand {
        return MCFunctionAST.createImmutableWorldCommand(value);
    }

    export function createScoreboardCommand(
        source: MCFunctionAST.ScoreboardCommand): MCFunctionAST.ScoreboardCommand {
        // Block reporter has already captured the typed semantic command.
        // This adapter retains a central boundary for future project validation.
        return source;
    }

    export function createRideCommand(action: MCFunctionAST.RideAction,
        actor: MCFunctionAST.PlayerTarget, mount?: MCFunctionAST.PlayerTarget,
        entityType?: string, teleportRule?: MCFunctionAST.RideTeleportRule,
        fillType?: MCFunctionAST.RideFillType,
        rideRule?: MCFunctionAST.RideSummonRule,
        spawnEvent?: string, nameTag?: string): MCFunctionAST.RideCommand {
        return MCFunctionAST.createRideCommand(action, actor, mount, entityType,
            teleportRule, fillType, rideRule, spawnEvent, nameTag);
    }
    export function createDialogueCommand(action: MCFunctionAST.DialogueAction,
        npc: MCFunctionAST.PlayerTarget, player?: MCFunctionAST.PlayerTarget,
        sceneName?: string): MCFunctionAST.DialogueCommand {
        return MCFunctionAST.createDialogueCommand(action, npc, player, sceneName);
    }
    export function createPlayAnimationCommand(target: MCFunctionAST.PlayerTarget,
        animationId: string, nextState?: string, blendOutTime?: number,
        stopExpression?: string, controllerId?: string): MCFunctionAST.PlayAnimationCommand {
        return MCFunctionAST.createPlayAnimationCommand(target, animationId,
            nextState, blendOutTime, stopExpression, controllerId);
    }
    export function createFogCommand(target: MCFunctionAST.PlayerTarget,
        action: MCFunctionAST.FogAction, userProvidedId: string,
        fogId?: string): MCFunctionAST.FogCommand {
        return MCFunctionAST.createFogCommand(target, action, userProvidedId, fogId);
    }

    /** B3/C1 keep both the named target and Selector AST intact. */
    export function createDamageCommand(target: MCFunctionAST.PlayerTarget,
        amount: number, cause?: string, damager?: MCFunctionAST.PlayerTarget,
        action?: MCFunctionAST.DamageAction): MCFunctionAST.DamageCommand {
        return MCFunctionAST.createDamageCommand(target, amount, cause, damager, action);
    }
    export function createEventCommand(target: MCFunctionAST.PlayerTarget,
        eventId: string, ownerEntityId?: string): MCFunctionAST.EventCommand {
        return MCFunctionAST.createEventCommand(target, eventId, ownerEntityId);
    }
    export function createControlSchemeCommand(target: MCFunctionAST.PlayerTarget,
        action: MCFunctionAST.ControlSchemeAction,
        scheme?: MCFunctionAST.ControlSchemeType): MCFunctionAST.ControlSchemeCommand {
        return MCFunctionAST.createControlSchemeCommand(target, action, scheme);
    }
    export function createAimAssistCommand(target: MCFunctionAST.PlayerTarget,
        action: MCFunctionAST.AimAssistAction, xAngle?: number, yAngle?: number,
        maxDistance?: number, targetMode?: MCFunctionAST.AimAssistTargetMode,
        presetId?: string): MCFunctionAST.AimAssistCommand {
        return MCFunctionAST.createAimAssistCommand(target, action, xAngle, yAngle,
            maxDistance, targetMode, presetId);
    }

    /** A8 spawn commands reuse the common target and position ASTs. */
    export function createSpawnPointCommand(mode: MCFunctionAST.SpawnPointMode,
        target?: MCFunctionAST.PlayerTarget,
        position?: MCFunctionAST.Position): MCFunctionAST.SpawnPointCommand {
        return MCFunctionAST.createSpawnPointCommand(mode, target, position);
    }

    export function createSetWorldSpawnCommand(mode: MCFunctionAST.SetWorldSpawnMode,
        position?: MCFunctionAST.Position): MCFunctionAST.SetWorldSpawnCommand {
        return MCFunctionAST.createSetWorldSpawnCommand(mode, position);
    }

    export function createClearSpawnPointCommand(mode: MCFunctionAST.ClearSpawnPointMode,
        target?: MCFunctionAST.PlayerTarget): MCFunctionAST.ClearSpawnPointCommand {
        return MCFunctionAST.createClearSpawnPointCommand(mode, target);
    }

    /** Bind a typed CAMERA action to the selected player(s), using existing
     * AST constructors rather than copying every optional field by hand.
     * This prevents future properties from silently disappearing in the adapter.
     * Unsupported/missing reporters produce an invalid AST for the validator.
     */
    export function createCameraFromAction(target: MCFunctionAST.Selector,
        action: MCFunctionAST.CameraCommand): MCFunctionAST.CameraCommand {
        if (!action) return { kind: MCFunctionAST.CommandKind.Camera,
            action: <MCFunctionAST.CameraAction>-1, target: target };

        if (action.action == MCFunctionAST.CameraAction.Set) {
            let node = MCFunctionAST.createCameraSetUnifiedCommand(target, action.presetId,
                action.ease, action.position, action.rotation, action.facing,
                action.useDefault, action.viewOffset, action.entityOffset);
            node.setOptionSequence = action.setOptionSequence;
            return node;
        }
        if (action.action == MCFunctionAST.CameraAction.Clear) {
            return MCFunctionAST.createCameraClearCommand(target);
        }
        if (action.action == MCFunctionAST.CameraAction.Fade) {
            return MCFunctionAST.createCameraFadeCommand(target, action.fadeTime, action.fadeColor);
        }
        if (action.action == MCFunctionAST.CameraAction.Attach ||
            action.action == MCFunctionAST.CameraAction.Detach ||
            action.action == MCFunctionAST.CameraAction.TargetEntity ||
            action.action == MCFunctionAST.CameraAction.RemoveTarget) {
            return MCFunctionAST.createCameraEntityCommand(action.action,
                target, action.entityTarget, action.targetCenterOffset);
        }
        if (action.action == MCFunctionAST.CameraAction.FovSet ||
            action.action == MCFunctionAST.CameraAction.FovClear) {
            return MCFunctionAST.createCameraFovCommand(action.action,
                target, action.fovValue, action.ease);
        }
        if (action.action == MCFunctionAST.CameraAction.PlaySpline) {
            return MCFunctionAST.createCameraSplineCommand(target, action.splineName);
        }
        return { kind: MCFunctionAST.CommandKind.Camera,
            action: action.action, target: target };
    }

    /** CAMERA blocks reuse the common Selector and canonical AST. */
    export function createCameraSetCommand(
        target: MCFunctionAST.Selector, presetId: string
    ): MCFunctionAST.CameraCommand {
        return MCFunctionAST.createCameraSetCommand(target, presetId);
    }

    export function createCameraSetAdvancedCommand(
        target: MCFunctionAST.Selector, presetId: string,
        position?: MCFunctionAST.Position, rotation?: MCFunctionAST.Rotation
    ): MCFunctionAST.CameraCommand {
        return MCFunctionAST.createCameraSetAdvancedCommand(target, presetId, position, rotation);
    }

    export function createCameraSetOptionsCommand(target: MCFunctionAST.Selector, presetId: string,
        position?: MCFunctionAST.Position, rotation?: MCFunctionAST.Rotation,
        facing?: MCFunctionAST.Facing, ease?: MCFunctionAST.CameraEase,
        useDefault?: boolean): MCFunctionAST.CameraCommand {
        return MCFunctionAST.createCameraSetOptionsCommand(target, presetId, position, rotation, facing, ease, useDefault);
    }
    export function createCameraSetUnifiedCommand(target: MCFunctionAST.Selector, presetId: string,
        ease?: MCFunctionAST.CameraEase, position?: MCFunctionAST.Position,
        rotation?: MCFunctionAST.Rotation, facing?: MCFunctionAST.Facing,
        useDefault?: boolean, viewOffset?: MCFunctionAST.CameraOffset2,
        entityOffset?: MCFunctionAST.CameraOffset3): MCFunctionAST.CameraCommand {
        return MCFunctionAST.createCameraSetUnifiedCommand(target, presetId, ease, position,
            rotation, facing, useDefault, viewOffset, entityOffset);
    }
    export function createCameraEntityCommand(action: MCFunctionAST.CameraAction,
        target: MCFunctionAST.Selector, entity?: MCFunctionAST.Selector,
        offset?: MCFunctionAST.CameraOffset3): MCFunctionAST.CameraCommand {
        return MCFunctionAST.createCameraEntityCommand(action, target, entity, offset);
    }
    export function createCameraFovCommand(action: MCFunctionAST.CameraAction,
        target: MCFunctionAST.Selector, value?: number,
        ease?: MCFunctionAST.CameraEase): MCFunctionAST.CameraCommand {
        return MCFunctionAST.createCameraFovCommand(action, target, value, ease);
    }
    export function createCameraFadeCommand(target: MCFunctionAST.Selector,
        time?: MCFunctionAST.CameraFadeTime, color?: MCFunctionAST.CameraFadeColor): MCFunctionAST.CameraCommand {
        return MCFunctionAST.createCameraFadeCommand(target, time, color);
    }

    export function createCameraClearCommand(
        target: MCFunctionAST.Selector
    ): MCFunctionAST.CameraCommand {
        return MCFunctionAST.createCameraClearCommand(target);
    }

/** Structured CAMERASHAKE blocks: reuse the common Selector AST. */
    export function createCameraShakeAddCommand(
        target: MCFunctionAST.Selector,
        intensity?: number,
        seconds?: number,
        shakeType?: MCFunctionAST.CameraShakeType
    ): MCFunctionAST.CameraShakeCommand {
        return MCFunctionAST.createCameraShakeAddCommand(target, intensity, seconds, shakeType);
    }

    export function createCameraShakeStopCommand(
        target?: MCFunctionAST.Selector
    ): MCFunctionAST.CameraShakeCommand {
        return MCFunctionAST.createCameraShakeStopCommand(target);
    }

    /** Simple structured blocks use the common AST and Selector. */
    export function createTellCommand(target: MCFunctionAST.Selector, message: string,
        alias?: MCFunctionAST.TellAlias): MCFunctionAST.TellCommand {
        return MCFunctionAST.createTellCommand(target, message, alias);
    }
    export function createTimeCommand(action: MCFunctionAST.TimeAction, preset?: MCFunctionAST.TimePreset,
        ticks?: number, queryKind?: MCFunctionAST.TimeQueryKind): MCFunctionAST.TimeCommand {
        return MCFunctionAST.createTimeCommand(action, preset, ticks, queryKind);
    }
    export function createWeatherCommand(weather: MCFunctionAST.WeatherType,
        duration?: number): MCFunctionAST.WeatherCommand {
        return MCFunctionAST.createWeatherCommand(weather, duration);
    }
    export function createWeatherQueryCommand(): MCFunctionAST.CommandNode {
        return { kind: MCFunctionAST.CommandKind.WeatherQuery };
    }
    export function createDifficultyCommand(difficulty: MCFunctionAST.DifficultyType): MCFunctionAST.DifficultyCommand {
        return MCFunctionAST.createDifficultyCommand(difficulty);
    }
    export function createHudCommand(target: MCFunctionAST.Selector, visibility: MCFunctionAST.HudVisibility,
        element?: MCFunctionAST.HudElement): MCFunctionAST.HudCommand {
        return MCFunctionAST.createHudCommand(target, visibility, element);
    }
    export function createInputPermissionCommand(target: MCFunctionAST.Selector,
        permission: MCFunctionAST.InputPermissionType,
        state: MCFunctionAST.InputPermissionState): MCFunctionAST.InputPermissionCommand {
        return MCFunctionAST.createInputPermissionCommand(target, permission, state);
    }

    export function createInputPermissionQueryCommand(target: MCFunctionFields.SelectorValue,
        permission: Command.InputPermissionChoice, state?: Command.InputStateChoice): MCFunctionAST.InputPermissionCommand {
        return MCFunctionAST.createInputPermissionQueryCommand(
            target ? target.selector : undefined, <MCFunctionAST.InputPermissionType><number>permission,
            state === undefined ? undefined : <MCFunctionAST.InputPermissionState><number>state);
    }

    export function createEnchantCommand(
        target: MCFunctionAST.Selector,
        idKind: MCFunctionAST.EnchantmentIdKind,
        enchantmentName?: string,
        enchantmentNumber?: number,
        level?: number
    ): MCFunctionAST.EnchantCommand {
        return MCFunctionAST.createEnchantCommand(
            target, idKind, enchantmentName, enchantmentNumber, level);
    }

    export function createGameRuleCommand(
        action: MCFunctionAST.GameRuleAction, ruleId?: string,
        booleanValue?: boolean, integerValue?: number, enumValue?: string
    ): MCFunctionAST.GameRuleCommand {
        return MCFunctionAST.createGameRuleCommand(action, ruleId, booleanValue, integerValue, enumValue);
    }

    export function createRawCommand(text: string): MCFunctionAST.RawCommand {
        return MCFunctionAST.createRawCommand(text);
    }

    /** Reuse the Particle ID and optional Position input types. */
    export function createParticleCommand(
        particleId: string,
        position?: MCFunctionAST.Position
    ): MCFunctionAST.ParticleCommand {
        return MCFunctionAST.createParticleCommand(particleId, position);
    }

    export function createPlaySoundCommand(
        soundId: string, target?: MCFunctionAST.Selector,
        position?: MCFunctionAST.Position, volume?: number,
        pitch?: number, minimumVolume?: number
    ): MCFunctionAST.PlaySoundCommand {
        return MCFunctionAST.createPlaySoundCommand(soundId, target, position, volume, pitch, minimumVolume);
    }

    export function createStopSoundCommand(
        target: MCFunctionAST.Selector, soundId?: string
    ): MCFunctionAST.StopSoundCommand {
        return MCFunctionAST.createStopSoundCommand(target, soundId);
    }

    export function createMusicCommand(
        action: MCFunctionAST.MusicAction, trackId?: string,
        volume?: number, fadeSeconds?: number,
        repeatMode?: MCFunctionAST.MusicRepeatMode
    ): MCFunctionAST.MusicCommand {
        return MCFunctionAST.createMusicCommand(action, trackId, volume, fadeSeconds, repeatMode);
    }

    export function createSayCommand(message: string): MCFunctionAST.SayCommand {
        return MCFunctionAST.createSayCommand(message);
    }

    export function createMcFunctionCommand(functionId: string): MCFunctionAST.McFunctionCommand {
        return MCFunctionAST.createMcFunctionCommand(functionId);
    }


    export function createGiveCommand(
        target: MCFunctionAST.Selector,
        itemId: string,
        amount?: number,
        data?: number,
        components?: MCFunctionAST.ItemCommandComponents
    ): MCFunctionAST.GiveCommand {
        return MCFunctionAST.createGiveCommand(
            target, MCFunctionMakeCodeNativePilot.makeGiveStack(itemId, amount, data, components)
        );
    }

    // Compatibility helper for older call sites.
    export function createGiveCommandWithComponents(
        target: MCFunctionAST.Selector,
        itemId: string,
        amount: number,
        data: number,
        components: MCFunctionAST.ItemCommandComponents
    ): MCFunctionAST.GiveCommand {
        return createGiveCommand(target, itemId, amount, data, components);
    }


    export function createSummonSimpleCommand(
        entityId: string,
        nameTag?: string,
        spawnPosition?: MCFunctionAST.Position
    ): MCFunctionAST.SummonCommand {
        return MCFunctionAST.createSummonSimpleCommand(
            entityId, nameTag, spawnPosition
        );
    }

    export function createSummonAdvancedCommand(
        entityId: string,
        spawnPosition: MCFunctionAST.Position,
        orientation?: MCFunctionAST.SummonOrientation,
        spawnEvent?: string,
        nameTag?: string
    ): MCFunctionAST.SummonCommand {
        return MCFunctionAST.createSummonAdvancedCommand(
            entityId, spawnPosition, orientation, spawnEvent, nameTag
        );
    }

    /** Unified EFFECT Block Adapter -> AST path. */
    export function createEffectCommand(
        target: MCFunctionAST.Selector,
        mode: MCFunctionAST.EffectMode,
        effectId?: string,
        durationMode?: MCFunctionAST.EffectDurationMode,
        seconds?: number,
        amplifier?: number,
        hideParticles?: boolean
    ): MCFunctionAST.EffectCommand {
        return MCFunctionAST.createEffectCommand(
            target,
            mode,
            effectId,
            durationMode,
            seconds,
            amplifier,
            hideParticles
        );
    }

    /** Legacy adapter helper retained for internal/source compatibility. */
    export function createEffectAddCommand(
        target: MCFunctionAST.Selector,
        effectId: string,
        seconds: number,
        amplifier: number,
        hideParticles: boolean
    ): MCFunctionAST.EffectCommand {
        return MCFunctionAST.createEffectAddCommand(
            target, effectId, seconds, amplifier, hideParticles
        );
    }

    /** Legacy adapter helper retained for internal/source compatibility. */
    export function createEffectInfiniteCommand(
        target: MCFunctionAST.Selector,
        effectId: string,
        amplifier: number,
        hideParticles: boolean
    ): MCFunctionAST.EffectCommand {
        return MCFunctionAST.createEffectInfiniteCommand(
            target, effectId, amplifier, hideParticles
        );
    }

    /** Legacy adapter helper retained for internal/source compatibility. */
    export function createEffectClearAllCommand(
        target: MCFunctionAST.Selector
    ): MCFunctionAST.EffectCommand {
        return MCFunctionAST.createEffectClearAllCommand(target);
    }

    /** Legacy adapter helper retained for internal/source compatibility. */
    export function createEffectClearSpecificCommand(
        target: MCFunctionAST.Selector,
        effectId: string
    ): MCFunctionAST.EffectCommand {
        return MCFunctionAST.createEffectClearSpecificCommand(target, effectId);
    }


    export function createTeleportCommand(
        target: MCFunctionAST.Selector,
        destination: MCFunctionAST.TeleportDestination,
        orientation?: MCFunctionAST.TeleportOrientation,
        checkForBlocks?: boolean
    ): MCFunctionAST.TeleportCommand {
        return MCFunctionAST.createTeleportCommand(
            target, destination, orientation, checkForBlocks
        );
    }

    /** Shared named-player / selector target, preserving canonical TP AST. */
    export function createTeleportReferenceCommand(
        target: MCFunctionAST.PlayerTarget,
        destination: MCFunctionAST.TeleportDestination,
        orientation?: MCFunctionAST.TeleportOrientation,
        checkForBlocks?: boolean
    ): MCFunctionAST.TeleportCommand {
        return MCFunctionAST.createTeleportReferenceCommand(
            target, destination, orientation, checkForBlocks
        );
    }

    export function createTeleportSelfCommand(
        destination: MCFunctionAST.TeleportDestination,
        orientation?: MCFunctionAST.TeleportOrientation,
        checkForBlocks?: boolean
    ): MCFunctionAST.TeleportCommand {
        return MCFunctionAST.createTeleportSelfCommand(
            destination, orientation, checkForBlocks
        );
    }

    export function createTeleportToPositionCommand(
        target: MCFunctionAST.Selector,
        destination: MCFunctionAST.Position,
        checkForBlocks: boolean
    ): MCFunctionAST.TeleportCommand {
        return MCFunctionAST.createTeleportToPositionCommand(
            target, destination, checkForBlocks
        );
    }

    export function createTeleportToEntityCommand(
        target: MCFunctionAST.Selector,
        destination: MCFunctionAST.Selector,
        checkForBlocks: boolean
    ): MCFunctionAST.TeleportCommand {
        return MCFunctionAST.createTeleportToEntityCommand(
            target, destination, checkForBlocks
        );
    }

    export function createTeleportWithRotationCommand(
        target: MCFunctionAST.Selector,
        destination: MCFunctionAST.Position,
        rotation: MCFunctionAST.Rotation,
        checkForBlocks: boolean
    ): MCFunctionAST.TeleportCommand {
        return MCFunctionAST.createTeleportWithRotationCommand(
            target, destination, rotation, checkForBlocks
        );
    }

    export function createTeleportFacingPositionCommand(
        target: MCFunctionAST.Selector,
        destination: MCFunctionAST.Position,
        facingPosition: MCFunctionAST.Position,
        checkForBlocks: boolean
    ): MCFunctionAST.TeleportCommand {
        return MCFunctionAST.createTeleportFacingPositionCommand(
            target, destination, facingPosition, checkForBlocks
        );
    }

    export function createTeleportFacingEntityCommand(
        target: MCFunctionAST.Selector,
        destination: MCFunctionAST.Position,
        facingEntity: MCFunctionAST.Selector,
        checkForBlocks: boolean
    ): MCFunctionAST.TeleportCommand {
        return MCFunctionAST.createTeleportFacingEntityCommand(
            target, destination, facingEntity, checkForBlocks
        );
    }

    export function createTagCommand(
        target: MCFunctionAST.Selector,
        action: MCFunctionAST.TagActionKind,
        name?: string
    ): MCFunctionAST.TagCommand {
        return MCFunctionAST.createTagCommand(target, action, name);
    }

    export function createGameModeCommand(
        gameMode: MCFunctionAST.GameMode,
        target?: MCFunctionAST.Selector
    ): MCFunctionAST.GameModeCommand {
        return MCFunctionAST.createGameModeCommand(gameMode, target);
    }

    export function createKillCommand(
        target?: MCFunctionAST.Selector
    ): MCFunctionAST.KillCommand {
        return MCFunctionAST.createKillCommand(target);
    }

    export function createClearCommand(
        target?: MCFunctionAST.Selector,
        itemId?: string,
        data?: number,
        maxCount?: number
    ): MCFunctionAST.ClearCommand {
        return MCFunctionAST.createClearCommand(
            target, itemId, data, maxCount
        );
    }

    export function createSetBlockCommand(
        position: MCFunctionAST.Position,
        blockId: string,
        blockStates?: MCFunctionAST.BlockStates,
        mode?: MCFunctionAST.SetBlockMode
    ): MCFunctionAST.SetBlockCommand {
        return MCFunctionAST.createSetBlockCommand(
            position, blockId, blockStates, mode
        );
    }

    export function createFillCommand(
        from: MCFunctionAST.Position,
        to: MCFunctionAST.Position,
        blockId: string,
        blockStates?: MCFunctionAST.BlockStates,
        mode?: MCFunctionAST.FillMode,
        replaceBlockId?: string,
        replaceBlockStates?: MCFunctionAST.BlockStates
    ): MCFunctionAST.FillCommand {
        return MCFunctionAST.createFillCommand(
            from, to, blockId, blockStates, mode, replaceBlockId, replaceBlockStates
        );
    }

    export function createCloneCommand(
        begin: MCFunctionAST.Position,
        end: MCFunctionAST.Position,
        destination: MCFunctionAST.Position,
        maskKind?: MCFunctionAST.CloneMaskKind,
        cloneMode?: MCFunctionAST.CloneMode,
        filterBlockId?: string,
        filterBlockStates?: MCFunctionAST.BlockStates
    ): MCFunctionAST.CloneCommand {
        return MCFunctionAST.createCloneCommand(
            begin, end, destination, maskKind, cloneMode, filterBlockId, filterBlockStates
        );
    }

}
