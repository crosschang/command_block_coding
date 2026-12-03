/**
 * Minecraft command AST core.
 * Command meaning lives here, not in block text or raw strings.
 */
namespace MCFunctionAST {
    export enum CommandKind {
        Raw = 0,
        Say = 1,
        McFunction = 2,
        Give = 3,
        Teleport = 4,
        Summon = 5,
        Effect = 6,
        Tag = 7,
        GameMode = 8,
        Kill = 9,
        Clear = 10,
        SetBlock = 11,
        Fill = 12,
        Clone = 13,
        Particle = 14,
        PlaySound = 15,
        StopSound = 16,
        Music = 17,
        Gamerule = 18,
        Enchant = 19,
        CameraShake = 20,
        Tell = 21,
        Time = 22,
        Weather = 23,
        Difficulty = 24,
        Hud = 25,
        InputPermission = 26,
        Camera = 27,
        SpawnPoint = 28,
        SetWorldSpawn = 29,
        ClearSpawnPoint = 30,
        Damage = 31,
        Event = 32,
        ControlScheme = 33,
        AimAssist = 34,
        PlayAnimation = 35,
        Fog = 36,
        Ride = 37,
        Dialogue = 38,
        Scoreboard = 39,
        Execute = 40,
        Title = 41,
        ReplaceItem = 42,
        Ability = 43,
        WorldBuilder = 44,
        ImmutableWorld = 45,
        Comment = 46,
        TellRaw = 47,
        TitleRaw = 48,
        Xp = 49,
        Structure = 50,
        TickingArea = 51,
        Schedule = 52,
        Loot = 53,
        SpreadPlayers = 54,
        Locate = 55
    }

    export interface CommandNode {
        kind: CommandKind;
    }
}
