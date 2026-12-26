/** AUTO-GENERATED reporters from registry/source/bedrock/fogs.json. */
//% groups='["Direct Input","Air + Water","Water Only","Air + Water + Weather","Lava Included","Powder Snow"]'
namespace MCFunctionFogLibrary {
    /** Registry: Fog minecraft:fog_default. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water, lava, lava_resistance; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Lava Included" weight=90
    //% blockId=mcfunction_fog_builtin_default
    //% block="fog minecraft:fog_default"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water, lava, lava_resistance; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDefault(): FogValue { return new FogValue("minecraft:fog_default"); }
    /** Registry: Fog minecraft:fog_plains. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=89
    //% blockId=mcfunction_fog_builtin_plains
    //% block="fog minecraft:fog_plains"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogPlains(): FogValue { return new FogValue("minecraft:fog_plains"); }
    /** Registry: Fog minecraft:fog_desert. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=88
    //% blockId=mcfunction_fog_builtin_desert
    //% block="fog minecraft:fog_desert"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDesert(): FogValue { return new FogValue("minecraft:fog_desert"); }
    /** Registry: Fog minecraft:fog_bamboo_jungle. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=87
    //% blockId=mcfunction_fog_builtin_bamboo_jungle
    //% block="fog minecraft:fog_bamboo_jungle"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogBambooJungle(): FogValue { return new FogValue("minecraft:fog_bamboo_jungle"); }
    /** Registry: Fog minecraft:fog_bamboo_jungle_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=86
    //% blockId=mcfunction_fog_builtin_bamboo_jungle_hills
    //% block="fog minecraft:fog_bamboo_jungle_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogBambooJungleHills(): FogValue { return new FogValue("minecraft:fog_bamboo_jungle_hills"); }
    /** Registry: Fog minecraft:fog_basalt_deltas. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water + Weather" weight=85
    //% blockId=mcfunction_fog_builtin_basalt_deltas
    //% block="fog minecraft:fog_basalt_deltas"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogBasaltDeltas(): FogValue { return new FogValue("minecraft:fog_basalt_deltas"); }
    /** Registry: Fog minecraft:fog_beach. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=84
    //% blockId=mcfunction_fog_builtin_beach
    //% block="fog minecraft:fog_beach"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogBeach(): FogValue { return new FogValue("minecraft:fog_beach"); }
    /** Registry: Fog minecraft:fog_birch_forest. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=83
    //% blockId=mcfunction_fog_builtin_birch_forest
    //% block="fog minecraft:fog_birch_forest"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogBirchForest(): FogValue { return new FogValue("minecraft:fog_birch_forest"); }
    /** Registry: Fog minecraft:fog_birch_forest_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=82
    //% blockId=mcfunction_fog_builtin_birch_forest_hills
    //% block="fog minecraft:fog_birch_forest_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogBirchForestHills(): FogValue { return new FogValue("minecraft:fog_birch_forest_hills"); }
    /** Registry: Fog minecraft:fog_cherry_grove. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=81
    //% blockId=mcfunction_fog_builtin_cherry_grove
    //% block="fog minecraft:fog_cherry_grove"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogCherryGrove(): FogValue { return new FogValue("minecraft:fog_cherry_grove"); }
    /** Registry: Fog minecraft:fog_cold_beach. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=80
    //% blockId=mcfunction_fog_builtin_cold_beach
    //% block="fog minecraft:fog_cold_beach"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogColdBeach(): FogValue { return new FogValue("minecraft:fog_cold_beach"); }
    /** Registry: Fog minecraft:fog_cold_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=79
    //% blockId=mcfunction_fog_builtin_cold_ocean
    //% block="fog minecraft:fog_cold_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogColdOcean(): FogValue { return new FogValue("minecraft:fog_cold_ocean"); }
    /** Registry: Fog minecraft:fog_cold_taiga. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=78
    //% blockId=mcfunction_fog_builtin_cold_taiga
    //% block="fog minecraft:fog_cold_taiga"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogColdTaiga(): FogValue { return new FogValue("minecraft:fog_cold_taiga"); }
    /** Registry: Fog minecraft:fog_cold_taiga_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=77
    //% blockId=mcfunction_fog_builtin_cold_taiga_hills
    //% block="fog minecraft:fog_cold_taiga_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogColdTaigaHills(): FogValue { return new FogValue("minecraft:fog_cold_taiga_hills"); }
    /** Registry: Fog minecraft:fog_cold_taiga_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=76
    //% blockId=mcfunction_fog_builtin_cold_taiga_mutated
    //% block="fog minecraft:fog_cold_taiga_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogColdTaigaMutated(): FogValue { return new FogValue("minecraft:fog_cold_taiga_mutated"); }
    /** Registry: Fog minecraft:fog_crimson_forest. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water + Weather" weight=75
    //% blockId=mcfunction_fog_builtin_crimson_forest
    //% block="fog minecraft:fog_crimson_forest"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogCrimsonForest(): FogValue { return new FogValue("minecraft:fog_crimson_forest"); }
    /** Registry: Fog minecraft:fog_dappled_forest. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=74
    //% blockId=mcfunction_fog_builtin_dappled_forest
    //% block="fog minecraft:fog_dappled_forest"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDappledForest(): FogValue { return new FogValue("minecraft:fog_dappled_forest"); }
    /** Registry: Fog minecraft:fog_deep_cold_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=73
    //% blockId=mcfunction_fog_builtin_deep_cold_ocean
    //% block="fog minecraft:fog_deep_cold_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDeepColdOcean(): FogValue { return new FogValue("minecraft:fog_deep_cold_ocean"); }
    /** Registry: Fog minecraft:fog_deep_frozen_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=72
    //% blockId=mcfunction_fog_builtin_deep_frozen_ocean
    //% block="fog minecraft:fog_deep_frozen_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDeepFrozenOcean(): FogValue { return new FogValue("minecraft:fog_deep_frozen_ocean"); }
    /** Registry: Fog minecraft:fog_deep_lukewarm_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=71
    //% blockId=mcfunction_fog_builtin_deep_lukewarm_ocean
    //% block="fog minecraft:fog_deep_lukewarm_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDeepLukewarmOcean(): FogValue { return new FogValue("minecraft:fog_deep_lukewarm_ocean"); }
    /** Registry: Fog minecraft:fog_deep_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=70
    //% blockId=mcfunction_fog_builtin_deep_ocean
    //% block="fog minecraft:fog_deep_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDeepOcean(): FogValue { return new FogValue("minecraft:fog_deep_ocean"); }
    /** Registry: Fog minecraft:fog_deep_warm_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=69
    //% blockId=mcfunction_fog_builtin_deep_warm_ocean
    //% block="fog minecraft:fog_deep_warm_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDeepWarmOcean(): FogValue { return new FogValue("minecraft:fog_deep_warm_ocean"); }
    /** Registry: Fog minecraft:fog_desert_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=68
    //% blockId=mcfunction_fog_builtin_desert_hills
    //% block="fog minecraft:fog_desert_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDesertHills(): FogValue { return new FogValue("minecraft:fog_desert_hills"); }
    /** Registry: Fog minecraft:fog_dry. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water, lava, lava_resistance; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Lava Included" weight=67
    //% blockId=mcfunction_fog_builtin_dry
    //% block="fog minecraft:fog_dry"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water, lava, lava_resistance; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogDry(): FogValue { return new FogValue("minecraft:fog_dry"); }
    /** Registry: Fog minecraft:fog_extreme_hills_edge. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=66
    //% blockId=mcfunction_fog_builtin_extreme_hills_edge
    //% block="fog minecraft:fog_extreme_hills_edge"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogExtremeHillsEdge(): FogValue { return new FogValue("minecraft:fog_extreme_hills_edge"); }
    /** Registry: Fog minecraft:fog_extreme_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=65
    //% blockId=mcfunction_fog_builtin_extreme_hills
    //% block="fog minecraft:fog_extreme_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogExtremeHills(): FogValue { return new FogValue("minecraft:fog_extreme_hills"); }
    /** Registry: Fog minecraft:fog_extreme_hills_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=64
    //% blockId=mcfunction_fog_builtin_extreme_hills_mutated
    //% block="fog minecraft:fog_extreme_hills_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogExtremeHillsMutated(): FogValue { return new FogValue("minecraft:fog_extreme_hills_mutated"); }
    /** Registry: Fog minecraft:fog_extreme_hills_plus_trees. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=63
    //% blockId=mcfunction_fog_builtin_extreme_hills_plus_trees
    //% block="fog minecraft:fog_extreme_hills_plus_trees"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogExtremeHillsPlusTrees(): FogValue { return new FogValue("minecraft:fog_extreme_hills_plus_trees"); }
    /** Registry: Fog minecraft:fog_extreme_hills_plus_trees_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=62
    //% blockId=mcfunction_fog_builtin_extreme_hills_plus_trees_mutated
    //% block="fog minecraft:fog_extreme_hills_plus_trees_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogExtremeHillsPlusTreesMutated(): FogValue { return new FogValue("minecraft:fog_extreme_hills_plus_trees_mutated"); }
    /** Registry: Fog minecraft:fog_flower_forest. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=61
    //% blockId=mcfunction_fog_builtin_flower_forest
    //% block="fog minecraft:fog_flower_forest"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogFlowerForest(): FogValue { return new FogValue("minecraft:fog_flower_forest"); }
    /** Registry: Fog minecraft:fog_forest. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=60
    //% blockId=mcfunction_fog_builtin_forest
    //% block="fog minecraft:fog_forest"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogForest(): FogValue { return new FogValue("minecraft:fog_forest"); }
    /** Registry: Fog minecraft:fog_forest_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=59
    //% blockId=mcfunction_fog_builtin_forest_hills
    //% block="fog minecraft:fog_forest_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogForestHills(): FogValue { return new FogValue("minecraft:fog_forest_hills"); }
    /** Registry: Fog minecraft:fog_frozen_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=58
    //% blockId=mcfunction_fog_builtin_frozen_ocean
    //% block="fog minecraft:fog_frozen_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogFrozenOcean(): FogValue { return new FogValue("minecraft:fog_frozen_ocean"); }
    /** Registry: Fog minecraft:fog_frozen_river. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=57
    //% blockId=mcfunction_fog_builtin_frozen_river
    //% block="fog minecraft:fog_frozen_river"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogFrozenRiver(): FogValue { return new FogValue("minecraft:fog_frozen_river"); }
    /** Registry: Fog minecraft:fog_hell. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water + Weather" weight=56
    //% blockId=mcfunction_fog_builtin_hell
    //% block="fog minecraft:fog_hell"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogHell(): FogValue { return new FogValue("minecraft:fog_hell"); }
    /** Registry: Fog minecraft:fog_humid. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water, lava, lava_resistance; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Lava Included" weight=55
    //% blockId=mcfunction_fog_builtin_humid
    //% block="fog minecraft:fog_humid"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water, lava, lava_resistance; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogHumid(): FogValue { return new FogValue("minecraft:fog_humid"); }
    /** Registry: Fog minecraft:fog_ice_mountains. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=54
    //% blockId=mcfunction_fog_builtin_ice_mountains
    //% block="fog minecraft:fog_ice_mountains"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogIceMountains(): FogValue { return new FogValue("minecraft:fog_ice_mountains"); }
    /** Registry: Fog minecraft:fog_ice_plains. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=53
    //% blockId=mcfunction_fog_builtin_ice_plains
    //% block="fog minecraft:fog_ice_plains"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogIcePlains(): FogValue { return new FogValue("minecraft:fog_ice_plains"); }
    /** Registry: Fog minecraft:fog_ice_plains_spikes. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=52
    //% blockId=mcfunction_fog_builtin_ice_plains_spikes
    //% block="fog minecraft:fog_ice_plains_spikes"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogIcePlainsSpikes(): FogValue { return new FogValue("minecraft:fog_ice_plains_spikes"); }
    /** Registry: Fog minecraft:fog_jungle_edge. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=51
    //% blockId=mcfunction_fog_builtin_jungle_edge
    //% block="fog minecraft:fog_jungle_edge"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogJungleEdge(): FogValue { return new FogValue("minecraft:fog_jungle_edge"); }
    /** Registry: Fog minecraft:fog_jungle. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_jungle
    //% block="fog minecraft:fog_jungle"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogJungle(): FogValue { return new FogValue("minecraft:fog_jungle"); }
    /** Registry: Fog minecraft:fog_jungle_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_jungle_hills
    //% block="fog minecraft:fog_jungle_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogJungleHills(): FogValue { return new FogValue("minecraft:fog_jungle_hills"); }
    /** Registry: Fog minecraft:fog_jungle_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_jungle_mutated
    //% block="fog minecraft:fog_jungle_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogJungleMutated(): FogValue { return new FogValue("minecraft:fog_jungle_mutated"); }
    /** Registry: Fog minecraft:fog_lukewarm_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_lukewarm_ocean
    //% block="fog minecraft:fog_lukewarm_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogLukewarmOcean(): FogValue { return new FogValue("minecraft:fog_lukewarm_ocean"); }
    /** Registry: Fog minecraft:fog_lush_caves. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water, lava, lava_resistance; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Lava Included" weight=50
    //% blockId=mcfunction_fog_builtin_lush_caves
    //% block="fog minecraft:fog_lush_caves"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water, lava, lava_resistance; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogLushCaves(): FogValue { return new FogValue("minecraft:fog_lush_caves"); }
    /** Registry: Fog minecraft:fog_mangrove_swamp. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mangrove_swamp
    //% block="fog minecraft:fog_mangrove_swamp"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMangroveSwamp(): FogValue { return new FogValue("minecraft:fog_mangrove_swamp"); }
    /** Registry: Fog minecraft:fog_mega_spruce_taiga. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_mega_spruce_taiga
    //% block="fog minecraft:fog_mega_spruce_taiga"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMegaSpruceTaiga(): FogValue { return new FogValue("minecraft:fog_mega_spruce_taiga"); }
    /** Registry: Fog minecraft:fog_mega_spruce_taiga_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_mega_spruce_taiga_mutated
    //% block="fog minecraft:fog_mega_spruce_taiga_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMegaSpruceTaigaMutated(): FogValue { return new FogValue("minecraft:fog_mega_spruce_taiga_mutated"); }
    /** Registry: Fog minecraft:fog_mega_taiga. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mega_taiga
    //% block="fog minecraft:fog_mega_taiga"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMegaTaiga(): FogValue { return new FogValue("minecraft:fog_mega_taiga"); }
    /** Registry: Fog minecraft:fog_mega_taiga_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mega_taiga_hills
    //% block="fog minecraft:fog_mega_taiga_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMegaTaigaHills(): FogValue { return new FogValue("minecraft:fog_mega_taiga_hills"); }
    /** Registry: Fog minecraft:fog_mega_taiga_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_mega_taiga_mutated
    //% block="fog minecraft:fog_mega_taiga_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMegaTaigaMutated(): FogValue { return new FogValue("minecraft:fog_mega_taiga_mutated"); }
    /** Registry: Fog minecraft:fog_mesa_bryce. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mesa_bryce
    //% block="fog minecraft:fog_mesa_bryce"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMesaBryce(): FogValue { return new FogValue("minecraft:fog_mesa_bryce"); }
    /** Registry: Fog minecraft:fog_mesa. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mesa
    //% block="fog minecraft:fog_mesa"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMesa(): FogValue { return new FogValue("minecraft:fog_mesa"); }
    /** Registry: Fog minecraft:fog_mesa_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_mesa_mutated
    //% block="fog minecraft:fog_mesa_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMesaMutated(): FogValue { return new FogValue("minecraft:fog_mesa_mutated"); }
    /** Registry: Fog minecraft:fog_mesa_plateau. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mesa_plateau
    //% block="fog minecraft:fog_mesa_plateau"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMesaPlateau(): FogValue { return new FogValue("minecraft:fog_mesa_plateau"); }
    /** Registry: Fog minecraft:fog_mesa_plateau_stone. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mesa_plateau_stone
    //% block="fog minecraft:fog_mesa_plateau_stone"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMesaPlateauStone(): FogValue { return new FogValue("minecraft:fog_mesa_plateau_stone"); }
    /** Registry: Fog minecraft:fog_mushroom_island. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mushroom_island
    //% block="fog minecraft:fog_mushroom_island"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMushroomIsland(): FogValue { return new FogValue("minecraft:fog_mushroom_island"); }
    /** Registry: Fog minecraft:fog_mushroom_island_shore. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_mushroom_island_shore
    //% block="fog minecraft:fog_mushroom_island_shore"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogMushroomIslandShore(): FogValue { return new FogValue("minecraft:fog_mushroom_island_shore"); }
    /** Registry: Fog minecraft:fog_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_ocean
    //% block="fog minecraft:fog_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogOcean(): FogValue { return new FogValue("minecraft:fog_ocean"); }
    /** Registry: Fog minecraft:fog_pale_garden. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water + Weather" weight=50
    //% blockId=mcfunction_fog_builtin_pale_garden
    //% block="fog minecraft:fog_pale_garden"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogPaleGarden(): FogValue { return new FogValue("minecraft:fog_pale_garden"); }
    /** Registry: Fog minecraft:fog_powder_snow. Fog ID for FOG PUSH. Mojang RP: distance powder_snow; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Powder Snow" weight=50
    //% blockId=mcfunction_fog_builtin_powder_snow
    //% block="fog minecraft:fog_powder_snow"
    //% tooltip="Mojang Vanilla RP; distance: powder_snow; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogPowderSnow(): FogValue { return new FogValue("minecraft:fog_powder_snow"); }
    /** Registry: Fog minecraft:fog_river. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_river
    //% block="fog minecraft:fog_river"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogRiver(): FogValue { return new FogValue("minecraft:fog_river"); }
    /** Registry: Fog minecraft:fog_roofed_forest. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_roofed_forest
    //% block="fog minecraft:fog_roofed_forest"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogRoofedForest(): FogValue { return new FogValue("minecraft:fog_roofed_forest"); }
    /** Registry: Fog minecraft:fog_roofed_forest_mutated. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water, lava, lava_resistance; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Lava Included" weight=50
    //% blockId=mcfunction_fog_builtin_roofed_forest_mutated
    //% block="fog minecraft:fog_roofed_forest_mutated"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water, lava, lava_resistance; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogRoofedForestMutated(): FogValue { return new FogValue("minecraft:fog_roofed_forest_mutated"); }
    /** Registry: Fog minecraft:fog_savanna. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_savanna
    //% block="fog minecraft:fog_savanna"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSavanna(): FogValue { return new FogValue("minecraft:fog_savanna"); }
    /** Registry: Fog minecraft:fog_savanna_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_savanna_mutated
    //% block="fog minecraft:fog_savanna_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSavannaMutated(): FogValue { return new FogValue("minecraft:fog_savanna_mutated"); }
    /** Registry: Fog minecraft:fog_savanna_plateau. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_savanna_plateau
    //% block="fog minecraft:fog_savanna_plateau"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSavannaPlateau(): FogValue { return new FogValue("minecraft:fog_savanna_plateau"); }
    /** Registry: Fog minecraft:fog_semi_humid. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water, lava, lava_resistance; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Lava Included" weight=50
    //% blockId=mcfunction_fog_builtin_semi_humid
    //% block="fog minecraft:fog_semi_humid"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water, lava, lava_resistance; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSemiHumid(): FogValue { return new FogValue("minecraft:fog_semi_humid"); }
    /** Registry: Fog minecraft:fog_soulsand_valley. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water + Weather" weight=50
    //% blockId=mcfunction_fog_builtin_soulsand_valley
    //% block="fog minecraft:fog_soulsand_valley"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSoulsandValley(): FogValue { return new FogValue("minecraft:fog_soulsand_valley"); }
    /** Registry: Fog minecraft:fog_stone_beach. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Water Only" weight=50
    //% blockId=mcfunction_fog_builtin_stone_beach
    //% block="fog minecraft:fog_stone_beach"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogStoneBeach(): FogValue { return new FogValue("minecraft:fog_stone_beach"); }
    /** Registry: Fog minecraft:fog_sulfur_caves. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water + Weather" weight=50
    //% blockId=mcfunction_fog_builtin_sulfur_caves
    //% block="fog minecraft:fog_sulfur_caves"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSulfurCaves(): FogValue { return new FogValue("minecraft:fog_sulfur_caves"); }
    /** Registry: Fog minecraft:fog_sunflower_plains. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_sunflower_plains
    //% block="fog minecraft:fog_sunflower_plains"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSunflowerPlains(): FogValue { return new FogValue("minecraft:fog_sunflower_plains"); }
    /** Registry: Fog minecraft:fog_swampland. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_swampland
    //% block="fog minecraft:fog_swampland"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSwampland(): FogValue { return new FogValue("minecraft:fog_swampland"); }
    /** Registry: Fog minecraft:fog_swampland_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_swampland_mutated
    //% block="fog minecraft:fog_swampland_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogSwamplandMutated(): FogValue { return new FogValue("minecraft:fog_swampland_mutated"); }
    /** Registry: Fog minecraft:fog_taiga. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_taiga
    //% block="fog minecraft:fog_taiga"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogTaiga(): FogValue { return new FogValue("minecraft:fog_taiga"); }
    /** Registry: Fog minecraft:fog_taiga_hills. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_taiga_hills
    //% block="fog minecraft:fog_taiga_hills"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogTaigaHills(): FogValue { return new FogValue("minecraft:fog_taiga_hills"); }
    /** Registry: Fog minecraft:fog_taiga_mutated. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_taiga_mutated
    //% block="fog minecraft:fog_taiga_mutated"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogTaigaMutated(): FogValue { return new FogValue("minecraft:fog_taiga_mutated"); }
    /** Registry: Fog minecraft:fog_the_end. Fog ID for FOG PUSH. Mojang RP: distance air, water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_the_end
    //% block="fog minecraft:fog_the_end"
    //% tooltip="Mojang Vanilla RP; distance: air, water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogTheEnd(): FogValue { return new FogValue("minecraft:fog_the_end"); }
    /** Registry: Fog minecraft:fog_warm_ocean. Fog ID for FOG PUSH. Mojang RP: distance water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water" weight=50
    //% blockId=mcfunction_fog_builtin_warm_ocean
    //% block="fog minecraft:fog_warm_ocean"
    //% tooltip="Mojang Vanilla RP; distance: water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogWarmOcean(): FogValue { return new FogValue("minecraft:fog_warm_ocean"); }
    /** Registry: Fog minecraft:fog_warped_forest. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water; volumetric density not specified; media coefficients not specified. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water + Weather" weight=50
    //% blockId=mcfunction_fog_builtin_warped_forest
    //% block="fog minecraft:fog_warped_forest"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water; volumetric density: none specified; media coefficients: none specified. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogWarpedForest(): FogValue { return new FogValue("minecraft:fog_warped_forest"); }
    /** Registry: Fog minecraft:fog_ice_caves. Fog ID for FOG PUSH. Mojang RP: distance air, weather, water; volumetric density air; media coefficients air. JSON fields only; other layers may supply missing types. Check Education version support. */
    //% subcategory="Fog IDs"
    //% blockNamespace=MCFunctionFixedIdLibrary
    //% group="Air + Water + Weather" weight=50
    //% blockId=mcfunction_fog_builtin_ice_caves
    //% block="fog minecraft:fog_ice_caves"
    //% tooltip="Mojang Vanilla RP; distance: air, weather, water; volumetric density: air; media coefficients: air. These are JSON fields, not proof of in-game rendering; missing types can inherit another fog layer."
    export function fogIceCaves(): FogValue { return new FogValue("minecraft:fog_ice_caves"); }
}
