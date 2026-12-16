// Stage 8, batch 9. Use qa8audio <case> <variant> in UsedThis.
// Use variant 0 unless another value is listed below.
// 59: Keep a second listener near the host. Only the host is targeted.
// 60: Compare near and far listening positions against the fixed sound origin.
// 61/62: Start both records with "qa8audio 90 1" and "qa8audio 90 2".
// Confirm both are audible before testing. After 61, use 91 to stop the remaining record.
// 63/64: Play 63, queue 64 while the first track is playing, then listen through the transition.
// 65: Start 63 and "qa8audio 90 2" before stopping the music. Use 91 afterward.
// 66: Start 63, run 66 to lower the volume, and "qa8audio 66 1" to restore it.
// Use 65 to stop the music between cases. Built-in tracks need no test pack.
player.onChat("qa8audio", function (test, variant) {
    let audioTarget = MCFunctionFields.self(MCFunctionFields.noSelectorCondition())
    if (test == 59) {
        Command.playSound(MCFunctionSoundLibrary.notePling(), audioTarget)
    } else if (test == 60) {
        Command.playSound(
            MCFunctionSoundLibrary.notePling(),
            audioTarget,
            MCFunctionPositionFields.absolute(17.5, 220, 52.5),
            Command.soundVolume(0.8),
            Command.soundPitch(1.5),
            Command.soundMinimumVolume(0.2)
        )
    } else if (test == 61) {
        Command.stopSound(audioTarget, MCFunctionSoundLibrary.recordCat())
    } else if (test == 62) {
        Command.stopSound(audioTarget)
    } else if (test == 63) {
        Command.music(Command.musicPlayback(
            Command.MusicPlaybackChoice.Play,
            MCFunctionMusicLibrary.record11(),
            Command.musicVolumeOption(1),
            Command.musicFadeOption(0),
            Command.musicRepeatOption(Command.MusicRepeatChoice.PlayOnce)
        ))
    } else if (test == 64) {
        Command.music(Command.musicPlayback(
            Command.MusicPlaybackChoice.Queue,
            MCFunctionMusicLibrary.recordCat(),
            Command.musicVolumeOption(1),
            Command.musicFadeOption(0),
            Command.musicRepeatOption(Command.MusicRepeatChoice.PlayOnce)
        ))
    } else if (test == 65) {
        Command.music(Command.musicStopAction(Command.musicFadeOption(0)))
    } else if (test == 66) {
        if (variant == 1) {
            Command.music(Command.musicSetVolumeAction(1))
        } else {
            Command.music(Command.musicSetVolumeAction(0.2))
        }
    } else if (test == 90) {
        if (variant == 1) {
            Command.playSound(MCFunctionSoundLibrary.recordCat(), audioTarget)
        } else if (variant == 2) {
            Command.playSound(MCFunctionSoundLibrary.recordBlocks(), audioTarget)
        }
    } else if (test == 91) {
        Command.stopSound(audioTarget, MCFunctionSoundLibrary.recordBlocks())
    } else if (test == 92) {
        Command.stopSound(audioTarget, MCFunctionSoundLibrary.notePling())
    }
})
