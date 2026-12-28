'use strict';
// PXT toolbox XML from the pinned compiler's own toolbox generator + mock AST
// execution. No game/editor session is opened by this test.
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const root=path.resolve(__dirname,'../..');
const groups=[
 ['mcfunction_item_custom_id','minecraft:stone','mcfunction_selector_hasitem_filter:item mcfunction_selector_hasitem_advanced:item mcfunction_execute_run_give:item mcfunction_execute_run_group_give:item mcfunction_execute_run_give_full:item command_give:item mcfunction_clear_item:item command_replaceitem_unified:item command_replaceitem_block:item command_replaceitem_entity:item mcfunction_loot_item_tool:item'],
 ['mcfunction_block_custom_id','minecraft:stone','mcfunction_item_from_block_id:block mcfunction_item_component_can_destroy:blockValue mcfunction_item_component_can_place_on:blockValue mcfunction_execute_if_block:block mcfunction_execute_if_block_states:block mcfunction_execute_run_setblock:block mcfunction_execute_run_fill:block mcfunction_execute_run_group_setblock:block mcfunction_execute_run_group_fill:block mcfunction_execute_run_setblock_full:block mcfunction_execute_run_fill_full:block mcfunction_execute_c_if_block:block command_setblock:block mcfunction_fill_replace_only:block command_fill:block mcfunction_clone_mask_filtered:block mcfunction_testforblock_check:block'],
 ['mcfunction_entity_custom_id','minecraft:zombie','mcfunction_selector_entity_type_condition:entity mcfunction_execute_run_summon:entity mcfunction_execute_run_group_summon:entity mcfunction_execute_run_summon_simple_full:entity mcfunction_execute_run_summon_advanced:entity mcfunction_summon_unified:entity mcfunction_summon_simple:entity mcfunction_summon_advanced:entity mcfunction_ride_action_summon_rider:entity mcfunction_ride_action_summon_ride:entity'],
 ['mcfunction_item_input_white_wool','minecraft:white_wool','command_agent_collect:itemId'],
 ['mcfunction_item_input_orange_wool','minecraft:orange_wool','command_agent_setitem:itemId'],
 ['mcfunction_entity_input_cow','minecraft:cow','mcfunction_execute_run_group_event:ownerEntityId command_event_entity:ownerEntityId'],
 ['mcfunction_particle_custom_id','minecraft:basic_flame_particle','mcfunction_execute_run_group_particle:particle command_particle:particle'],
 ['mcfunction_sound_custom_id','random.click','command_playsound:sound command_stopsound:sound mcfunction_execute_run_group_playsound:sound mcfunction_execute_run_group_stopsound:sound'],
 ['mcfunction_effect_custom_id','speed','mcfunction_effect_action_apply:effect mcfunction_effect_action_clear:effect'],
 ['mcfunction_enchantment_direct','sharpness','mcfunction_execute_run_group_enchant:enchantment command_enchant:enchantment'],
 ['mcfunction_gamerule_direct','keepinventory','mcfunction_gamerule_query_action:rule mcfunction_gamerule_boolean_action:rule cbxq4_request_gamerule:rule'],
 ['mcfunction_gamerule_input_randomtickspeed','randomtickspeed','mcfunction_gamerule_integer_action:rule'],
 ['mcfunction_gamerule_input_playerwaypoints','playerwaypoints','mcfunction_gamerule_enum_action:rule'],
 ['mcfunction_music_custom_id','record.cat','command_music_play:track command_music_queue:track mcfunction_music_playback_action:track'],
 ['mcfunction_fog_input_default','minecraft:fog_default','mcfunction_fog_action_push:fogId'],
 ['mcfunction_camera_input_first_person','minecraft:first_person','command_camera_set:preset command_camera_set_advanced:preset command_camera_set_facing:preset command_camera_set_ease_rotation:preset command_camera_set_ease_facing:preset command_camera_set_default:preset command_camera_set_ease_default:preset command_camera_set_unified:preset mcfunction_camera_action_set:preset mcfunction_camera_action_set_compact:preset mcfunction_camera_action_set_composed:preset mcfunction_camera_action_set_grammar:preset mcfunction_camera_action_set_chain:preset'],
 ['mcfunction_spawn_event_input_optional','','mcfunction_execute_run_summon_advanced:spawnEvent mcfunction_summon_unified:spawnEvent mcfunction_summon_advanced:spawnEvent mcfunction_ride_summon_ride_options:eventId mcfunction_ride_summon_rider_options:eventId'],
 ['mcfunction_family_custom_id','monster','mcfunction_selector_family_filter:family'],
 ['mcfunction_animation_custom_id','animation.creeper.swelling','command_playanimation:animation mcfunction_execute_run_group_playanimation:animation'],
 ['mcfunction_animation_controller_custom_id','controller.animation.creeper.swelling','mcfunction_playanimation_options:controller'],
 ['mcfunction_entity_event_custom_id','minecraft:entity_spawned','command_event_entity:eventId mcfunction_execute_run_group_event:eventId']
];
const adapters={
  'MCFunctionItemLibrary.whiteWoolInput':'MCFunctionItemLibrary.custom',
  'MCFunctionItemLibrary.orangeWoolInput':'MCFunctionItemLibrary.custom',
  'MCFunctionEntityLibrary.cowInput':'MCFunctionEntityLibrary.custom',
  'MCFunctionGameruleLibrary.randomTickSpeedInput':'MCFunctionGameruleLibrary.custom',
  'MCFunctionGameruleLibrary.playerWaypointsInput':'MCFunctionGameruleLibrary.custom',
  'MCFunctionFogLibrary.defaultFogInput':'MCFunctionFogLibrary.custom',
  'MCFunctionCameraPresetLibrary.firstPersonInput':'MCFunctionCameraPresetLibrary.custom',
  'MCFunctionSpawnEventLibrary.optionalInput':'MCFunctionSpawnEventLibrary.custom'
};
const directLabels={
    "MCFunctionItemLibrary.custom": ["item ID $itemId", "아이템 ID $itemId", "アイテム ID $itemId"],
    "MCFunctionBlockLibrary.custom": ["block ID $blockId", "블록 ID $blockId", "ブロック ID $blockId"],
    "MCFunctionEntityLibrary.custom": ["entity ID $entityId", "엔티티 ID $entityId", "エンティティ ID $entityId"],
    "MCFunctionParticleLibrary.custom": ["particle ID $particleId", "파티클 ID $particleId", "パーティクル ID $particleId"],
    "MCFunctionSoundLibrary.custom": ["sound ID $soundId", "소리 ID $soundId", "サウンド ID $soundId"],
    "MCFunctionEffectLibrary.custom": ["effect ID $effectId", "효과 ID $effectId", "効果 ID $effectId"],
    "MCFunctionEnchantmentLibrary.custom": ["enchantment name $name", "마법 부여 이름 $name", "エンチャント名 $name"],
    "MCFunctionGameruleLibrary.custom": ["game rule ID $ruleId", "게임 규칙 ID $ruleId", "ゲームルール ID $ruleId"],
    "MCFunctionMusicLibrary.custom": ["music track ID $trackId", "음악 트랙 ID $trackId", "音楽トラック ID $trackId"],
    "MCFunctionFogLibrary.custom": ["fog ID $id", "안개 ID $id", "フォグ ID $id"],
    "MCFunctionCameraPresetLibrary.custom": ["camera preset ID $presetId", "카메라 프리셋 ID $presetId", "カメラプリセット ID $presetId"],
    "MCFunctionFamilyLibrary.custom": ["entity family $family", "엔티티 계열 $family", "ファミリー $family"],
    "MCFunctionEntityEventLibrary.custom": ["event ID $eventId", "이벤트 ID $eventId", "イベント ID $eventId"],
    "MCFunctionSpawnEventLibrary.custom": ["spawn event ID $eventId", "스폰 이벤트 ID $eventId", "スポーンイベント ID $eventId"],
    "MCFunctionAnimationLibrary.custom": ["animation ID $id", "애니메이션 ID $id", "アニメーション ID $id"],
    "MCFunctionAnimationControllerLibrary.custom": ["animation controller ID $id", "애니메이션 컨트롤러 ID $id", "アニメーションコントローラー ID $id"],
};
async function verifyLocalizedPxtApis(apis){
    const manifest=JSON.parse(fs.readFileSync(path.join(root,'pxt.json'),'utf8'));
    const pkg={id:'this',config:manifest,readFile:f=>fs.readFileSync(path.join(root,f),'utf8'),
        bundledStringsForFile:global.pxt.Package.prototype.bundledStringsForFile};
    const all={...directLabels,...Object.fromEntries(Object.entries(adapters).map(([name,canonical])=>[name,directLabels[canonical]]))};
    for(const [index,lang] of ['ko','ja'].entries()){
        const subset={byQName:Object.fromEntries(Object.keys(all).map(k=>[k,JSON.parse(JSON.stringify(apis.byQName[k]))]))};
        try {
            global.pxt.Util.setUserLanguage(lang);
            const loaded=await global.pxt.Package.prototype.packageLocalizationStringsAsync.call(pkg,lang);
            await global.pxtc.localizeApisAsync(subset,{localizationStringsAsync:async()=>loaded});
            for(const [name,labels] of Object.entries(all)){
                assert.equal(subset.byQName[name].attributes.block,labels[index+1],lang+' '+name);
            }
        } finally {
            global.pxt.Util.setUserLanguage('en');
        }
    }
    console.log('PASS actual PXT package localization: 16 direct ID reporters and 8 default-specific hidden adapters, KO/JA.');
}
function verifyPxtApis(apis) {
    const pxt=global.pxt, info=global.pxtc.getBlocksInfo(apis);
    const by=apis.byQName;
    for(const [name,[en]] of Object.entries(directLabels)){
        assert.equal(by[name].attributes.block,en,name+' EN label');
        assert.equal(by[name].attributes.group,name.startsWith('MCFunctionCameraPresetLibrary.')?'Custom':'Direct Input',name+' existing group');
    }
    // Invoke the original pinned PXT toolbox XML routines, not a rewrite of
    // their default rules. Only the pure ID-shadow path is used with this DOM.
    const runner=fs.readFileSync(path.join(path.dirname(require.resolve('pxt-core/package.json')),'built/tests/blocksrunner.js'),'utf8');
    const start=runner.indexOf('const primitiveTypeRegex = /^(string|number|boolean)$/;');
    const finish=runner.indexOf('exports.createToolboxBlock = createToolboxBlock;',start);
    assert(start>=0&&finish>start,'pinned PXT toolbox source not found');
    const doc=new (require('jsdom').JSDOM)('').window.document;
    const context={exports:{},pxt,document:doc,colorPickerBlock_1:{COLOR_PICKER_BLOCK_TYPE:'makecode_color_picker'}};
    vm.runInNewContext(runner.slice(start,finish+'exports.createToolboxBlock = createToolboxBlock;'.length),context);
    const expected=new Map();
    for(const [shadow,value,parents] of groups){
        for(const pair of parents.split(' ')){
            const [id,param]=pair.split(':');
            const symbol=info.blocksById[id]; assert(symbol,id);
            const p=pxt.blocks.compileInfo(symbol).actualNameToParam[param]; assert(p,pair);
            assert.equal(p.shadowBlockId,shadow,pair);
            // A parent .defl on the custom shadow would incorrectly write a
            // field instead of a nested value. The real PXT output is checked.
            assert(!p.defaultValue,pair+' parent default would replace nested value');
            const node=context.exports.createShadowValue(info,p,undefined,undefined,false,4);
            const inner=node.firstElementChild;
            assert.equal(inner.getAttribute('type'),shadow,pair+' block');
            const text=inner.querySelector('value > shadow[type="text"] > field[name="TEXT"]');
            assert(text,pair+' nested text shadow missing '+node.outerHTML);
            assert.equal(text.textContent,value,pair+' default');
            expected.set(pair,shadow);
        }
    }
    assert.equal(expected.size,85);
    for(const [name,canonical] of Object.entries(adapters)){
        assert(by[name].attributes.blockHidden,name+' must not create a toolbox duplicate');
        assert.equal(by[name].attributes.block,by[canonical].attributes.block,name+' visual label');
        assert.equal(by[name].retType,by[canonical].retType,name+' output type');
        for(const lang of ['ko','ja']){
            const table=JSON.parse(fs.readFileSync(path.join(root,'_locales',lang,'command_block_coding-strings.json'),'utf8'));
            assert.equal(table[name+'|block'],table[canonical+'|block'],name+' '+lang);
        }
    }
    for(const k of ['MCFunctionFields.itemIdTextShadow','MCFunctionFields.entityInput','MCFunctionItemComponents.blockIdShadow','Command.cameraPresetCustom']){
        assert(by[k].attributes.blockId&&by[k].attributes.blockHidden,k+' legacy API');
    }
    // No false optional defaults for collapsed sockets; relative metadata
    // (expanded vs required) is unchanged. CLEAR's wrapper is intentionally kept.
    for(const [id,field] of [
      ['command_agent_collect','itemId'],['command_event_entity','ownerEntityId'],
      ['mcfunction_execute_run_group_event','ownerEntityId'],['mcfunction_summon_unified','spawnEvent'],
      ['mcfunction_summon_advanced','spawnEvent'],['mcfunction_execute_run_summon_advanced','spawnEvent'],
      ['mcfunction_ride_summon_ride_options','eventId'],['mcfunction_effect_action_clear','effect'],
      ['command_clear','item'],['mcfunction_execute_run_group_clear','item'],
      ['command_stopsound','sound'],['mcfunction_execute_run_group_stopsound','sound']
    ]){
        const b=info.blocksById[id]; assert(b,id);
        const c=pxt.blocks.compileInfo(b); assert(c.actualNameToParam[field]?.isOptional,id+' '+field);
    }
    for(const id of ['command_clear','mcfunction_execute_run_group_clear'])
        assert.equal(pxt.blocks.compileInfo(info.blocksById[id]).actualNameToParam.item.shadowBlockId,'mcfunction_clear_item');
    // The multi-purpose name/tag/family input intentionally still accepts all strings.
    assert.equal(pxt.blocks.compileInfo(by['MCFunctionFields.addTextCondition']).actualNameToParam.value.defaultValue,'Boss');
    assert.equal(by['MCFunctionItemLibrary.custom'].parameters[0].type,by['MCFunctionItemLibrary.whiteWoolInput'].parameters[0].type);
    console.log('PASS pinned PXT toolbox XML: 85 ID sockets, original nested text defaults, 8 hidden matching adapters, legacy IDs and optional metadata.');
}
function verifyXml(xml) {
    const doc=new (require('jsdom').JSDOM)(xml,{contentType:'text/xml'}).window.document;
    const blocks=id=>Array.from(doc.getElementsByTagName('block')).filter(b=>b.getAttribute('type')===id);
    const input=(b,name)=>Array.from(b.children).find(c=>c.tagName==='value'&&c.getAttribute('name')===name);
    const collect=blocks('command_agent_collect');
    assert.equal(collect.length,2);
    assert(collect.some(b=>!input(b,'itemId')));
    assert(collect.some(b=>input(b,'itemId')?.textContent.includes('minecraft:white_wool')));
    const agent=blocks('command_agent_setitem')[0];
    assert(input(agent,'itemId').textContent.includes('minecraft:orange_wool'));
    const event=blocks('command_event_entity');
    assert.equal(event.length,3);
    assert(event.some(b=>!input(b,'ownerEntityId')));
    assert.equal(event.filter(b=>input(b,'ownerEntityId')?.textContent.includes('minecraft:cow')).length,2);
    assert(event.some(b=>input(b,'ownerEntityId')?.querySelector('shadow[type="mcfunction_entity_input_cow"] > value')));
    assert(event.some(b=>input(b,'ownerEntityId')?.querySelector('block[type="text"]')));
    const summons=blocks('mcfunction_summon_unified');
    assert(summons.some(b=>!input(b,'spawnEvent')));
    assert(summons.some(b=>input(b,'spawnEvent')?.querySelector('shadow[type="mcfunction_spawn_event_input_optional"] field[name="TEXT"]')?.textContent===''));
    assert(blocks('command_clear').some(b=>!input(b,'item')));
    assert(blocks('mcfunction_effect_action_clear').some(b=>!input(b,'effect')));
    assert(blocks('command_stopsound').some(b=>!input(b,'sound')));
    console.log('PASS real PXT JS → Blocks XML: explicit values, absent/empty optional inputs, typed and legacy string EVENT owners, legacy shadow blocks.');
}
function verifyRuntime(){
    const ts=require('typescript');
    const manifest=JSON.parse(fs.readFileSync(path.join(root,'pxt.json'),'utf8'));
    const extra=['custom.ts','item_components.ts','src/fields/id_shadow_defaults.ts','src/compiler/compiler.ts','src/blocks/command_adapter.ts',
        'src/fields/value_input.ts','src/fields/position_field.ts','src/fields/selector_field.ts','src/fields/item_components_field.ts',
        'src/blocks/c3_execute_blocks.ts','src/blocks/c3_execute_run_blocks.ts','src/blocks/agent_blocks.ts','src/blocks/c1_ride_dialogue_blocks.ts',
        'src/blocks/b3c1_blocks.ts','src/blocks/gamerule_blocks.ts','src/blocks/b4_blocks.ts','src/blocks/camera_blocks.ts','src/blocks/audio_blocks.ts'];
    const kinds=['item','block','entity','gamerule','fog','camera_preset','spawn_event','effect','sound','particle','music','enchantment','family','animation'];
    const files=manifest.files.filter(f=>/^(src\/ast\/|commands\/).*\.ts$/.test(f)||extra.includes(f)||
        kinds.some(k=>f==='src/libraries/'+k+'_library.ts'||f==='src/libraries/'+k+'_library.generated.ts'));
    const bundle=ts.transpileModule(files.map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n'),
        {compilerOptions:{target:ts.ScriptTarget.ES5,module:ts.ModuleKind.None}}).outputText;
    const env=vm.createContext({}); vm.runInContext(bundle,env);
    const C=env.Command,F=env.MCFunctionFields,R=env.MCFunctionExecuteRun,A=env.MCFunctionAST;
    const render=r=>env.MCFunctionCompiler.compileCommand(r.command);
    const check=(a,b)=>assert.equal(render(a),render(b));
    const sel=F.self(F.noSelectorCondition()), target=F.targetSelector(sel), pos=env.MCFunctionPositionFields.relative(0,0,0);
    const I=env.MCFunctionItemLibrary,E=env.MCFunctionEntityLibrary,G=env.MCFunctionGameruleLibrary,S=env.MCFunctionSpawnEventLibrary;
    assert.equal(I.whiteWoolInput('minecraft:white_wool'),I.custom('minecraft:white_wool'));
    assert.equal(I.orangeWoolInput('minecraft:orange_wool'),I.custom('minecraft:orange_wool'));
    assert.equal(G.randomTickSpeedInput('randomtickspeed').ruleId,'randomtickspeed');
    assert.equal(G.playerWaypointsInput('playerwaypoints').ruleId,'playerwaypoints');
    assert.equal(env.MCFunctionFogLibrary.defaultFogInput('minecraft:fog_default').id,'minecraft:fog_default');
    assert.equal(env.MCFunctionCameraPresetLibrary.firstPersonInput('minecraft:first_person').presetId,'minecraft:first_person');
    assert.equal(C.cameraPresetCustom('example:old').presetId,'example:old');
    assert.equal(F.itemIdTextShadow('lesson:old'),'lesson:old');
    assert.equal(F.entityInput('lesson:old').entityId,'lesson:old');
    assert.equal(env.MCFunctionItemComponents.blockIdShadow('lesson:old').blockId,'lesson:old');
    assert.equal(F.entityIdOf(undefined),undefined);
    assert.equal(F.entityIdOf('minecraft:cow'),'minecraft:cow');
    assert.equal(F.entityIdOf(E.cowInput('minecraft:cow')),'minecraft:cow');
    assert.equal(S.optionalInput(''),'');
    check(R.summonAdvanced(E.custom('minecraft:zombie'),pos,C.summonNoOrientation()),
        R.summonAdvanced(E.custom('minecraft:zombie'),pos,C.summonNoOrientation(),S.optionalInput('')));
    check(R.eventEntity(target,'minecraft:entity_spawned','minecraft:cow'),
        R.eventEntity(target,'minecraft:entity_spawned',E.cowInput('minecraft:cow')));
    assert.equal(R.eventEntity(target,'minecraft:entity_spawned').command.ownerEntityId,undefined);
    assert.equal(R.eventEntity(target,'minecraft:entity_spawned',E.cowInput('minecraft:cow')).command.ownerEntityId,'minecraft:cow');
    assert.equal(C.rideSummonRiderOptions(S.optionalInput('')).eventId,undefined);
    assert.equal(C.rideSummonRideOptions(0,S.optionalInput('')).eventId,undefined);
    assert.equal(render(R.clear(sel)),'clear @s');
    assert.equal(render(R.effect(sel,C.effectClear())),'effect @s clear');
    assert.equal(render(R.stopSound(sel)),'stopsound @s');
    const captured=[];C.executeAudioCommand=cmd=>captured.push(env.MCFunctionCompiler.compileCommand(cmd));
    C.agentCollect(); C.agentCollect(I.whiteWoolInput('minecraft:white_wool'));
    C.agentSetItem(1,I.orangeWoolInput('minecraft:orange_wool'),1,0);
    assert.deepEqual(captured,['agent collect all','agent collect minecraft:white_wool','agent setitem 1 minecraft:orange_wool 1 0']);
    console.log('PASS mock AST/compiler: legacy IDs, explicit defaults, absent/empty spawn events, EVENT owner hint, CLEAR/EFFECT/STOPSound omit, AGENT all/item.');
}
module.exports={verifyPxtApis,verifyLocalizedPxtApis,verifyXml,verifyRuntime};
if(require.main===module)verifyRuntime();
