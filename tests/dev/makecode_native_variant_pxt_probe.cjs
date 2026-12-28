// Official PXT 13.2.21 compiler + exact target.js snapshot, no Minecraft execution.
// Run with pxt-core@13.2.21 available to Node:
// node tests/dev/makecode_native_variant_pxt_probe.cjs /path/to/target.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'pxt.json'), 'utf8'));
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'registry/source/makecode/native_ids_2.2.14.json'), 'utf8'));
assert(process.argv[2], 'Pass the official target.js snapshot.');
const source = fs.readFileSync(process.argv[2], 'utf8');
assert.equal(crypto.createHash('sha256').update(source).digest('hex'), catalog.sourceSha256);
const target = JSON.parse(source.replace(/^var pxtTargetBundle = /, '').trim().replace(/;$/, ''));
assert.equal(target.versions.target, manifest.targetVersions.target);
assert.equal(target.versions.pxt, '13.2.21');
const pxtPackage = require.resolve('pxt-core/package.json');
assert.equal(JSON.parse(fs.readFileSync(pxtPackage, 'utf8')).version, target.versions.pxt);
require(path.join(path.dirname(pxtPackage), 'built/pxt.js'));
const {pxt, pxtc} = global;
pxt.setAppTarget(target);
// The official UI option generator excludes blockHidden enums, even when the
// compiler/decompiler accepts their underlying constant. The target bundles
// compact symbols without qName/namespace/name; restore those fields just as PXT does.
const pickerApis = target.apiInfo['libs/core'].apis;
for (const [qName, symbol] of Object.entries(pickerApis.byQName)) {
    const i=qName.lastIndexOf('.');
    symbol.qName=qName;
    symbol.namespace=i<0?'':qName.slice(0,i);
    symbol.name=qName.slice(i+1);
}
for (const [kind, qName, expected] of [
    ['item','blocks.item',353], ['block','blocks.block',767],
    ['animal','mobs.animal',45], ['monster','mobs.monster',42]
]) {
    const param=pxt.blocks.compileInfo(pickerApis.byQName[qName]).parameters[0];
    const options=pxt.blocks.getGridPickerDropdownValues(pickerApis,param).map(s=>s.qName);
    assert.equal(options.length,expected);
    assert.deepEqual(new Set(options),new Set(catalog.entries.filter(e=>e.kind===kind&&!e.hidden).map(e=>e.enumMember)));
    if(kind==='item'){
        assert.equal(options[0],'Item.IronShovel');
        assert(!options.includes('Item.Bed')&&!options.includes('Item.RedBed'));
    } else if(kind==='block') assert(options.includes('Block.Bed'));
}
console.log('PASS: official visible picker counts 353 items / 767 blocks / 45 animals / 42 monsters; item bed variants hidden.');
const fileSystem = {}, sourceFiles = [];
const add = (f, text) => { assert.equal(typeof text, 'string', f); fileSystem[f] = text; sourceFiles.push(f); };
// Match the target's core + builder dependencies (builder requires shapes).
for (const id of ['core', 'shapes', 'builder']) {
    const pkg = target.bundledpkgs[id];
    for (const f of JSON.parse(pkg['pxt.json']).files.filter(f=>f.endsWith('.ts')))
        add('pxt_modules/'+id+'/'+f, pkg[f]);
}
for (const f of manifest.files.filter(f=>f.endsWith('.ts')))
    add('pxt_modules/'+manifest.name+'/'+f, fs.readFileSync(path.join(root,f),'utf8'));
// Separate MakeCode student-program fixture. Never overwrite the Extension main.ts.
add('main.ts', `player.onChat("qa", function () {
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeItem(RED_BED))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeItem(BED_ITEM), Command.giveCount(2), Command.giveData(0))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeItem(MUSHROOM14))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeItem(EMPTY_LOCATOR_MAP))
    Command.setblock(MCFunctionPositionFields.absolute(1, 64, 2), MCFunctionBlockLibrary.fromMakeCodeBlock(MUSHROOM14))
    Command.setblock(MCFunctionPositionFields.absolute(1, 64, 2), MCFunctionBlockLibrary.fromMakeCodeBlock(TALLGRASS))
    Command.setblock(MCFunctionPositionFields.absolute(1, 64, 2), MCFunctionBlockLibrary.fromMakeCodeBlock(BANNER))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeBlock(BED), Command.giveCount(1), Command.giveData(14))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeBlock(DIAMOND_BLOCK))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromBlock(MCFunctionBlockLibrary.standingSign()))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromBlock(MCFunctionBlockLibrary.fromMakeCodeBlock(MUSHROOM14)))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromBlock(MCFunctionBlockLibrary.custom("lesson:custom")))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.custom("minecraft:diamond_sword"))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.custom(MCFunctionItemLibrary.bread()))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.custom(MCFunctionBlockLibrary.standingSign()))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.custom(MCFunctionBlockLibrary.fromMakeCodeBlock(MUSHROOM14)))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.custom(MCFunctionBlockLibrary.custom("lesson:custom")))
    ExecuteC.execute(function () {
        ExecuteC.runC(function () { Command.say("QA") })
    })
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.say("QA"))
    Command.worldBuilder()
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.abilityMayfly(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), MCFunctionFields.BooleanLiteral.True))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.worldBuilder())
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.immutableWorld(MCFunctionFields.BooleanLiteral.False))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.removeEntity(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.agentInteract(MCFunctionAST.AgentDirection.Forward))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.codeBuilderNavigate(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), true, "https://minecraft.makecode.com/#editor"))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.codeBuilderReset(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.takePicture(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.takePicture(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.takePictureSourcePosition(MCFunctionPositionFields.absolute(0, -55, 0))))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.takePicture(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.takePictureSourceCamera(Command.takePictureNearestCamera())))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.resourceUriConfigure(Command.resourceUriTargetDefault(), "https://minecraft.makecode.com/"))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.resourceUriConfigure(Command.resourceUriTargetNamed("CBX_RUN_QA"), "https://education.minecraft.net/"))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.resourceUriClearTarget(Command.resourceUriTargetDefault()))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.resourceUriClearTarget(Command.resourceUriTargetNamed("CBX_RUN_QA")))
    ExecuteOne.execute(Command.executeEnd(), MCFunctionExecuteRun.resourceUriClear())
})
DialogueC.file("qa/dialogue", "1.20.80", function () {
    DialogueC.scene("intro", ResourceText.plain("NPC"), ResourceText.plain("Hello"), function () {
        DialogueC.button(ResourceText.plain("Next"), function () {
            DialogueOne.buttonCommandRun(MCFunctionExecuteRun.say("QA"))
            DialogueC.nextScene("next")
        })
    })
    DialogueOne.typed("next", ResourceText.plain("NPC"), ResourceText.plain("Next scene"),
        DialogueOne.openRun(MCFunctionExecuteRun.say("Opened")), DialogueOne.closeNone(),
        DialogueOne.buttonRun(ResourceText.plain("OK"), MCFunctionExecuteRun.say("OK")))
})
// Dialogue resource locales: explicit dropdown, direct text and omitted language.
LanguageFile.define(ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.English), function () {
    LanguageFile.entry("dialogue.welcome", "Welcome")
})
LanguageFile.define(ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.Japanese), function () {
    LanguageFile.entry("dialogue.welcome", "Welcome")
})
player.onChat("qa_dialogue_locale", function () {
    ResourceFiles.setPreviewLanguage(ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.FrenchCanada))
    ResourceFiles.previewLiveDialogue("intro")
    ResourceFiles.previewLiveDialogue("intro", ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.Ukrainian))
    ResourceFiles.openNpcDialogue("intro", ResourceFiles.dialogueLocale(ResourceFiles.DialogueLanguage.ChineseTraditional))
    ResourceFiles.previewLiveDialogue("intro", "de_DE")
    ResourceFiles.setPreviewLanguage("xx_YY")
    player.say(ResourceFiles.diagnostics())
})
// Shared ID shadows, original defaults and legacy direct APIs (compile only).
player.onChat("qa_id_shadows", function () {
    Command.agentCollect()
    Command.agentCollect(MCFunctionItemLibrary.whiteWoolInput("minecraft:white_wool"))
    Command.agentSetItem(1, MCFunctionItemLibrary.orangeWoolInput("minecraft:orange_wool"), 1, 0)
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionFields.itemIdTextShadow("minecraft:stone"))
    Command.summon(MCFunctionFields.entityInput("minecraft:zombie"))
    Command.summon(MCFunctionEntityLibrary.custom("minecraft:zombie"), "", MCFunctionPositionFields.relative(0, 0, 0), Command.summonNoOrientation(), MCFunctionSpawnEventLibrary.optionalInput(""))
    Command.eventEntity(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), "minecraft:entity_spawned")
    Command.eventEntity(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), "minecraft:entity_spawned", "minecraft:cow")
    Command.eventEntity(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), "minecraft:entity_spawned", MCFunctionEntityLibrary.cowInput("minecraft:cow"))
    Command.gamerule(Command.gameruleIntegerAction(MCFunctionGameruleLibrary.randomTickSpeedInput("randomtickspeed"), 1))
    Command.gamerule(Command.gameruleEnumAction(MCFunctionGameruleLibrary.playerWaypointsInput("playerwaypoints"), "everyone"))
    Command.fog(MCFunctionFields.targetSelector(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())), Command.fogPush(MCFunctionFogLibrary.defaultFogInput("minecraft:fog_default"), "qa"))
    Command.cameraSet(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionCameraPresetLibrary.firstPersonInput("minecraft:first_person"))
    Command.cameraSet(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), Command.cameraPresetCustom("lesson:old"))
    Command.clear(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
    Command.effect(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), Command.effectClear())
    Command.stopSound(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))
})
// Compile/decompile-only compatibility fixture for the 8 hidden Preview blocks.
// Do not run this fixture in-game: readbacks must be consumed in a later event.
player.onChat("qa_hidden_preview", function () {
    let packTicket = Preview.requestPackCount(MCFunctionAST.PackStackType.Server)
    let weatherTicket = Preview.requestWeather()
    let biomeTicket = Preview.requestClosestBiome("minecraft:plains")
    let packResult = Preview.readQuery(packTicket)
    let weatherResult = Preview.readQuery(weatherTicket)
    let biomeResult = Preview.readQuery(biomeTicket)
    player.say(Preview.queryStatus(packResult))
    player.say(Preview.packCount(packResult))
    player.say(Preview.weatherText(weatherResult))
    Command.setblock(Preview.biomePosition(biomeResult), MCFunctionBlockLibrary.fromMakeCodeBlock(DIAMOND_BLOCK))
})`);
const opts = {
    fileSystem, sourceFiles, target:{...target.compile,isNative:false,preferredEditor:'blocksprj'},
    name:'cbx-native-variant-probe', ast:true, jres:{}, allowedArgumentTypes:['number','boolean','string']
};
const result = pxtc.compile(opts);
assert(result.success, JSON.stringify(result.diagnostics));
assert.equal(result.diagnostics.length, 0);
assert(result.outfiles['binary.js']);
require('./registry_id_flyout_regression.cjs').verifyPxtApis(pxtc.getApiInfo(result.ast, opts.jres));
require('./registry_navigation_regression.cjs').verifyPxtApis(pxtc.getApiInfo(result.ast, opts.jres));
require('./command_navigation_regression.cjs').verifyPxtApis(pxtc.getApiInfo(result.ast, opts.jres));
require('./dialogue_navigation_regression.cjs').verifyPxtApis(pxtc.getApiInfo(result.ast, opts.jres));
require('./preview_navigation_regression.cjs').verifyPxtApis(pxtc.getApiInfo(result.ast, opts.jres));
require('./id_shadow_regression.cjs').verifyPxtApis(pxtc.getApiInfo(result.ast, opts.jres));
const dc = pxtc.decompile(result.ast, opts, 'main.ts', true);
assert(dc.success, JSON.stringify(dc.diagnostics));
assert.equal(dc.diagnostics.length, 0);
const xml = dc.outfiles['main.blocks'];
if (process.env.CBX_PROBE_XML) fs.writeFileSync(process.env.CBX_PROBE_XML, xml);
for (const value of ['Item.RedBed','Item.Bed','Item.EmptyLocatorMap','Block.Mushroom14','Block.Tallgrass','Block.Banner','Block.Bed','Block.DiamondBlock'])
    assert(xml.includes('>'+value+'</field>'), value+' not preserved in block XML');
assert(xml.includes('type="mcfunction_native_item_id"'));
assert(xml.includes('type="mcfunction_native_block_id"'));
assert(xml.includes('type="minecraftBlock"')); // block value nested in the unchanged item numeric socket
assert(xml.includes('type="minecraftItem"'));
assert(xml.includes('type="mcfunction_native_block_item_id"'));
assert(xml.includes('type="mcfunction_item_from_block_id"'));
assert(xml.includes('type="mcfunction_item_custom_id"'));
assert(xml.includes('minecraft:diamond_sword')||xml.includes('minecraft&#58;diamond_sword'));
assert(xml.includes('type="mcfunction_item_registry_minecraft_bread"'));
// Verify all five new inputs occupy the same itemId socket, with the default text shadow.
const mergedInputs=[...xml.matchAll(/<(?:block|shadow) type="mcfunction_item_custom_id"[^>]*>\s*<value name="itemId">([\s\S]*?)<\/value>/g)].map(m=>m[1]);
assert.equal(mergedInputs.length,5);
for(const input of mergedInputs) assert(input.includes('<shadow type="text"'));
for(const identity of ['minecraft:diamond_sword','mcfunction_item_registry_minecraft_bread',
    'mcfunction_block_registry_minecraft_standing_sign','mcfunction_native_block_id','mcfunction_block_custom_id'])
    assert.equal(mergedInputs.filter(input=>input.includes(identity)||input.includes(identity.replace(':','&#58;'))).length,1,identity);

assert(xml.includes('type="mcfunction_block_registry_minecraft_standing_sign"'));
assert(xml.includes('lesson&#58;custom') || xml.includes('lesson:custom'));
for (const id of ['mcfunction_execute_c_root','mcfunction_execute_one_execute','mcfunction_execute_run_group_say','command_worldbuilder','mcfunction_execute_run_group_agent_interact','mcfunction_execute_run_group_codebuilder_navigate','mcfunction_execute_run_group_codebuilder_reset','mcfunction_execute_run_group_ability_mayfly','mcfunction_execute_run_group_worldbuilder','mcfunction_execute_run_group_immutableworld','mcfunction_execute_run_group_remove_entity','mcfunction_execute_run_group_takepicture','mcfunction_takepicture_source_position','mcfunction_takepicture_source_camera','mcfunction_execute_run_group_resourceuri_configure','mcfunction_execute_run_group_resourceuri_clear_target','mcfunction_execute_run_group_resourceuri_clear','mcfunction_resourceuri_target_default','mcfunction_resourceuri_target_named'])
    assert(xml.includes('type="'+id+'"'),id+' not preserved in block XML');
for (const id of [
    'mcresource_shape_c_file','mcresource_shape_c_scene','mcresource_shape_c_button','mcresource_shape_c_button_next_scene',
    'mcresource_shape_one_scene_typed','mcresource_shape_one_open_execute_run','mcresource_shape_one_close_none',
    'mcresource_shape_one_button_execute_run','mcresource_shape_one_button_command_run'
]) assert(xml.includes('type="'+id+'"'),id+' not preserved in block XML');
require('./preview_navigation_regression.cjs').verifyLegacyXml(xml);
require('./dialogue_navigation_regression.cjs').verifyLanguageXml(xml);
require('./id_shadow_regression.cjs').verifyXml(xml);
for (const id of ['mcfunction_item_input_white_wool','mcfunction_item_input_orange_wool','mcfunction_entity_input_cow','mcfunction_gamerule_input_randomtickspeed','mcfunction_gamerule_input_playerwaypoints','mcfunction_fog_input_default','mcfunction_camera_input_first_person','mcfunction_spawn_event_input_optional','mcfunction_item_id_text_shadow','mcfunction_entity_select','mcfunction_camera_preset_custom']) assert(xml.includes('type="'+id+'"'),id+' lost in decompile');
assert(!xml.includes('type="typescript_statement"'));
console.log('PASS: official PXT '+target.versions.pxt+' / Minecraft '+target.versions.target+
    ' compiled all extension TS files with 35 representative command calls plus C-shaped and single-block Dialogue fixtures; JS → block XML preserved native values, Registry connection, custom ID and Dialogue block IDs, no diagnostics.');
console.log('Not a live editor round trip or Minecraft runtime test.');

const localizedApis=pxtc.getApiInfo(result.ast, opts.jres);
require('./dialogue_navigation_regression.cjs').verifyLocalizedPxtApis(localizedApis)
    .then(()=>require('./registry_navigation_regression.cjs').verifyLocalizedPxtApis(localizedApis))
    .then(()=>require('./id_shadow_regression.cjs').verifyLocalizedPxtApis(localizedApis))
    .catch(e => { console.error(e); process.exitCode = 1; });
