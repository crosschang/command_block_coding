namespace MCFunctionFields {
    /**
     * Fixed Minecraft command boolean literal used by MakeCode dropdown fields.
     *
     * Use this for command grammar positions that accept only literal
     * `true` / `false`. An enum parameter renders as a fixed dropdown in
     * MakeCode, so variables and computed Boolean reporter blocks cannot be
     * plugged into the slot. AST/Core layers continue to use plain boolean.
     */
    export enum BooleanLiteral {
        //% block="false"
        False = 0,

        //% block="true"
        True = 1
    }

    export function booleanLiteralValue(value: BooleanLiteral): boolean {
        return value == BooleanLiteral.True;
    }
}

/**
 * Minimal direct-input value wrappers used by restored legacy fields.
 *
 * Important:
 * - No generated Registry library dependency.
 * - Custom namespace IDs remain allowed.
 * - Full Registry/search UI can be reintroduced later without changing AST.
 */
namespace MCFunctionFields {
    export class EntityValue {
        entityId: string;

        constructor(entityId: string) {
            this.entityId = entityId;
        }
    }

    /** Common EntityValue adapter used by Registry and direct-input blocks. */
    export function entity(entityId: string): EntityValue {
        return new EntityValue(entityId);
    }

    /** Read an entity ID from a typed reporter or a legacy string; keep omitted values omitted. */
    export function entityIdOf(value: string | EntityValue): string {
        if (typeof value === "string") return value;
        return value ? value.entityId : undefined;
    }

    /** Legacy direct entity ID shadow retained for saved projects. */
    //% blockId=mcfunction_entity_select
    //% block="$entityId"
    //% blockHidden=true
    //% entityId.defl="minecraft:zombie"
    export function entityInput(entityId: string): EntityValue {
        return entity(entityId);
    }

    export class ItemValue {
        itemId: string;

        constructor(itemId: string) {
            this.itemId = itemId;
        }
    }

    /** Internal ItemValue adapter. Registry lookup is intentionally not required. */
    export function item(itemId: string): ItemValue {
        return new ItemValue(itemId);
    }

    /** Legacy direct item ID shadow retained for saved projects. */
    //% blockId=mcfunction_item_id_text_shadow
    //% block="$itemId"
    //% blockHidden=true
    //% itemId.defl="minecraft:stone"
    export function itemIdTextShadow(itemId: string): string {
        return itemId;
    }
}


namespace MCFunctionFields {
    /** Minimal direct Block ID wrapper; no Registry dependency. */
    export class BlockValue {
        blockId: string;
        // Preserve the original native block-domain constant for GIVE conversion.
        nativeMakeCodeValue?: number;
        nativeState?: MCFunctionAST.BlockStateEntry;
        nativePlacementState?: boolean;

        constructor(blockId: string) {
            this.blockId = blockId;
        }
    }

    export function block(blockId: string): BlockValue {
        return new BlockValue(blockId);
    }

    /** Merge only the verified numeric variant. Explicit user state wins;
     * record a conflict without modifying the shared input state chain.
     * Matching (not placement) must distinguish all variant values.
     */
    export function blockStatesFor(
        block: BlockValue, states?: MCFunctionAST.BlockStates, matching?: boolean
    ): MCFunctionAST.BlockStates {
        if (!block || !block.nativeState) return states;
        let expected = block.nativeState;
        let explicitState: MCFunctionAST.BlockStateEntry = undefined;
        if (states) {
            for (let i = 0; i < states.entries.length; i++) {
                if (states.entries[i].key === expected.key) explicitState = states.entries[i];
            }
        }
        if (explicitState && explicitState.kind === expected.kind &&
            explicitState.numberValue === expected.numberValue) return states;
        if (!explicitState && !matching && !block.nativePlacementState) return states;

        let merged = MCFunctionAST.createBlockStates();
        if (states) {
            for (let i = 0; i < states.entries.length; i++) {
                MCFunctionAST.addBlockState(merged, states.entries[i]);
            }
        }
        if (explicitState) merged.nativeSelectionConflict = expected;
        else MCFunctionAST.addBlockState(merged, expected);
        return merged;
    }

    /** Components accept block IDs, not state predicates. Do not broaden a
     * particular variant into all states of the same block silently. */
    export function blockIdOnly(block: BlockValue): string {
        if (block.nativeState) {
            return "[CBX_NATIVE_BLOCK_STATE_REQUIRED " + block.blockId + "]";
        }
        return block.blockId;
    }
}

namespace MCFunctionFields {
    /** Effect command token, for example `speed` or `night_vision`. */
    export class EffectValue {
        effectId: string;

        constructor(effectId: string) {
            this.effectId = effectId;
        }
    }

    export function effect(effectId: string): EffectValue {
        return new EffectValue(effectId);
    }

    /** Namespaced particle identifier, for example `minecraft:basic_flame_particle`. */
    export class ParticleValue {
        particleId: string;

        constructor(particleId: string) {
            this.particleId = particleId;
        }
    }

    export function particle(particleId: string): ParticleValue {
        return new ParticleValue(particleId);
    }
}

/** Shared typed audio command inputs. */
namespace MCFunctionFields {
    export class SoundValue {
        soundId: string;
        constructor(soundId: string) { this.soundId = soundId; }
    }
    export function sound(soundId: string): SoundValue { return new SoundValue(soundId); }

    export class MusicTrackValue {
        trackId: string;
        constructor(trackId: string) { this.trackId = trackId; }
    }
    export function musicTrack(trackId: string): MusicTrackValue { return new MusicTrackValue(trackId); }
}
