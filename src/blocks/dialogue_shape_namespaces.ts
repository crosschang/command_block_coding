/** One DIALOGUE toolbox category, with C-shaped and single-block groups.
 * C-shaped: file / scene / button / OPEN / CLOSE (callback/handler blocks).
 * One-block: value reporters, fixed-slot alternatives and single statements.
 * All APIs delegate to preserved DialogueFile implementations; AST is unchanged.
 */

//% color=#B97132 weight=85 icon="\uf086" block="DIALOGUE"
//% groups='["C-shaped","Single Block"]'
namespace DialogueC {
    /** Defines a dialogue JSON file with a file identifier, format version and contained scenes. */
    //% group="C-shaped" weight=150
    //% blockId=mcresource_shape_c_file
    //% block="Dialogue JSON file $fileId format $formatVersion"
    //% fileId.shadow="text" fileId.defl="npc/intro"
    //% formatVersion.shadow="text" formatVersion.defl="1.20.80"
    //% blockAllowMultiple=1
    //% topblock=true
    export function file(fileId: string, formatVersion: string, handler: () => void): void {
        DialogueFile.define(fileId,formatVersion,handler);
    }

    /** Defines a dialogue scene with its identifier, NPC name, message and nested actions. */
    //% group="C-shaped" weight=149
    //% blockId=mcresource_shape_c_scene
    //% block="SCENE (C-shaped) $sceneTag NPC name $npcName text $message"
    //% sceneTag.shadow="text" sceneTag.defl="intro"
    //% npcName.shadow="mcresource_text_plain"
    //% message.shadow="mcresource_text_translate"
    //% handlerStatement=1
    //% inlineInputMode=external
    export function scene(sceneTag: string, npcName: ResourceText.Value,
        message: ResourceText.Value, handler: () => void): void {
        DialogueFile.scene(sceneTag,npcName,message,handler);
    }

    //% group="C-shaped" weight=148
    /** A scene can have up to six buttons. */
    //% blockId=mcresource_shape_c_button
    //% block="BUTTON (C-shaped) name $name"
    //% name.shadow="mcresource_text_plain"
    //% handlerStatement=1
    //% inlineInputMode=external
    export function button(name: ResourceText.Value, handler: () => void): void {
        DialogueFile.button(name,handler);
    }

    /** Adds a transition to the specified dialogue scene. */
    //% group="C-shaped" weight=147
    //% blockId=mcresource_shape_c_button_next_scene
    //% block="next scene $sceneTag"
    //% sceneTag.shadow="text" sceneTag.defl="next_scene"
    export function nextScene(sceneTag: string): void {
        DialogueFile.nextScene(sceneTag);
    }

    /** Contains commands to run when the NPC dialogue opens. */
    //% group="C-shaped" weight=146
    //% blockId=mcresource_shape_c_open_section
    //% block="OPEN (C-shaped) when NPC dialogue opens"
    //% handlerStatement=1
    export function openSection(handler: () => void): void {
        DialogueFile.openSection(handler);
    }

    /** Contains commands to run when the NPC dialogue closes. */
    //% group="C-shaped" weight=145
    //% blockId=mcresource_shape_c_close_section
    //% block="CLOSE (C-shaped) when NPC dialogue closes"
    //% handlerStatement=1
    export function closeSection(handler: () => void): void {
        DialogueFile.closeSection(handler);
    }
        }

//% color=#6484A5 weight=84 icon="\uf0c9" block="DIALOGUE single block"
//% groups='["Scenes","Buttons","Events","Commands"]'
        namespace DialogueOne {
    /** Defines a dialogue scene with its NPC name, message and up to six button choices. */
    //% group="Single Block" blockNamespace=DialogueC weight=150
    //% blockId=mcresource_shape_one_scene_choices
    //% block="scene choices $sceneTag NPC name $npcName text $message | button 1 $choice1 || button 2 $choice2 | button 3 $choice3 | button 4 $choice4 | button 5 $choice5 | button 6 $choice6"
    //% expandableArgumentMode=enabled
    //% inlineInputMode=external
    //% sceneTag.shadow="text" sceneTag.defl="intro"
    //% npcName.shadow="mcresource_text_plain"
    //% message.shadow="mcresource_text_translate"
    //% choice1.shadow="mcresource_shape_one_button_choice"
    //% choice2.shadow="mcresource_shape_one_button_choice"
    //% choice3.shadow="mcresource_shape_one_button_choice"
    //% choice4.shadow="mcresource_shape_one_button_choice"
    //% choice5.shadow="mcresource_shape_one_button_choice"
    //% choice6.shadow="mcresource_shape_one_button_choice"
    export function choices(sceneTag: string, npcName: ResourceText.Value,
        message: ResourceText.Value, choice1: DialogueFile.ChoiceValue,
        choice2?: DialogueFile.ChoiceValue, choice3?: DialogueFile.ChoiceValue, choice4?: DialogueFile.ChoiceValue,
        choice5?: DialogueFile.ChoiceValue, choice6?: DialogueFile.ChoiceValue): void {
        DialogueFile.sceneChoices(sceneTag,npcName,message,choice1,choice2,choice3,choice4,choice5,choice6);
    }

    /** Defines a scene with optional open and close actions and up to six buttons. */
    //% group="Single Block" blockNamespace=DialogueC weight=151
    //% blockId=mcresource_shape_one_scene_typed
    //% block="SCENE $sceneTag NPC $npcName text $message | OPEN $open | CLOSE $close | BUTTON 1 $button1 || BUTTON 2 $button2 | BUTTON 3 $button3 | BUTTON 4 $button4 | BUTTON 5 $button5 | BUTTON 6 $button6"
    //% expandableArgumentMode=enabled
    //% inlineInputMode=external
    //% sceneTag.shadow="text" sceneTag.defl="intro"
    //% npcName.shadow="mcresource_text_plain"
    //% message.shadow="mcresource_text_translate"
    //% open.shadow="mcresource_shape_one_open_none"
    //% close.shadow="mcresource_shape_one_close_none"
    //% button1.shadow="mcresource_shape_one_button_none"
    //% button2.shadow="mcresource_shape_one_button_none"
    //% button3.shadow="mcresource_shape_one_button_none"
    //% button4.shadow="mcresource_shape_one_button_none"
    //% button5.shadow="mcresource_shape_one_button_none"
    //% button6.shadow="mcresource_shape_one_button_none"
    export function typed(sceneTag: string, npcName: ResourceText.Value,
        message: ResourceText.Value, open: DialogueFile.OpenSlotValue, close: DialogueFile.CloseSlotValue,
        button1: DialogueFile.ChoiceValue, button2?: DialogueFile.ChoiceValue, button3?: DialogueFile.ChoiceValue,
        button4?: DialogueFile.ChoiceValue, button5?: DialogueFile.ChoiceValue, button6?: DialogueFile.ChoiceValue): void {
        DialogueFile.typedScene(sceneTag,npcName,message,open,close,button1,button2,button3,button4,button5,button6);
    }

    /** Creates a dialogue button with a displayed label and up to three command lines. */
    //% group="Single Block" blockNamespace=DialogueC weight=147
    //% blockId=mcresource_shape_one_button_choice
    //% block="button choice name $name run $command || next command $command2 | next command $command3"
    //% expandableArgumentMode=enabled
    //% inlineInputMode=external
    //% name.shadow="mcresource_text_plain"
    //% command.shadow="text" command.defl="give @initiator minecraft:gold_ingot"
    //% command2.shadow="text"
    //% command3.shadow="text"
    export function choice(name: ResourceText.Value, command: string,
        command2?: string, command3?: string): DialogueFile.ChoiceValue {
        return DialogueFile.buttonChoice(name,command,command2,command3);
    }

    /** Leaves the optional dialogue button unassigned. */
    //% group="Single Block" blockNamespace=DialogueC weight=146
    //% blockId=mcresource_shape_one_button_none
    //% block="no BUTTON"
    export function none(): DialogueFile.ChoiceValue {
        return DialogueFile.buttonNone();
    }

    /** Creates the list of commands to execute when the scene opens. */
    //% group="Single Block" blockNamespace=DialogueC weight=143
    //% blockId=mcresource_shape_one_open_slot
    //% block="OPEN || command 1 $line1 | command 2 $line2 | command 3 $line3 | command 4 $line4"
    //% expandableArgumentMode=enabled
    //% inlineInputMode=external
    //% line1.shadow="text" line1.defl="say scene opened"
    //% line2.shadow="text"
    //% line3.shadow="text"
    //% line4.shadow="text"
    export function open(line1?: string, line2?: string, line3?: string,
        line4?: string): DialogueFile.OpenSlotValue {
        return DialogueFile.openSlot(line1,line2,line3,line4);
    }

    /** Creates the list of commands to execute when the scene closes. */
    //% group="Single Block" blockNamespace=DialogueC weight=142
    //% blockId=mcresource_shape_one_close_slot
    //% block="CLOSE || command 1 $line1 | command 2 $line2 | command 3 $line3 | command 4 $line4"
    //% expandableArgumentMode=enabled
    //% inlineInputMode=external
    //% line1.shadow="text" line1.defl="say scene closed"
    //% line2.shadow="text"
    //% line3.shadow="text"
    //% line4.shadow="text"
    export function close(line1?: string, line2?: string, line3?: string,
        line4?: string): DialogueFile.CloseSlotValue {
        return DialogueFile.closeSlot(line1,line2,line3,line4);
    }

    /** Leaves the scene's open actions unassigned. */
    //% group="Single Block" blockNamespace=DialogueC weight=141
    //% blockId=mcresource_shape_one_open_none
    //% block="no OPEN"
    export function openNone(): DialogueFile.OpenSlotValue {
        return DialogueFile.openNone();
    }

    /** Leaves the scene's close actions unassigned. */
    //% group="Single Block" blockNamespace=DialogueC weight=140
    //% blockId=mcresource_shape_one_close_none
    //% block="no CLOSE"
    export function closeNone(): DialogueFile.CloseSlotValue {
        return DialogueFile.closeNone();
    }

    /** Adds a raw command line to the current dialogue button. */
    //% group="Single Block" blockNamespace=DialogueC weight=105
    //% blockId=mcresource_shape_one_button_command
    //% block="button command $line"
    //% line.shadow="text" line.defl="give @initiator minecraft:gold_ingot"
    export function command(line: string): void {
        DialogueFile.buttonCommand(line);
    }

    /** Adds a raw command line to the current OPEN or CLOSE section. */
    //% group="Single Block" blockNamespace=DialogueC weight=104
    //% blockId=mcresource_shape_one_section_command
    //% block="scene OPEN / CLOSE command $line"
    //% line.shadow="text" line.defl="say hello"
    export function sectionCommand(line: string): void {
        DialogueFile.sectionCommand(line);
    }

    /** Adds a raw command line that executes when the dialogue opens. */
    //% group="Single Block" blockNamespace=DialogueC weight=103
    //% blockId=mcresource_shape_one_on_open
    //% block="on open command $line"
    //% line.shadow="text" line.defl="say dialogue opened"
    export function onOpen(line: string): void {
        DialogueFile.onOpen(line);
    }

    /** Adds a raw command line that executes when the dialogue closes. */
    //% group="Single Block" blockNamespace=DialogueC weight=102
    //% blockId=mcresource_shape_one_on_close
    //% block="on close command $line"
    //% line.shadow="text" line.defl="say dialogue closed"
    export function onClose(line: string): void {
        DialogueFile.onClose(line);
    }
        }
