/**
 * AUTO-GENERATED FILE. DO NOT EDIT BY HAND.
 *
 * Source: registry/source/bedrock/entities.json
 * Generator: tools/generate_registry.ps1
 *
 * Reporter block text includes the canonical value so MakeCode Toolbox Search
 * can find values without a second custom search UI.
 */

//% subcategories='["Farm Animals","Pets and Wildlife","Aquatic Creatures","Aquatic Monsters","Friendly and Utility Entities","Undead Monsters","Raid and Village Monsters","Nether and End Creatures","Other Monsters","Bosses and Warden","Players Villagers and NPCs","Vehicles and Transport","Projectiles and Effects","Education and Utility Objects","Other Entities"]'
namespace MCFunctionEntityLibrary {

    /** Registry: Entity minecraft:slime. Entity ID for SUMMON and type filters. Families: mob, monster, slime. Listed events: 6 (minecraft:become_aggressive, minecraft:become_calm, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Other Monsters"
    //% group="Registry"
    //% weight=90
    //% blockId=mcfunction_entitie_registry_minecraft_slime
    //% block="entity minecraft:slime"
    export function slime(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:slime");
    }

    /** Registry: Entity minecraft:tnt. Entity ID for SUMMON and type filters. Families: inanimate, tnt. Listed events: 1 (from_explosion). Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=89
    //% blockId=mcfunction_entitie_registry_minecraft_tnt
    //% block="entity minecraft:tnt"
    export function tnt(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:tnt");
    }

    /** Registry: Entity minecraft:camel. Entity ID for SUMMON and type filters. Families: camel, mob. Listed events: 12 (minecraft:ageable_grow_up, minecraft:camel_saddled, minecraft:camel_unsaddled …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=88
    //% blockId=mcfunction_entitie_registry_minecraft_camel
    //% block="entity minecraft:camel"
    export function camel(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:camel");
    }

    /** Registry: Entity minecraft:turtle. Entity ID for SUMMON and type filters. Families: aquatic, baby_turtle, mob, turtle. Listed events: 6 (minecraft:ageable_grow_up, minecraft:become_pregnant, minecraft:entity_born …). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=87
    //% blockId=mcfunction_entitie_registry_minecraft_turtle
    //% block="entity minecraft:turtle"
    export function turtle(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:turtle");
    }

    /** Registry: Entity minecraft:chicken. Entity ID for SUMMON and type filters. Families: chicken, mob. Listed events: 7 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=86
    //% blockId=mcfunction_entitie_registry_minecraft_chicken
    //% block="entity minecraft:chicken"
    export function chicken(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:chicken");
    }

    /** Registry: Entity minecraft:bee. Entity ID for SUMMON and type filters. Families: arthropod, bee, mob, pacified. Listed events: 24 (abort_sheltering, attacked, calmed_down …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=85
    //% blockId=mcfunction_entitie_registry_minecraft_bee
    //% block="entity minecraft:bee"
    export function bee(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:bee");
    }

    /** Registry: Entity minecraft:axolotl. Entity ID for SUMMON and type filters. Families: aquatic, axolotl, mob. Listed events: 10 (attack_cooldown_complete_event, dried_out, enter_water …). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=84
    //% blockId=mcfunction_entitie_registry_minecraft_axolotl
    //% block="entity minecraft:axolotl"
    export function axolotl(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:axolotl");
    }

    /** Registry: Entity minecraft:pig. Entity ID for SUMMON and type filters. Families: mob, pig. Listed events: 8 (become_zombie, minecraft:ageable_grow_up, minecraft:entity_born …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=83
    //% blockId=mcfunction_entitie_registry_minecraft_pig
    //% block="entity minecraft:pig"
    export function pig(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:pig");
    }

    /** Registry: Entity minecraft:hoglin. Entity ID for SUMMON and type filters. Families: hoglin, hoglin_adult, hoglin_baby, hoglin_huntable, mob. Listed events: 13 (attack_cooldown_complete_event, become_angry_event, become_calm_event …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=82
    //% blockId=mcfunction_entitie_registry_minecraft_hoglin
    //% block="entity minecraft:hoglin"
    export function hoglin(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:hoglin");
    }

    /** Registry: Entity minecraft:sniffer. Entity ID for SUMMON and type filters. Families: mob, sniffer. Listed events: 14 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=81
    //% blockId=mcfunction_entitie_registry_minecraft_sniffer
    //% block="entity minecraft:sniffer"
    export function sniffer(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:sniffer");
    }

    /** Registry: Entity minecraft:cat. Entity ID for SUMMON and type filters. Families: cat, mob. Listed events: 13 (minecraft:ageable_grow_up, minecraft:cat_gifted_owner, minecraft:entity_born …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=80
    //% blockId=mcfunction_entitie_registry_minecraft_cat
    //% block="entity minecraft:cat"
    export function cat(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:cat");
    }

    /** Registry: Entity minecraft:cow. Entity ID for SUMMON and type filters. Families: cow, mob. Listed events: 6 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=79
    //% blockId=mcfunction_entitie_registry_minecraft_cow
    //% block="entity minecraft:cow"
    export function cow(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:cow");
    }

    /** Registry: Entity minecraft:sheep. Entity ID for SUMMON and type filters. Families: mob, sheep. Listed events: 11 (minecraft:ageable_grow_up, minecraft:cold_color, minecraft:entity_born …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=78
    //% blockId=mcfunction_entitie_registry_minecraft_sheep
    //% block="entity minecraft:sheep"
    export function sheep(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:sheep");
    }

    /** Registry: Entity minecraft:armadillo. Entity ID for SUMMON and type filters. Families: armadillo, mob. Listed events: 12 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=77
    //% blockId=mcfunction_entitie_registry_minecraft_armadillo
    //% block="entity minecraft:armadillo"
    export function armadillo(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:armadillo");
    }

    /** Registry: Entity minecraft:wolf. Entity ID for SUMMON and type filters. Families: mob, wolf. Listed events: 25 (minecraft:ageable_grow_up, minecraft:ageable_set_baby, minecraft:become_angry …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=76
    //% blockId=mcfunction_entitie_registry_minecraft_wolf
    //% block="entity minecraft:wolf"
    export function wolf(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:wolf");
    }

    /** Registry: Entity minecraft:villager. Entity ID for SUMMON and type filters. Families: armorer, artisan, blacksmith, butcher, cartographer, cleric, farmer, fisherman, fletcher, leatherworker, librarian, mob, peasant, priest, shepherd, toolsmith, villager, weaponsmith. Listed events: 14 (become_witch, become_zombie, minecraft:ageable_grow_up …). Check Education version support. */
    //% subcategory="Players Villagers and NPCs"
    //% group="Registry"
    //% weight=75
    //% blockId=mcfunction_entitie_registry_minecraft_villager
    //% block="entity minecraft:villager"
    export function villager(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:villager");
    }

    /** Registry: Entity minecraft:wandering_trader. Entity ID for SUMMON and type filters. Families: mob, wandering_trader, wandering_trader_despawning. Listed events: 4 (minecraft:become_calm, minecraft:become_scared, minecraft:scheduled …). Check Education version support. */
    //% subcategory="Players Villagers and NPCs"
    //% group="Registry"
    //% weight=74
    //% blockId=mcfunction_entitie_registry_minecraft_wandering_trader
    //% block="entity minecraft:wandering_trader"
    export function wanderingTrader(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:wandering_trader");
    }

    /** Registry: Entity minecraft:mooshroom. Entity ID for SUMMON and type filters. Families: mob, mushroomcow. Listed events: 22 (become_cow, minecraft:ageable_grow_up, minecraft:ate_allium …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=73
    //% blockId=mcfunction_entitie_registry_minecraft_mooshroom
    //% block="entity minecraft:mooshroom"
    export function mooshroom(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:mooshroom");
    }

    /** Registry: Entity minecraft:squid. Entity ID for SUMMON and type filters. Families: aquatic, mob, squid. Listed events: 3 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=72
    //% blockId=mcfunction_entitie_registry_minecraft_squid
    //% block="entity minecraft:squid"
    export function squid(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:squid");
    }

    /** Registry: Entity minecraft:glow_squid. Entity ID for SUMMON and type filters. Families: aquatic, mob, squid. Listed events: 3 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=71
    //% blockId=mcfunction_entitie_registry_minecraft_glow_squid
    //% block="entity minecraft:glow_squid"
    export function glowSquid(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:glow_squid");
    }

    /** Registry: Entity minecraft:strider. Entity ID for SUMMON and type filters. Families: mob, strider, strider_adult, strider_baby. Listed events: 13 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=70
    //% blockId=mcfunction_entitie_registry_minecraft_strider
    //% block="entity minecraft:strider"
    export function strider(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:strider");
    }

    /** Registry: Entity minecraft:rabbit. Entity ID for SUMMON and type filters. Families: mob, rabbit. Listed events: 5 (grow_up, in_desert, in_snow …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=69
    //% blockId=mcfunction_entitie_registry_minecraft_rabbit
    //% block="entity minecraft:rabbit"
    export function rabbit(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:rabbit");
    }

    /** Registry: Entity minecraft:happy_ghast. Entity ID for SUMMON and type filters. Families: happy_ghast, mob. Listed events: 13 (minecraft:ageable_grow_up, minecraft:become_immobile, minecraft:become_mobile …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=68
    //% blockId=mcfunction_entitie_registry_minecraft_happy_ghast
    //% block="entity minecraft:happy_ghast"
    export function happyGhast(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:happy_ghast");
    }

    /** Registry: Entity minecraft:bat. Entity ID for SUMMON and type filters. Families: bat, mob. Listed events: 0. Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=67
    //% blockId=mcfunction_entitie_registry_minecraft_bat
    //% block="entity minecraft:bat"
    export function bat(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:bat");
    }

    /** Registry: Entity minecraft:iron_golem. Entity ID for SUMMON and type filters. Families: irongolem, mob. Listed events: 2 (minecraft:from_player, minecraft:from_village). Check Education version support. */
    //% subcategory="Friendly and Utility Entities"
    //% group="Registry"
    //% weight=66
    //% blockId=mcfunction_entitie_registry_minecraft_iron_golem
    //% block="entity minecraft:iron_golem"
    export function ironGolem(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:iron_golem");
    }

    /** Registry: Entity minecraft:nautilus. Entity ID for SUMMON and type filters. Families: aquatic, mob, nautilus. Listed events: 21 (minecraft:ageable_grow_up, minecraft:become_angry, minecraft:entity_born …). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=65
    //% blockId=mcfunction_entitie_registry_minecraft_nautilus
    //% block="entity minecraft:nautilus"
    export function nautilus(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:nautilus");
    }

    /** Registry: Entity minecraft:snow_golem. Entity ID for SUMMON and type filters. Families: mob, snowgolem. Listed events: 1 (minecraft:on_sheared). Check Education version support. */
    //% subcategory="Friendly and Utility Entities"
    //% group="Registry"
    //% weight=64
    //% blockId=mcfunction_entitie_registry_minecraft_snow_golem
    //% block="entity minecraft:snow_golem"
    export function snowGolem(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:snow_golem");
    }

    /** Registry: Entity minecraft:zombie_nautilus. Entity ID for SUMMON and type filters. Families: aquatic, mob, monster, undead, zombie_nautilus. Listed events: 19 (minecraft:become_angry, minecraft:entity_spawned, minecraft:on_armor_equip …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=63
    //% blockId=mcfunction_entitie_registry_minecraft_zombie_nautilus
    //% block="entity minecraft:zombie_nautilus"
    export function zombieNautilus(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:zombie_nautilus");
    }

    /** Registry: Entity minecraft:ocelot. Entity ID for SUMMON and type filters. Families: mob, ocelot. Listed events: 7 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_born_wild …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=62
    //% blockId=mcfunction_entitie_registry_minecraft_ocelot
    //% block="entity minecraft:ocelot"
    export function ocelot(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ocelot");
    }

    /** Registry: Entity minecraft:horse. Entity ID for SUMMON and type filters. Families: horse, mob. Listed events: 15 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=61
    //% blockId=mcfunction_entitie_registry_minecraft_horse
    //% block="entity minecraft:horse"
    export function horse(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:horse");
    }

    /** Registry: Entity minecraft:trader_llama. Entity ID for SUMMON and type filters. Families: llama, mob, trader_llama. Listed events: 18 (minecraft:add_attributes, minecraft:ageable_grow_up, minecraft:become_angry …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=60
    //% blockId=mcfunction_entitie_registry_minecraft_trader_llama
    //% block="entity minecraft:trader_llama"
    export function traderLlama(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:trader_llama");
    }

    /** Registry: Entity minecraft:llama. Entity ID for SUMMON and type filters. Families: llama, mob. Listed events: 16 (minecraft:add_attributes, minecraft:ageable_grow_up, minecraft:become_angry …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=59
    //% blockId=mcfunction_entitie_registry_minecraft_llama
    //% block="entity minecraft:llama"
    export function llama(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:llama");
    }

    /** Registry: Entity minecraft:polar_bear. Entity ID for SUMMON and type filters. Families: mob, polarbear. Listed events: 7 (minecraft:ageable_grow_up, minecraft:baby_on_calm, minecraft:entity_born …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=58
    //% blockId=mcfunction_entitie_registry_minecraft_polar_bear
    //% block="entity minecraft:polar_bear"
    export function polarBear(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:polar_bear");
    }

    /** Registry: Entity minecraft:parrot. Entity ID for SUMMON and type filters. Families: mob, parrot_tame, parrot_wild. Listed events: 4 (minecraft:entity_spawned, minecraft:on_not_riding_player, minecraft:on_riding_player …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=57
    //% blockId=mcfunction_entitie_registry_minecraft_parrot
    //% block="entity minecraft:parrot"
    export function parrot(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:parrot");
    }

    /** Registry: Entity minecraft:dolphin. Entity ID for SUMMON and type filters. Families: aquatic, dolphin, mob. Listed events: 11 (ageable_grow_up, become_angry, dried_out …). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=56
    //% blockId=mcfunction_entitie_registry_minecraft_dolphin
    //% block="entity minecraft:dolphin"
    export function dolphin(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:dolphin");
    }

    /** Registry: Entity minecraft:panda. Entity ID for SUMMON and type filters. Families: mob, panda, panda_aggressive. Listed events: 13 (minecraft:ageable_grow_up, minecraft:baby_on_calm, minecraft:become_angry …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=55
    //% blockId=mcfunction_entitie_registry_minecraft_panda
    //% block="entity minecraft:panda"
    export function panda(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:panda");
    }

    /** Registry: Entity minecraft:fox. Entity ID for SUMMON and type filters. Families: fox, mob. Listed events: 12 (minecraft:ageable_grow_up, minecraft:ambient_night, minecraft:ambient_normal …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=54
    //% blockId=mcfunction_entitie_registry_minecraft_fox
    //% block="entity minecraft:fox"
    export function fox(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:fox");
    }

    /** Registry: Entity minecraft:goat. Entity ID for SUMMON and type filters. Families: animal, goat. Listed events: 7 (attack_cooldown_complete_event, minecraft:ageable_grow_up, minecraft:born_default …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=53
    //% blockId=mcfunction_entitie_registry_minecraft_goat
    //% block="entity minecraft:goat"
    export function goat(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:goat");
    }

    /** Registry: Entity minecraft:frog. Entity ID for SUMMON and type filters. Families: frog, mob. Listed events: 7 (become_pregnant, laid_egg, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=52
    //% blockId=mcfunction_entitie_registry_minecraft_frog
    //% block="entity minecraft:frog"
    export function frog(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:frog");
    }

    /** Registry: Entity minecraft:tadpole. Entity ID for SUMMON and type filters. Families: aquatic, mob, tadpole. Listed events: 1 (ageable_grow_up). Check Education version support. */
    //% subcategory="Pets and Wildlife"
    //% group="Registry"
    //% weight=51
    //% blockId=mcfunction_entitie_registry_minecraft_tadpole
    //% block="entity minecraft:tadpole"
    export function tadpole(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:tadpole");
    }

    /** Registry: Entity minecraft:allay. Entity ID for SUMMON and type filters. Families: allay, mob. Listed events: 3 (minecraft:entity_spawned, pickup_item_delay, pickup_item_delay_complete). Check Education version support. */
    //% subcategory="Friendly and Utility Entities"
    //% group="Registry"
    //% weight=90
    //% blockId=mcfunction_entitie_registry_minecraft_allay
    //% block="entity minecraft:allay"
    export function allay(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:allay");
    }

    /** Registry: Entity minecraft:tropicalfish. Entity ID for SUMMON and type filters. Families: aquatic, fish, tropicalfish. Listed events: 23 (minecraft:become_anenonme, minecraft:become_black_tang, minecraft:become_blue_dory …). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=89
    //% blockId=mcfunction_entitie_registry_minecraft_tropicalfish
    //% block="entity minecraft:tropicalfish"
    export function tropicalfish(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:tropicalfish");
    }

    /** Registry: Entity minecraft:cod. Entity ID for SUMMON and type filters. Families: aquatic, cod, fish. Listed events: 0. Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=88
    //% blockId=mcfunction_entitie_registry_minecraft_cod
    //% block="entity minecraft:cod"
    export function cod(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:cod");
    }

    /** Registry: Entity minecraft:zombie_villager. Entity ID for SUMMON and type filters. Families: armorer, butcher, cartographer, cleric, farmer, fisherman, fletcher, leatherworker, librarian, mob, monster, shepherd, toolsmith, undead, weaponsmith, zombie, zombie_villager. Listed events: 5 (from_village, minecraft:become_cleric, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=87
    //% blockId=mcfunction_entitie_registry_minecraft_zombie_villager
    //% block="entity minecraft:zombie_villager"
    export function zombieVillager(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:zombie_villager");
    }

    /** Registry: Entity minecraft:pufferfish. Entity ID for SUMMON and type filters. Families: aquatic, fish, pufferfish. Listed events: 9 (minecraft:entity_spawned, minecraft:from_full_puff, minecraft:on_deflate …). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=86
    //% blockId=mcfunction_entitie_registry_minecraft_pufferfish
    //% block="entity minecraft:pufferfish"
    export function pufferfish(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:pufferfish");
    }

    /** Registry: Entity minecraft:salmon. Entity ID for SUMMON and type filters. Families: aquatic, fish, salmon. Listed events: 1 (minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Aquatic Creatures"
    //% group="Registry"
    //% weight=85
    //% blockId=mcfunction_entitie_registry_minecraft_salmon
    //% block="entity minecraft:salmon"
    export function salmon(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:salmon");
    }

    /** Registry: Entity minecraft:donkey. Entity ID for SUMMON and type filters. Families: donkey, mob. Listed events: 9 (minecraft:ageable_grow_up, minecraft:donkey_saddled, minecraft:donkey_unsaddled …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=84
    //% blockId=mcfunction_entitie_registry_minecraft_donkey
    //% block="entity minecraft:donkey"
    export function donkey(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:donkey");
    }

    /** Registry: Entity minecraft:mule. Entity ID for SUMMON and type filters. Families: mob, mule. Listed events: 9 (minecraft:ageable_grow_up, minecraft:entity_born, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Farm Animals"
    //% group="Registry"
    //% weight=83
    //% blockId=mcfunction_entitie_registry_minecraft_mule
    //% block="entity minecraft:mule"
    export function mule(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:mule");
    }

    /** Registry: Entity minecraft:skeleton_horse. Entity ID for SUMMON and type filters. Families: mob, skeletonhorse, undead. Listed events: 4 (minecraft:entity_born, minecraft:entity_spawned, minecraft:set_trap …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=82
    //% blockId=mcfunction_entitie_registry_minecraft_skeleton_horse
    //% block="entity minecraft:skeleton_horse"
    export function skeletonHorse(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:skeleton_horse");
    }

    /** Registry: Entity minecraft:zombie_horse. Entity ID for SUMMON and type filters. Families: mob, undead, zombiehorse. Listed events: 11 (minecraft:entity_born, minecraft:entity_spawned, minecraft:horse_saddled …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=81
    //% blockId=mcfunction_entitie_registry_minecraft_zombie_horse
    //% block="entity minecraft:zombie_horse"
    export function zombieHorse(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:zombie_horse");
    }

    /** Registry: Entity minecraft:zombie. Entity ID for SUMMON and type filters. Families: baby_undead, mob, monster, undead, zombie, zombie_rider. Listed events: 13 (minecraft:as_adult, minecraft:as_baby, minecraft:as_baby_jockey …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=80
    //% blockId=mcfunction_entitie_registry_minecraft_zombie
    //% block="entity minecraft:zombie"
    export function zombie(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:zombie");
    }

    /** Registry: Entity minecraft:drowned. Entity ID for SUMMON and type filters. Families: baby_undead, drowned, mob, monster, undead, zombie. Listed events: 16 (minecraft:as_adult, minecraft:as_baby, minecraft:as_baby_jockey …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=79
    //% blockId=mcfunction_entitie_registry_minecraft_drowned
    //% block="entity minecraft:drowned"
    export function drowned(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:drowned");
    }

    /** Registry: Entity minecraft:creeper. Entity ID for SUMMON and type filters. Families: creeper, mob, monster. Listed events: 4 (minecraft:become_charged, minecraft:start_exploding, minecraft:start_exploding_forced …). Check Education version support. */
    //% subcategory="Other Monsters"
    //% group="Registry"
    //% weight=78
    //% blockId=mcfunction_entitie_registry_minecraft_creeper
    //% block="entity minecraft:creeper"
    export function creeper(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:creeper");
    }

    /** Registry: Entity minecraft:skeleton. Entity ID for SUMMON and type filters. Families: mob, monster, skeleton, undead. Listed events: 9 (become_stray_event, got_in_powder_snow, got_out_of_powder_snow …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=77
    //% blockId=mcfunction_entitie_registry_minecraft_skeleton
    //% block="entity minecraft:skeleton"
    export function skeleton(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:skeleton");
    }

    /** Registry: Entity minecraft:spider. Entity ID for SUMMON and type filters. Families: arthropod, mob, monster, spider. Listed events: 7 (minecraft:become_angry, minecraft:become_calm, minecraft:become_hostile …). Check Education version support. */
    //% subcategory="Other Monsters"
    //% group="Registry"
    //% weight=76
    //% blockId=mcfunction_entitie_registry_minecraft_spider
    //% block="entity minecraft:spider"
    export function spider(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:spider");
    }

    /** Registry: Entity minecraft:zombie_pigman. Entity ID for SUMMON and type filters. Families: baby_undead, baby_zombie_pigman, mob, monster, undead, zombie_pigman. Listed events: 9 (minecraft:as_baby, minecraft:become_angry, minecraft:entity_born …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=75
    //% blockId=mcfunction_entitie_registry_minecraft_zombie_pigman
    //% block="entity minecraft:zombie_pigman"
    export function zombiePigman(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:zombie_pigman");
    }

    /** Registry: Entity minecraft:enderman. Entity ID for SUMMON and type filters. Families: enderman, mob, monster. Listed events: 5 (minecraft:become_angry, minecraft:entity_spawned, minecraft:on_calm …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=74
    //% blockId=mcfunction_entitie_registry_minecraft_enderman
    //% block="entity minecraft:enderman"
    export function enderman(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:enderman");
    }

    /** Registry: Entity minecraft:silverfish. Entity ID for SUMMON and type filters. Families: arthropod, mob, monster, silverfish. Listed events: 3 (minecraft:become_angry, minecraft:entity_spawned, minecraft:on_calm). Check Education version support. */
    //% subcategory="Other Monsters"
    //% group="Registry"
    //% weight=73
    //% blockId=mcfunction_entitie_registry_minecraft_silverfish
    //% block="entity minecraft:silverfish"
    export function silverfish(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:silverfish");
    }

    /** Registry: Entity minecraft:cave_spider. Entity ID for SUMMON and type filters. Families: arthropod, cavespider, mob, monster. Listed events: 7 (minecraft:become_angry, minecraft:become_hostile, minecraft:become_neutral …). Check Education version support. */
    //% subcategory="Other Monsters"
    //% group="Registry"
    //% weight=72
    //% blockId=mcfunction_entitie_registry_minecraft_cave_spider
    //% block="entity minecraft:cave_spider"
    export function caveSpider(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:cave_spider");
    }

    /** Registry: Entity minecraft:ghast. Entity ID for SUMMON and type filters. Families: ghast, mob, monster. Listed events: 0. Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=71
    //% blockId=mcfunction_entitie_registry_minecraft_ghast
    //% block="entity minecraft:ghast"
    export function ghast(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ghast");
    }

    /** Registry: Entity minecraft:magma_cube. Entity ID for SUMMON and type filters. Families: magmacube, mob, monster. Listed events: 6 (minecraft:become_aggressive, minecraft:become_calm, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=70
    //% blockId=mcfunction_entitie_registry_minecraft_magma_cube
    //% block="entity minecraft:magma_cube"
    export function magmaCube(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:magma_cube");
    }

    /** Registry: Entity minecraft:blaze. Entity ID for SUMMON and type filters. Families: blaze, mob, monster. Listed events: 4 (minecraft:entity_spawned, minecraft:on_hurt_event, switch_to_melee …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=69
    //% blockId=mcfunction_entitie_registry_minecraft_blaze
    //% block="entity minecraft:blaze"
    export function blaze(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:blaze");
    }

    /** Registry: Entity minecraft:warden. Entity ID for SUMMON and type filters. Families: mob, monster, warden. Listed events: 4 (minecraft:emerged, minecraft:entity_spawned, minecraft:spawn_emerging …). Check Education version support. */
    //% subcategory="Bosses and Warden"
    //% group="Registry"
    //% weight=68
    //% blockId=mcfunction_entitie_registry_minecraft_warden
    //% block="entity minecraft:warden"
    export function warden(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:warden");
    }

    /** Registry: Entity minecraft:witch. Entity ID for SUMMON and type filters. Families: mob, monster, witch. Listed events: 4 (minecraft:raid_expired, minecraft:spawn_for_raid, minecraft:start_celebrating …). Check Education version support. */
    //% subcategory="Raid and Village Monsters"
    //% group="Registry"
    //% weight=67
    //% blockId=mcfunction_entitie_registry_minecraft_witch
    //% block="entity minecraft:witch"
    export function witch(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:witch");
    }

    /** Registry: Entity minecraft:stray. Entity ID for SUMMON and type filters. Families: mob, monster, skeleton, stray, undead. Listed events: 6 (change_to_skeleton, minecraft:entity_spawned, minecraft:melee_mode …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=66
    //% blockId=mcfunction_entitie_registry_minecraft_stray
    //% block="entity minecraft:stray"
    export function stray(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:stray");
    }

    /** Registry: Entity minecraft:husk. Entity ID for SUMMON and type filters. Families: baby_undead, husk, husk_rider, mob, monster, undead, zombie. Listed events: 13 (minecraft:as_adult, minecraft:as_baby, minecraft:as_baby_jockey …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=65
    //% blockId=mcfunction_entitie_registry_minecraft_husk
    //% block="entity minecraft:husk"
    export function husk(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:husk");
    }

    /** Registry: Entity minecraft:wither_skeleton. Entity ID for SUMMON and type filters. Families: mob, monster, skeleton, undead, wither. Listed events: 1 (minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=64
    //% blockId=mcfunction_entitie_registry_minecraft_wither_skeleton
    //% block="entity minecraft:wither_skeleton"
    export function witherSkeleton(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:wither_skeleton");
    }

    /** Registry: Entity minecraft:guardian. Entity ID for SUMMON and type filters. Families: aquatic, guardian, mob, monster. Listed events: 2 (minecraft:target_far_enough, minecraft:target_too_close). Check Education version support. */
    //% subcategory="Aquatic Monsters"
    //% group="Registry"
    //% weight=63
    //% blockId=mcfunction_entitie_registry_minecraft_guardian
    //% block="entity minecraft:guardian"
    export function guardian(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:guardian");
    }

    /** Registry: Entity minecraft:elder_guardian. Entity ID for SUMMON and type filters. Families: aquatic, guardian_elder, mob, monster. Listed events: 0. Check Education version support. */
    //% subcategory="Aquatic Monsters"
    //% group="Registry"
    //% weight=62
    //% blockId=mcfunction_entitie_registry_minecraft_elder_guardian
    //% block="entity minecraft:elder_guardian"
    export function elderGuardian(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:elder_guardian");
    }

    /** Registry: Entity minecraft:elder_guardian_ghost. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Aquatic Monsters"
    //% group="Registry"
    //% weight=61
    //% blockId=mcfunction_entitie_registry_minecraft_elder_guardian_ghost
    //% block="entity minecraft:elder_guardian_ghost"
    export function elderGuardianGhost(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:elder_guardian_ghost");
    }

    /** Registry: Entity minecraft:wither. Entity ID for SUMMON and type filters. Families: mob, monster, skeleton, undead, wither. Listed events: 1 (minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Bosses and Warden"
    //% group="Registry"
    //% weight=60
    //% blockId=mcfunction_entitie_registry_minecraft_wither
    //% block="entity minecraft:wither"
    export function wither(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:wither");
    }

    /** Registry: Entity minecraft:ender_dragon. Entity ID for SUMMON and type filters. Families: dragon, mob. Listed events: 4 (minecraft:entity_spawned, minecraft:start_death, minecraft:start_fly …). Check Education version support. */
    //% subcategory="Bosses and Warden"
    //% group="Registry"
    //% weight=59
    //% blockId=mcfunction_entitie_registry_minecraft_ender_dragon
    //% block="entity minecraft:ender_dragon"
    export function enderDragon(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ender_dragon");
    }

    /** Registry: Entity minecraft:shulker. Entity ID for SUMMON and type filters. Families: mob, monster, shulker. Listed events: 17 (minecraft:entity_spawned, minecraft:turn_black, minecraft:turn_blue …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=58
    //% blockId=mcfunction_entitie_registry_minecraft_shulker
    //% block="entity minecraft:shulker"
    export function shulker(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:shulker");
    }

    /** Registry: Entity minecraft:endermite. Entity ID for SUMMON and type filters. Families: arthropod, endermite, mob, monster. Listed events: 0. Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=57
    //% blockId=mcfunction_entitie_registry_minecraft_endermite
    //% block="entity minecraft:endermite"
    export function endermite(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:endermite");
    }

    /** Registry: Entity minecraft:vindicator. Entity ID for SUMMON and type filters. Families: illager, mob, monster, vindicator. Listed events: 13 (minecraft:become_aggro, minecraft:entity_spawned, minecraft:promote_to_illager_captain …). Check Education version support. */
    //% subcategory="Raid and Village Monsters"
    //% group="Registry"
    //% weight=56
    //% blockId=mcfunction_entitie_registry_minecraft_vindicator
    //% block="entity minecraft:vindicator"
    export function vindicator(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:vindicator");
    }

    /** Registry: Entity minecraft:evocation_illager. Entity ID for SUMMON and type filters. Families: evocation_illager, illager, mob, monster. Listed events: 4 (minecraft:raid_expired, minecraft:spawn_for_raid, minecraft:start_celebrating …). Check Education version support. */
    //% subcategory="Raid and Village Monsters"
    //% group="Registry"
    //% weight=55
    //% blockId=mcfunction_entitie_registry_minecraft_evocation_illager
    //% block="entity minecraft:evocation_illager"
    export function evocationIllager(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:evocation_illager");
    }

    /** Registry: Entity minecraft:vex. Entity ID for SUMMON and type filters. Families: mob, monster, vex. Listed events: 2 (minecraft:add_damage_timer, minecraft:add_periodic_damage). Check Education version support. */
    //% subcategory="Raid and Village Monsters"
    //% group="Registry"
    //% weight=54
    //% blockId=mcfunction_entitie_registry_minecraft_vex
    //% block="entity minecraft:vex"
    export function vex(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:vex");
    }

    /** Registry: Entity minecraft:phantom. Entity ID for SUMMON and type filters. Families: mob, monster, phantom, undead. Listed events: 0. Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=53
    //% blockId=mcfunction_entitie_registry_minecraft_phantom
    //% block="entity minecraft:phantom"
    export function phantom(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:phantom");
    }

    /** Registry: Entity minecraft:pillager. Entity ID for SUMMON and type filters. Families: illager, mob, monster, pillager. Listed events: 12 (minecraft:calm, minecraft:entity_spawned, minecraft:melee_mode …). Check Education version support. */
    //% subcategory="Raid and Village Monsters"
    //% group="Registry"
    //% weight=52
    //% blockId=mcfunction_entitie_registry_minecraft_pillager
    //% block="entity minecraft:pillager"
    export function pillager(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:pillager");
    }

    /** Registry: Entity minecraft:ravager. Entity ID for SUMMON and type filters. Families: mob, monster, ravager. Listed events: 14 (minecraft:become_stunned, minecraft:end_roar, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Raid and Village Monsters"
    //% group="Registry"
    //% weight=51
    //% blockId=mcfunction_entitie_registry_minecraft_ravager
    //% block="entity minecraft:ravager"
    export function ravager(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ravager");
    }

    /** Registry: Entity minecraft:piglin_brute. Entity ID for SUMMON and type filters. Families: adult_piglin, monster, piglin, piglin_brute. Listed events: 8 (become_angry_event, become_calm_event, become_zombie_event …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=90
    //% blockId=mcfunction_entitie_registry_minecraft_piglin_brute
    //% block="entity minecraft:piglin_brute"
    export function piglinBrute(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:piglin_brute");
    }

    /** Registry: Entity minecraft:piglin. Entity ID for SUMMON and type filters. Families: baby_piglin, mob, monster, piglin, piglin_hunter. Listed events: 18 (admire_item_started_event, admire_item_stopped_event, attack_cooldown_complete_event …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=89
    //% blockId=mcfunction_entitie_registry_minecraft_piglin
    //% block="entity minecraft:piglin"
    export function piglin(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:piglin");
    }

    /** Registry: Entity minecraft:zoglin. Entity ID for SUMMON and type filters. Families: mob, monster, undead, zoglin, zoglin_adult, zoglin_baby. Listed events: 7 (become_angry_event, become_calm_event, minecraft:as_adult …). Check Education version support. */
    //% subcategory="Nether and End Creatures"
    //% group="Registry"
    //% weight=88
    //% blockId=mcfunction_entitie_registry_minecraft_zoglin
    //% block="entity minecraft:zoglin"
    export function zoglin(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:zoglin");
    }

    /** Registry: Entity minecraft:breeze. Entity ID for SUMMON and type filters. Families: breeze, mob, monster. Listed events: 2 (minecraft:start_playing_idle_ground_sound, minecraft:stop_playing_idle_ground_sound). Check Education version support. */
    //% subcategory="Other Monsters"
    //% group="Registry"
    //% weight=87
    //% blockId=mcfunction_entitie_registry_minecraft_breeze
    //% block="entity minecraft:breeze"
    export function breeze(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:breeze");
    }

    /** Registry: Entity minecraft:bogged. Entity ID for SUMMON and type filters. Families: bogged, mob, monster, skeleton, undead. Listed events: 6 (be_sheared, minecraft:entity_spawned, minecraft:melee_mode …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=86
    //% blockId=mcfunction_entitie_registry_minecraft_bogged
    //% block="entity minecraft:bogged"
    export function bogged(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:bogged");
    }

    /** Registry: Entity minecraft:creaking. Entity ID for SUMMON and type filters. Families: creaking, mob, monster. Listed events: 13 (minecraft:become_hostile, minecraft:become_neutral, minecraft:crumble …). Check Education version support. */
    //% subcategory="Other Monsters"
    //% group="Registry"
    //% weight=85
    //% blockId=mcfunction_entitie_registry_minecraft_creaking
    //% block="entity minecraft:creaking"
    export function creaking(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:creaking");
    }

    /** Registry: Entity minecraft:copper_golem. Entity ID for SUMMON and type filters. Families: copper_golem, mob. Listed events: 23 (minecraft:become_statue, minecraft:begin_oxidizing, minecraft:entity_spawned …). Check Education version support. */
    //% subcategory="Friendly and Utility Entities"
    //% group="Registry"
    //% weight=84
    //% blockId=mcfunction_entitie_registry_minecraft_copper_golem
    //% block="entity minecraft:copper_golem"
    export function copperGolem(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:copper_golem");
    }

    /** Registry: Entity minecraft:parched. Entity ID for SUMMON and type filters. Families: mob, monster, parched, skeleton, undead. Listed events: 5 (minecraft:entity_spawned, minecraft:melee_mode, minecraft:ranged_mode …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=83
    //% blockId=mcfunction_entitie_registry_minecraft_parched
    //% block="entity minecraft:parched"
    export function parched(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:parched");
    }

    /** Registry: Entity minecraft:camel_husk. Entity ID for SUMMON and type filters. Families: camel_husk, mob, undead. Listed events: 8 (minecraft:all_riders_dismounted, minecraft:camel_husk_saddled, minecraft:camel_husk_unsaddled …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=82
    //% blockId=mcfunction_entitie_registry_minecraft_camel_husk
    //% block="entity minecraft:camel_husk"
    export function camelHusk(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:camel_husk");
    }

    /** Registry: Entity minecraft:sulfur_cube. Entity ID for SUMMON and type filters. Families: animal, mob, sulfur_cube. Listed events: 26 (minecraft:ageable_grow_up, minecraft:become_bouncy, minecraft:become_cold …). Check Education version support. */
    //% subcategory="Other Monsters"
    //% group="Registry"
    //% weight=81
    //% blockId=mcfunction_entitie_registry_minecraft_sulfur_cube
    //% block="entity minecraft:sulfur_cube"
    export function sulfurCube(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:sulfur_cube");
    }

    /** Registry: Entity minecraft:minecart. Entity ID for SUMMON and type filters. Families: inanimate, minecart. Listed events: 0. Check Education version support. */
    //% subcategory="Vehicles and Transport"
    //% group="Registry"
    //% weight=80
    //% blockId=mcfunction_entitie_registry_minecraft_minecart
    //% block="entity minecraft:minecart"
    export function minecart(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:minecart");
    }

    /** Registry: Entity minecraft:hopper_minecart. Entity ID for SUMMON and type filters. Families: inanimate, minecart. Listed events: 3 (minecraft:entity_spawned, minecraft:hopper_activate, minecraft:hopper_deactivate). Check Education version support. */
    //% subcategory="Vehicles and Transport"
    //% group="Registry"
    //% weight=79
    //% blockId=mcfunction_entitie_registry_minecraft_hopper_minecart
    //% block="entity minecraft:hopper_minecart"
    export function hopperMinecart(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:hopper_minecart");
    }

    /** Registry: Entity minecraft:tnt_minecart. Entity ID for SUMMON and type filters. Families: inanimate, minecart. Listed events: 3 (minecraft:entity_spawned, minecraft:on_instant_prime, minecraft:on_prime). Check Education version support. */
    //% subcategory="Vehicles and Transport"
    //% group="Registry"
    //% weight=78
    //% blockId=mcfunction_entitie_registry_minecraft_tnt_minecart
    //% block="entity minecraft:tnt_minecart"
    export function tntMinecart(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:tnt_minecart");
    }

    /** Registry: Entity minecraft:chest_minecart. Entity ID for SUMMON and type filters. Families: inanimate, minecart. Listed events: 0. Check Education version support. */
    //% subcategory="Vehicles and Transport"
    //% group="Registry"
    //% weight=77
    //% blockId=mcfunction_entitie_registry_minecraft_chest_minecart
    //% block="entity minecraft:chest_minecart"
    export function chestMinecart(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:chest_minecart");
    }

    /** Registry: Entity minecraft:command_block_minecart. Entity ID for SUMMON and type filters. Families: inanimate, minecart. Listed events: 3 (minecraft:command_block_activate, minecraft:command_block_deactivate, minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Vehicles and Transport"
    //% group="Registry"
    //% weight=76
    //% blockId=mcfunction_entitie_registry_minecraft_command_block_minecart
    //% block="entity minecraft:command_block_minecart"
    export function commandBlockMinecart(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:command_block_minecart");
    }

    /** Registry: Entity minecraft:xp_bottle. Entity ID for SUMMON and type filters. Families: projectile, xp_bottle. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=75
    //% blockId=mcfunction_entitie_registry_minecraft_xp_bottle
    //% block="entity minecraft:xp_bottle"
    export function xpBottle(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:xp_bottle");
    }

    /** Registry: Entity minecraft:xp_orb. Entity ID for SUMMON and type filters. Families: inanimate. Listed events: 0. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=74
    //% blockId=mcfunction_entitie_registry_minecraft_xp_orb
    //% block="entity minecraft:xp_orb"
    export function xpOrb(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:xp_orb");
    }

    /** Registry: Entity minecraft:ender_crystal. Entity ID for SUMMON and type filters. Family metadata not listed. Listed events: 1 (minecraft:crystal_explode). Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=73
    //% blockId=mcfunction_entitie_registry_minecraft_ender_crystal
    //% block="entity minecraft:ender_crystal"
    export function enderCrystal(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ender_crystal");
    }

    /** Registry: Entity minecraft:arrow. Entity ID for SUMMON and type filters. Families: arrow, projectile. Listed events: 1 (minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=72
    //% blockId=mcfunction_entitie_registry_minecraft_arrow
    //% block="entity minecraft:arrow"
    export function arrow(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:arrow");
    }

    /** Registry: Entity minecraft:snowball. Entity ID for SUMMON and type filters. Families: projectile, snowball. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=71
    //% blockId=mcfunction_entitie_registry_minecraft_snowball
    //% block="entity minecraft:snowball"
    export function snowball(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:snowball");
    }

    /** Registry: Entity minecraft:egg. Entity ID for SUMMON and type filters. Families: egg, projectile. Listed events: 3 (minecraft:spawn_cold, minecraft:spawn_temperate, minecraft:spawn_warm). Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=70
    //% blockId=mcfunction_entitie_registry_minecraft_egg
    //% block="entity minecraft:egg"
    export function egg(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:egg");
    }

    /** Registry: Entity minecraft:splash_potion. Entity ID for SUMMON and type filters. Families: projectile, splash_potion. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=69
    //% blockId=mcfunction_entitie_registry_minecraft_splash_potion
    //% block="entity minecraft:splash_potion"
    export function splashPotion(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:splash_potion");
    }

    /** Registry: Entity minecraft:leash_knot. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=68
    //% blockId=mcfunction_entitie_registry_minecraft_leash_knot
    //% block="entity minecraft:leash_knot"
    export function leashKnot(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:leash_knot");
    }

    /** Registry: Entity minecraft:wind_charge_projectile. Entity ID for SUMMON and type filters. Families: projectile, wind_charge, wind_charge_projectile. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=67
    //% blockId=mcfunction_entitie_registry_minecraft_wind_charge_projectile
    //% block="entity minecraft:wind_charge_projectile"
    export function windChargeProjectile(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:wind_charge_projectile");
    }

    /** Registry: Entity minecraft:boat. Entity ID for SUMMON and type filters. Families: boat, inanimate. Listed events: 6 (minecraft:add_can_ride, minecraft:entered_bubble_column_down, minecraft:entered_bubble_column_up …). Check Education version support. */
    //% subcategory="Vehicles and Transport"
    //% group="Registry"
    //% weight=66
    //% blockId=mcfunction_entitie_registry_minecraft_boat
    //% block="entity minecraft:boat"
    export function boat(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:boat");
    }

    /** Registry: Entity minecraft:chest_boat. Entity ID for SUMMON and type filters. Families: boat, inanimate. Listed events: 6 (minecraft:add_can_ride, minecraft:entered_bubble_column_down, minecraft:entered_bubble_column_up …). Check Education version support. */
    //% subcategory="Vehicles and Transport"
    //% group="Registry"
    //% weight=65
    //% blockId=mcfunction_entitie_registry_minecraft_chest_boat
    //% block="entity minecraft:chest_boat"
    export function chestBoat(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:chest_boat");
    }

    /** Registry: Entity minecraft:lightning_bolt. Entity ID for SUMMON and type filters. Families: lightning. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=64
    //% blockId=mcfunction_entitie_registry_minecraft_lightning_bolt
    //% block="entity minecraft:lightning_bolt"
    export function lightningBolt(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:lightning_bolt");
    }

    /** Registry: Entity minecraft:evocation_fang. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=63
    //% blockId=mcfunction_entitie_registry_minecraft_evocation_fang
    //% block="entity minecraft:evocation_fang"
    export function evocationFang(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:evocation_fang");
    }

    /** Registry: Entity minecraft:armor_stand. Entity ID for SUMMON and type filters. Families: armor_stand, inanimate, mob. Listed events: 0. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=62
    //% blockId=mcfunction_entitie_registry_minecraft_armor_stand
    //% block="entity minecraft:armor_stand"
    export function armorStand(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:armor_stand");
    }

    /** Registry: Entity minecraft:fireworks_rocket. Entity ID for SUMMON and type filters. Families: fireworks_rocket, projectile. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=61
    //% blockId=mcfunction_entitie_registry_minecraft_fireworks_rocket
    //% block="entity minecraft:fireworks_rocket"
    export function fireworksRocket(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:fireworks_rocket");
    }

    /** Registry: Entity minecraft:npc. Entity ID for SUMMON and type filters. Families: mob, npc. Listed events: 0. Check Education version support. */
    //% subcategory="Players Villagers and NPCs"
    //% group="Registry"
    //% weight=60
    //% blockId=mcfunction_entitie_registry_minecraft_npc
    //% block="entity minecraft:npc"
    export function npc(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:npc");
    }

    /** Registry: Entity minecraft:agent. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=59
    //% blockId=mcfunction_entitie_registry_minecraft_agent
    //% block="entity minecraft:agent"
    export function agent(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:agent");
    }

    /** Registry: Entity minecraft:area_effect_cloud. Entity ID for SUMMON and type filters. Family metadata not listed. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=58
    //% blockId=mcfunction_entitie_registry_minecraft_area_effect_cloud
    //% block="entity minecraft:area_effect_cloud"
    export function areaEffectCloud(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:area_effect_cloud");
    }

    /** Registry: Entity minecraft:balloon. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Vehicles and Transport"
    //% group="Registry"
    //% weight=57
    //% blockId=mcfunction_entitie_registry_minecraft_balloon
    //% block="entity minecraft:balloon"
    export function balloon(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:balloon");
    }

    /** Registry: Entity minecraft:breeze_wind_charge_projectile. Entity ID for SUMMON and type filters. Families: breeze_wind_charge_projectile, projectile, wind_charge, wind_charge_projectile. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=56
    //% blockId=mcfunction_entitie_registry_minecraft_breeze_wind_charge_projectile
    //% block="entity minecraft:breeze_wind_charge_projectile"
    export function breezeWindChargeProjectile(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:breeze_wind_charge_projectile");
    }

    /** Registry: Entity minecraft:chalkboard. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=55
    //% blockId=mcfunction_entitie_registry_minecraft_chalkboard
    //% block="entity minecraft:chalkboard"
    export function chalkboard(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:chalkboard");
    }

    /** Registry: Entity minecraft:cushion. Entity ID for SUMMON and type filters. Families: actor, cushion, inanimate. Listed events: 0. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=54
    //% blockId=mcfunction_entitie_registry_minecraft_cushion
    //% block="entity minecraft:cushion"
    export function cushion(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:cushion");
    }

    /** Registry: Entity minecraft:dragon_fireball. Entity ID for SUMMON and type filters. Families: dragon_fireball, projectile. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=53
    //% blockId=mcfunction_entitie_registry_minecraft_dragon_fireball
    //% block="entity minecraft:dragon_fireball"
    export function dragonFireball(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:dragon_fireball");
    }

    /** Registry: Entity minecraft:ender_pearl. Entity ID for SUMMON and type filters. Families: ender_pearl, projectile. Listed events: 1 (minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=52
    //% blockId=mcfunction_entitie_registry_minecraft_ender_pearl
    //% block="entity minecraft:ender_pearl"
    export function enderPearl(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ender_pearl");
    }

    /** Registry: Entity minecraft:eye_of_ender_signal. Entity ID for SUMMON and type filters. Family metadata not listed. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=51
    //% blockId=mcfunction_entitie_registry_minecraft_eye_of_ender_signal
    //% block="entity minecraft:eye_of_ender_signal"
    export function eyeOfEnderSignal(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:eye_of_ender_signal");
    }

    /** Registry: Entity minecraft:falling_block. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=90
    //% blockId=mcfunction_entitie_registry_minecraft_falling_block
    //% block="entity minecraft:falling_block"
    export function fallingBlock(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:falling_block");
    }

    /** Registry: Entity minecraft:fireball. Entity ID for SUMMON and type filters. Families: fireball, projectile. Listed events: 1 (minecraft:explode). Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=89
    //% blockId=mcfunction_entitie_registry_minecraft_fireball
    //% block="entity minecraft:fireball"
    export function fireball(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:fireball");
    }

    /** Registry: Entity minecraft:fishing_hook. Entity ID for SUMMON and type filters. Families: fishing_hook, projectile. Listed events: 1 (minecraft:entity_spawned). Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=88
    //% blockId=mcfunction_entitie_registry_minecraft_fishing_hook
    //% block="entity minecraft:fishing_hook"
    export function fishingHook(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:fishing_hook");
    }

    /** Registry: Entity minecraft:frostbite. Entity ID for SUMMON and type filters. Families: baby_undead, frostbite, mob, monster, undead, zombie. Listed events: 15 (minecraft:as_adult, minecraft:as_baby, minecraft:as_baby_jockey …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=87
    //% blockId=mcfunction_entitie_registry_minecraft_frostbite
    //% block="entity minecraft:frostbite"
    export function frostbite(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:frostbite");
    }

    /** Registry: Entity minecraft:ice_ball. Entity ID for SUMMON and type filters. Families: ice_ball, projectile. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=86
    //% blockId=mcfunction_entitie_registry_minecraft_ice_ball
    //% block="entity minecraft:ice_ball"
    export function iceBall(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ice_ball");
    }

    /** Registry: Entity minecraft:ice_bomb. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=85
    //% blockId=mcfunction_entitie_registry_minecraft_ice_bomb
    //% block="entity minecraft:ice_bomb"
    export function iceBomb(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ice_bomb");
    }

    /** Registry: Entity minecraft:item. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=84
    //% blockId=mcfunction_entitie_registry_minecraft_item
    //% block="entity minecraft:item"
    export function item(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:item");
    }

    /** Registry: Entity minecraft:lingering_potion. Entity ID for SUMMON and type filters. Families: lingering_potion, projectile. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=83
    //% blockId=mcfunction_entitie_registry_minecraft_lingering_potion
    //% block="entity minecraft:lingering_potion"
    export function lingeringPotion(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:lingering_potion");
    }

    /** Registry: Entity minecraft:llama_spit. Entity ID for SUMMON and type filters. Families: llama_spit, projectile. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=82
    //% blockId=mcfunction_entitie_registry_minecraft_llama_spit
    //% block="entity minecraft:llama_spit"
    export function llamaSpit(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:llama_spit");
    }

    /** Registry: Entity minecraft:moving_block. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=81
    //% blockId=mcfunction_entitie_registry_minecraft_moving_block
    //% block="entity minecraft:moving_block"
    export function movingBlock(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:moving_block");
    }

    /** Registry: Entity minecraft:ominous_item_spawner. Entity ID for SUMMON and type filters. Family metadata not listed. Listed events: 0. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=80
    //% blockId=mcfunction_entitie_registry_minecraft_ominous_item_spawner
    //% block="entity minecraft:ominous_item_spawner"
    export function ominousItemSpawner(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:ominous_item_spawner");
    }

    /** Registry: Entity minecraft:painting. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=79
    //% blockId=mcfunction_entitie_registry_minecraft_painting
    //% block="entity minecraft:painting"
    export function painting(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:painting");
    }

    /** Registry: Entity minecraft:player. Entity ID for SUMMON and type filters. Families: player. Listed events: 4 (minecraft:clear_add_raid_omen, minecraft:gain_raid_omen, minecraft:remove_raid_trigger …). Check Education version support. */
    //% subcategory="Players Villagers and NPCs"
    //% group="Registry"
    //% weight=78
    //% blockId=mcfunction_entitie_registry_minecraft_player
    //% block="entity minecraft:player"
    export function player(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:player");
    }

    /** Registry: Entity minecraft:shield. Entity ID for SUMMON and type filters. Family metadata not listed. Event metadata not listed. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=77
    //% blockId=mcfunction_entitie_registry_minecraft_shield
    //% block="entity minecraft:shield"
    export function shield(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:shield");
    }

    /** Registry: Entity minecraft:shulker_bullet. Entity ID for SUMMON and type filters. Families: projectile, shulker_bullet. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=76
    //% blockId=mcfunction_entitie_registry_minecraft_shulker_bullet
    //% block="entity minecraft:shulker_bullet"
    export function shulkerBullet(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:shulker_bullet");
    }

    /** Registry: Entity minecraft:small_fireball. Entity ID for SUMMON and type filters. Families: projectile, small_fireball. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=75
    //% blockId=mcfunction_entitie_registry_minecraft_small_fireball
    //% block="entity minecraft:small_fireball"
    export function smallFireball(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:small_fireball");
    }

    /** Registry: Entity minecraft:thrown_trident. Entity ID for SUMMON and type filters. Families: projectile, thrown_trident. Listed events: 0. Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=74
    //% blockId=mcfunction_entitie_registry_minecraft_thrown_trident
    //% block="entity minecraft:thrown_trident"
    export function thrownTrident(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:thrown_trident");
    }

    /** Registry: Entity minecraft:tripod_camera. Entity ID for SUMMON and type filters. Families: inanimate, mob, tripodcamera. Listed events: 0. Check Education version support. */
    //% subcategory="Education and Utility Objects"
    //% group="Registry"
    //% weight=73
    //% blockId=mcfunction_entitie_registry_minecraft_tripod_camera
    //% block="entity minecraft:tripod_camera"
    export function tripodCamera(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:tripod_camera");
    }

    /** Registry: Entity minecraft:villager_v2. Entity ID for SUMMON and type filters. Families: armorer, artisan, blacksmith, butcher, cartographer, cleric, farmer, fisherman, fletcher, leatherworker, librarian, mob, nitwit, peasant, priest, shepherd, stone_mason, toolsmith, unskilled, villager, weaponsmith. Listed events: 38 (become_witch, become_zombie, minecraft:ageable_grow_up …). Check Education version support. */
    //% subcategory="Players Villagers and NPCs"
    //% group="Registry"
    //% weight=72
    //% blockId=mcfunction_entitie_registry_minecraft_villager_v2
    //% block="entity minecraft:villager_v2"
    export function villagerV2(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:villager_v2");
    }

    /** Registry: Entity minecraft:wither_skull. Entity ID for SUMMON and type filters. Families: projectile, wither_skull. Listed events: 1 (minecraft:explode). Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=71
    //% blockId=mcfunction_entitie_registry_minecraft_wither_skull
    //% block="entity minecraft:wither_skull"
    export function witherSkull(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:wither_skull");
    }

    /** Registry: Entity minecraft:wither_skull_dangerous. Entity ID for SUMMON and type filters. Families: projectile, wither_skull_dangerous. Listed events: 1 (minecraft:explode). Check Education version support. */
    //% subcategory="Projectiles and Effects"
    //% group="Registry"
    //% weight=70
    //% blockId=mcfunction_entitie_registry_minecraft_wither_skull_dangerous
    //% block="entity minecraft:wither_skull_dangerous"
    export function witherSkullDangerous(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:wither_skull_dangerous");
    }

    /** Registry: Entity minecraft:zombie_villager_v2. Entity ID for SUMMON and type filters. Families: armorer, baby_undead, butcher, cartographer, cleric, farmer, fisherman, fletcher, leatherworker, librarian, mob, monster, nitwit, shepherd, stone_mason, toolsmith, undead, unskilled, weaponsmith, zombie, zombie_villager. Listed events: 9 (from_village, minecraft:add_biome_and_skin, minecraft:as_baby …). Check Education version support. */
    //% subcategory="Undead Monsters"
    //% group="Registry"
    //% weight=69
    //% blockId=mcfunction_entitie_registry_minecraft_zombie_villager_v2
    //% block="entity minecraft:zombie_villager_v2"
    export function zombieVillagerV2(): MCFunctionFields.EntityValue {
        return MCFunctionFields.entity("minecraft:zombie_villager_v2");
    }

}

