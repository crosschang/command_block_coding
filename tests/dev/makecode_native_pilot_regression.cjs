// Static + mocked Preview tests. Pass the official target.js snapshot to verify provenance.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const json = p => JSON.parse(read(p));
const manifest = json('pxt.json');
const data = json('registry/source/makecode/native_ids_2.2.14.json');
const mapped = data.entries.filter(e=>e.status==='mapped');
const pending = data.entries.filter(e=>e.status==='pending');
const specs = {
    item:['Item','fromMakeCodeItem','minecraftItem','blocks.item'],
    block:['Block','fromMakeCodeBlock','minecraftBlock','blocks.block'],
    animal:['Entity','fromMakeCodeAnimal','minecraftAnimal','mobs.animal'],
    monster:['Entity','fromMakeCodeMonster','minecraftMonster','mobs.monster']
};
for (const [kind,[library,fn,shadow]] of Object.entries(specs)) {
    const src = read('src/libraries/'+library.toLowerCase()+'_library.ts');
    const groups = JSON.parse(src.match(/groups='([^']+)'/)[1]);
    assert.deepEqual(groups, ['Direct Input', 'MakeCode', 'Registry'], library + ' toolbox group order');
    assert(src.includes('blockId=mcfunction_native_'+kind+'_id'));
    assert(src.includes('value.shadow="'+shadow+'"'));
    assert(src.includes('function '+fn+'(value: number)'));
}
if (process.argv[2]) {
    const source = fs.readFileSync(process.argv[2],'utf8');
    assert.equal(crypto.createHash('sha256').update(source).digest('hex'),data.sourceSha256);
    const target = JSON.parse(source.replace(/^var pxtTargetBundle = /,'').trim().replace(/;$/,''));
    assert.equal(target.versions.target,data.targetVersion);
    const core = target.bundledpkgs.core;
    for (const e of data.entries) {
        const [enumName,member] = e.enumMember.split('.');
        const enumText = core['enums.d.ts'].match(new RegExp('declare const enum '+enumName+' \\{([\\s\\S]*?)\\n\\}'))[1];
        assert.match(enumText,new RegExp('\\b'+member+'\\s*=\\s*'+e.value+'\\s*,'));
        assert(core['constants.ts'].includes('const '+e.symbol+' = '+e.enumMember+';'));
        assert(enumText.includes('blockIdentity="'+specs[e.kind][3]+'"'));
    }
    for (const [, [,,shadow,qname]] of Object.entries(specs)) {
        const parts=qname.split('.');
        const file=shadow==='minecraftMonster'?'sims.d.ts':'fieldeditors.ts';
        assert(core[file].includes('blockId='+shadow+' '));
        assert.match(core[file],new RegExp('function '+parts[1]+'\\([^)]*\\): number'));
    }
    console.log('Official target hash, enum members, aliases and four native picker IDs verified.');
}
const files=manifest.files.filter(p=>
    /^(?:src\/ast\/|commands\/|src\/registry\/).*\.ts$/.test(p) ||
    ['src/validator/validator.ts','src/compiler/compiler.ts','src/preview/notice_language.ts',
     'src/preview/summon_preview.ts','src/blocks/command_adapter.ts','src/fields/value_input.ts',
     'src/fields/selector_field.ts','src/fields/position_field.ts',
     'src/libraries/item_library.ts','src/libraries/block_library.ts','src/libraries/entity_library.ts',
     'src/libraries/block_library.generated.ts',
     'src/fields/block_state_field.ts','src/fields/item_components_field.ts',
     'src/blocks/c3_execute_blocks.ts','src/blocks/c3_execute_run_blocks.ts','src/blocks/world_search_blocks.ts',
     'src/parser/mcfunction_parser.ts','custom.ts'].includes(p));
const compiled=ts.transpileModule(files.map(read).join('\n'),{compilerOptions:{target:ts.ScriptTarget.ES2017},reportDiagnostics:true});
assert.equal(compiled.diagnostics.length,0);
const executed=[], notices=[], captured=[];
const context=vm.createContext({
    player:{execute(s){executed.push(s);return true;},say(s){notices.push(s);}},
    FunctionFile:{allowCommandExecution(){return true;},capturePreviewAction(issues,action){
        // Observe capture path without executing real FunctionFile or Minecraft.
        captured.push(Array.from(issues,i=>i.code));
        if(issues.some(i=>i.level===context.MCFunctionValidator.ValidationLevel.Error))return true;
        action();return true;
    },reportStructureError(code,message){notices.push(code+': '+message);}},
    MCFunctionRuntime:{Route:{Bridge:1},resolve(){return 0;},rejectRestrictedPreview(){return false;}},
    RuntimeBridge:{initializePreview(){}},
    MCFunctionTagListDirect:{tryDisplay(){return false;}},
    MCFunctionPreviewBlockCommandSerializer:{tryCompile(){return '';}},
    MCFunctionPreview:{
        previewSay(s){notices.push(s);},tryDisplayPlayerList(){return false;},tryDisplayLiveQuery(){return false;},
        noticeUnavailableQueryOutput(){},tryDisplayAgentQuery(){return false;},tryHandleQuery(){return {handled:false};},observeCommand(){}
    }
});
vm.runInContext(compiled.outputText,context);
const {MCFunctionMakeCodeNativePilot:R,MCFunctionRegistryLookup:IDs,MCFunctionFields:F,MCFunctionAST:A,MCFunctionPositionFields:P,Command:C}=context;
const selection=F.self(F.noSelectorCondition());
const position=P.absolute(1,64,2);
const get=(kind,value)=>{
    const [lib,fn]=specs[kind];
    return context['MCFunction'+lib+'Library'][fn](value);
};
for(const e of mapped){
    assert.equal(R.lookup(e.kind,e.value),e.commandId);
    const result=get(e.kind,e.value);
    let expected;
    if(e.kind==='item'){
        assert(IDs.isKnownItem(e.commandId));
        assert.equal(result,e.giveData===undefined?e.commandId:R.itemSelectionToken(e.value));
        C.give(selection,result);expected='give @s '+e.commandId+(e.giveData===undefined?'':' 1 '+e.giveData);
    }else if(e.kind==='block'){
        assert(IDs.isKnownBlock(result.blockId));assert.equal(result.blockId,e.commandId);
        C.setblock(position,result);expected='setblock 1 64 2 '+e.commandId;
        if (e.blockVariant?.needsPlacementState) expected+=' ["'+e.blockVariant.key+'"='+e.blockVariant.value+']';
    }else{
        assert(IDs.isKnownEntity(result.entityId));assert.equal(result.entityId,e.commandId);
        C.summon(result);expected='summon '+e.commandId;
    }
    assert.equal(executed.at(-1),expected);
    assert.deepEqual(captured.at(-1),e.kind==='block'&&e.commandId==='minecraft:bed'?['SETBLOCK_BED_COLOUR_UNAVAILABLE']:[]);
}
assert.equal(executed.length,mapped.length);
// QA-selected values now map even though the first UI test intentionally did not execute them.
for(const [kind,symbol,id] of [
    ['item','BREAD','minecraft:bread'],['item','COOKIE','minecraft:cookie'],
    ['animal','PIG','minecraft:pig'],['monster','CREEPER','minecraft:creeper'],
    ['block','SAND','minecraft:sand'],['block','GRANITE','minecraft:granite']
]){
    const e=data.entries.find(e=>e.kind===kind&&e.symbol===symbol);
    assert(e && e.commandId===id && R.lookup(kind,e.value)===id,symbol);
}
const invalidCases=[...pending.map(e=>[e.kind,e.value]),['item',999999999],['block',999999999],['animal',999999999],['monster',999999999]];
for(const [kind,value] of invalidCases){
    assert.equal(R.lookup(kind,value),'');
    const result=get(kind,value);
    const prev=executed.length;
    if(kind==='item'){
        assert(result.includes('CBX_NATIVE_ID_UNMAPPED'));
        C.give(selection,result);assert(captured.at(-1).includes('ITEM_ID_INVALID'));
        // An unmapped item must never turn optional CLEAR into clear-all.
        C.clear(selection,C.clearItem(result));assert(captured.at(-1).includes('CLEAR_ITEM_ID_INVALID'));
    }else if(kind==='block'){
        C.setblock(position,result);assert(captured.at(-1).includes('SETBLOCK_BLOCK_INVALID'));
    }else{
        C.summon(result);assert(captured.at(-1).includes('SUMMON_ENTITY_ID_INVALID'));
    }
    assert.equal(executed.length,prev);
    assert(notices.at(-1).includes('NATIVE_ID_UNMAPPED'));
}
assert.equal(R.lookup('unknown',1),'');
assert.equal(R.lookup('item',1),'');
assert.equal(context.MCFunctionItemLibrary.custom('lesson:custom'),'lesson:custom');
assert.equal(context.MCFunctionBlockLibrary.custom('lesson:custom').blockId,'lesson:custom');
assert.equal(context.MCFunctionEntityLibrary.custom('lesson:custom').entityId,'lesson:custom');
assert.equal(mapped.length,1235);
assert.deepEqual(pending.map(e=>e.symbol).sort(), ['BOARD','CACTUS_GREEN','DANDELION_YELLOW','POSTER','ROSE_RED','SLATE']);
const SYM = Object.fromEntries(data.entries.map(e=>[e.symbol,e]));
const item = sym => get('item',SYM[sym].value);
const block = sym => get('block',SYM[sym].value);
const {MCFunctionCompiler:Compiler,MCFunctionValidator:V,MCFunctionExecuteRun:Run,MCFunctionBlockStateFields:BS,MCFunctionParser:Parser}=context;
const cmd = node => Compiler.compileCommand(node);
const noErrors = node => assert(!V.hasError(V.validateCommand(node)));
const assertRun = (node,expected) => {noErrors(node);assert.equal(cmd(node),expected);};
const numState = (n) => BS.number('huge_mushroom_bits',n,BS.none());

// Independently verify all 16 colours, including explicit zero, and locator-map data.
for (const [n,sym] of ['BED_ITEM','ORANGE_BED','MAGENTA_BED','LIGHT_BLUE_BED','YELLOW_BED','LIME_BED','PINK_BED','GRAY_BED','LIGHT_GRAY_BED','CYAN_BED','PURPLE_BED','BLUE_BED','BROWN_BED','GREEN_BED','RED_BED','BLACK_BED'].entries()){
    const expected='give @s minecraft:bed 1 '+n;
    C.give(selection,item(sym));assert.equal(executed.at(-1),expected);
    assertRun(Run.giveFull(selection,item(sym)).command,expected);
    assertRun(Run.give(selection,item(sym),3).command,'give @s minecraft:bed 3 '+n);
}
C.give(selection,item('EMPTY_LOCATOR_MAP'));assert.equal(executed.at(-1),'give @s minecraft:empty_map 1 2');
C.give(selection,item('EMPTY_MAP'));assert.equal(executed.at(-1),'give @s minecraft:empty_map');
C.give(selection,item('RED_BED'),C.giveCount(2),C.giveData(0));
assert.equal(executed.at(-1),'give @s minecraft:bed 2 0');assert.deepEqual(captured.at(-1),['NATIVE_ITEM_DATA_OVERRIDE']);
C.give(selection,item('RED_BED'),undefined,C.giveData(14));
assert.equal(executed.at(-1),'give @s minecraft:bed 1 14');assert.deepEqual(captured.at(-1),[]);
C.give(selection,item('BED_ITEM'),undefined,C.giveData(1));assert.deepEqual(captured.at(-1),['NATIVE_ITEM_DATA_OVERRIDE']);
const comps=F.itemComponents();F.lockInInventory(comps);
C.give(selection,item('BLACK_BED'),undefined,undefined,comps);
assert.match(executed.at(-1),/^give @s minecraft:bed 1 15 .*minecraft:item_lock/);
assertRun(Run.giveFull(selection,item('EMPTY_LOCATOR_MAP'),undefined,undefined,comps).command,
    'give @s minecraft:empty_map 1 2 '+executed.at(-1).split(' 15 ')[1]);

// Both native picker shadows use the inventory catalog; only evidence-backed
// block-as-item mappings are accepted through the existing string item socket.
for (const [sym,id,tail] of [
    ['MUSHROOM0','brown_mushroom_block',''],['MUSHROOM14','brown_mushroom_block',' 1 14'],
    ['MUSHROOM15','mushroom_stem',''],['TALLGRASS','tall_grass',''],['SHORT_GRASS','short_grass',''],
    ['STONECUTTER','stonecutter_block',''],['STONECUTTER_BLOCK','stonecutter_block','']
]){
    const result=item(sym);C.give(selection,result);assert.equal(executed.at(-1),'give @s minecraft:'+id+tail);
    assertRun(Run.giveFull(selection,result).command,'give @s minecraft:'+id+tail);
}
assert.equal(item('CAMPFIRE_ITEM'),'minecraft:campfire'); // domain takes precedence on overlapping number 720
assert(item('BANNER').includes('CBX_NATIVE_ID_UNMAPPED')); // block GIVE not proven for this native value
assert(item('GRANITE').includes('CBX_NATIVE_ID_UNMAPPED')); // no blanket block-as-item fallback

// The two explicit new conversions share the same Registry policy. Verify every
// native block value AND every Registry block ID; do not confuse this with runtime QA.
const itemLib=context.MCFunctionItemLibrary, blockLib=context.MCFunctionBlockLibrary;
const policy=json('registry/source/bedrock/block_item_aliases.json');
const aliases=new Map(policy.aliases.map(e=>[e.blockId,e.itemId]));
const excluded=new Set(policy.excluded.map(e=>e.blockId));
const itemIds=new Set(json('registry/source/bedrock/items.json').entries.map(e=>e.id));
const blockIds=json('registry/source/bedrock/blocks.json').entries.map(e=>e.id);
const blockItemId=id=>excluded.has(id)?undefined:aliases.get(id)||(itemIds.has(id)?id:undefined);
let nativeAccepted=0, nativeRejected=0, registryAccepted=0, registryRejected=0;
for(const e of data.entries.filter(e=>e.kind==='block')){
    const selected=itemLib.fromMakeCodeBlock(e.value);
    assert.equal(itemLib.fromBlock(blockLib.fromMakeCodeBlock(e.value)),selected);
    assert.equal(itemLib.custom(blockLib.fromMakeCodeBlock(e.value)),selected,'unified native block '+e.symbol);
    const id=e.status==='mapped'?(e.blockGiveId||blockItemId(e.commandId)):undefined;
    const before=executed.length;
    C.give(selection,selected);
    if(id){
        nativeAccepted++;
        const expected='give @s '+id+(e.blockGiveData===undefined?'':' 1 '+e.blockGiveData);
        assert.equal(executed.length,before+1);
        assert.equal(executed.at(-1),expected);
        assertRun(Run.giveFull(selection,selected).command,expected);
    }else{
        nativeRejected++;
        assert(selected.includes('CBX_BLOCK_ITEM_UNMAPPED'));
        assert.equal(executed.length,before);
        assert(captured.at(-1).includes('ITEM_ID_INVALID'));
        C.clear(selection,C.clearItem(selected));
        assert.equal(executed.length,before);
    }
}
for(const id of blockIds){
    const value=itemLib.fromBlock(blockLib.custom(id));
    assert.equal(itemLib.custom(blockLib.custom(id)),value,'unified Registry block '+id);
    const expected=blockItemId(id);
    const before=executed.length;
    C.give(selection,value);
    if(expected){
        registryAccepted++;
        assert.equal(value,expected);
        assert.equal(executed.length,before+1);
        assert.equal(executed.at(-1),'give @s '+expected);
    }else{
        registryRejected++;
        assert(value.includes('CBX_BLOCK_ITEM_UNMAPPED'));
        assert.equal(executed.length,before);
    }
}
assert.deepEqual([nativeAccepted,nativeRejected,registryAccepted,registryRejected],[748,19,1079,156]);
// Direct strings must never enter the block conversion policy (including item-only IDs).
for(const id of itemIds)assert.equal(itemLib.custom(id),id,'unified direct item '+id);
for(const id of ['minecraft:bread','minecraft:standing_sign','lesson:custom','stone'])
    assert.equal(itemLib.custom(id),id);
assert.equal(itemLib.custom(blockLib.standingSign()),'minecraft:oak_sign');
assert.equal(itemLib.custom(blockLib.custom('lesson:custom')),'lesson:custom');
assert(itemLib.custom(blockLib.custom('minecraft:water')).includes('CBX_BLOCK_ITEM_UNMAPPED'));
assert(itemLib.custom(undefined).includes('CBX_BLOCK_ITEM_UNMAPPED'));
assert.equal(itemLib.fromBlock(blockLib.standingSign()),'minecraft:oak_sign');
assert.equal(itemLib.fromBlock(blockLib.standingBanner()),'minecraft:banner');
assert.equal(itemLib.fromBlock(blockLib.stone()),'minecraft:stone');
assert.equal(itemLib.fromBlock(blockLib.custom('stone')),'minecraft:stone');
assert.equal(itemLib.fromBlock(blockLib.custom('lesson:custom')),'lesson:custom');
assert(itemLib.fromBlock(blockLib.custom('minecraft:bread')).includes('CBX_BLOCK_ITEM_UNMAPPED'));
assert(itemLib.fromBlock(blockLib.custom('minecraft:water')).includes('CBX_BLOCK_ITEM_UNMAPPED'));
assert(itemLib.fromBlock(blockLib.custom('minecraft:air')).includes('CBX_BLOCK_ITEM_UNMAPPED'));
assert(itemLib.fromMakeCodeBlock(999999999).includes('CBX_BLOCK_ITEM_UNMAPPED'));
assert.equal(itemLib.fromMakeCodeBlock(SYM.CAMPFIRE.value),'minecraft:campfire');
C.give(selection,itemLib.fromMakeCodeBlock(SYM.BED.value),undefined,C.giveData(14));
assert.equal(executed.at(-1),'give @s minecraft:bed 1 14');
C.give(selection,itemLib.fromMakeCodeBlock(SYM.BANNER.value),undefined,C.giveData(15));
assert.equal(executed.at(-1),'give @s minecraft:banner 1 15');
const nativeMushroom=itemLib.fromBlock(block('MUSHROOM14'));
assert.equal(itemLib.custom(block('MUSHROOM14')),nativeMushroom);
C.give(selection,itemLib.custom(block('MUSHROOM14')));
assert.equal(executed.at(-1),'give @s minecraft:brown_mushroom_block 1 14');
C.give(selection,nativeMushroom,undefined,C.giveData(0));
assert.equal(executed.at(-1),'give @s minecraft:brown_mushroom_block 1 0');
assert.deepEqual(captured.at(-1),['NATIVE_ITEM_DATA_OVERRIDE']);
console.log('PASS: native block to item '+nativeAccepted+' mapped / '+nativeRejected+
    ' rejected; Registry block to item '+registryAccepted+' mapped / '+registryRejected+' rejected (mocked).');

for (const [sym,id,tail] of [
    ['BANNER','standing_banner',''],['MUSHROOM0','brown_mushroom_block',''],
    ['MUSHROOM14','brown_mushroom_block',' ["huge_mushroom_bits"=14]'],
    ['MUSHROOM15','mushroom_stem',''],['TALLGRASS','tall_grass',''],['STONECUTTER','stonecutter_block','']
]){
    const expected='setblock 1 64 2 minecraft:'+id+tail;
    const b=block(sym); C.setblock(position,b);assert.equal(executed.at(-1),expected);
    assertRun(Run.setblockFull(position,b).command,expected);
    assertRun(Run.setblock(position,b,BS.none()).command,expected);
    if (sym==='MUSHROOM14'){
        const user=BS.none(); C.setblock(position,b,user,C.setBlockMode(A.SetBlockMode.Keep));
        assert.equal(executed.at(-1),expected+' keep'); assert.equal(user.states.entries.length,0);
        const explicit=numState(0);
        C.setblock(position,b,explicit,C.setBlockMode(A.SetBlockMode.Destroy));
        assert.equal(executed.at(-1),'setblock 1 64 2 minecraft:brown_mushroom_block ["huge_mushroom_bits"=0] destroy');
        assert.deepEqual(captured.at(-1),['NATIVE_BLOCK_STATE_OVERRIDE']);
        assert.equal(explicit.states.nativeSelectionConflict,undefined);
        C.setblock(position,b,numState(14));assert.equal(executed.at(-1),expected);assert.deepEqual(captured.at(-1),[]);
    }
}
// Precise block predicates and filters use their variant even if placement has that default.
for(const [sym,n] of [['MUSHROOM0',0],['MUSHROOM14',14],['MUSHROOM15',15]]){
    const b=block(sym);
    const check=C.executeIfBlock(C.ExecutePolarity.If,position,b,C.executeEnd()).clause;
    assert.equal(check.blockStates.entries[0].numberValue,n);
    assert.equal(C.fillReplaceOnly(b).replaceBlockStates.entries[0].numberValue,n);
    assert.equal(C.cloneFiltered(b).filterBlockStates.entries[0].numberValue,n);
}
assertRun(Run.fillFull(position,P.absolute(2,64,2),block('MUSHROOM14')).command,
    'fill 1 64 2 2 64 2 minecraft:brown_mushroom_block ["huge_mushroom_bits"=14]');
const fillFilter=C.fillReplaceOnly(block('MUSHROOM0'));
assertRun(Run.fillFull(position,P.absolute(2,64,2),block('MUSHROOM14'),undefined,fillFilter).command,
    'fill 1 64 2 2 64 2 minecraft:brown_mushroom_block ["huge_mushroom_bits"=14] replace minecraft:brown_mushroom_block ["huge_mushroom_bits"=0]');
const invalidComponent=F.itemComponents(); F.addCanDestroy(invalidComponent,block('MUSHROOM14'));
let prior=executed.length;
C.give(selection,item('CLOWNFISH'),undefined,undefined,invalidComponent);
assert.equal(executed.length,prior);assert(captured.at(-1).includes('ITEM_CAN_DESTROY_ID_INVALID'));
// Until each other command is verified, never silently drop a GIVE-only variant.
for(const sym of ['RED_BED','EMPTY_LOCATOR_MAP','MUSHROOM14']){
    prior=executed.length;C.clear(selection,C.clearItem(item(sym)));
    assert.equal(executed.length,prior);assert(captured.at(-1).includes('CLEAR_ITEM_ID_INVALID'));
}
// Direct string ID and caller-specified data are unchanged; token metadata never appears in commands.
C.give(selection,'minecraft:bed',C.giveCount(7),C.giveData(0));assert.equal(executed.at(-1),'give @s minecraft:bed 7 0');
C.give(selection,'lesson:custom',C.giveCount(2),C.giveData(3));assert.equal(executed.at(-1),'give @s lesson:custom 2 3');
assert(executed.every(s=>!s.includes('CBX_NATIVE')));
const rawRoundtrip = 'give @s minecraft:bed 1 0\r\nsetblock 1 64 2 minecraft:brown_mushroom_block ["huge_mushroom_bits"=14] keep\n';
assert.equal(Parser.serializeFile(Parser.parseFile(rawRoundtrip)),rawRoundtrip);

console.log('PASS: 16 bed data values, locator map, 7 verified block-as-item values, native-state merge, explicit overrides, RUN parity and rejection guards.');
console.log('PASS: '+mapped.length+' mapped IDs, GIVE/SETBLOCK/SUMMON mocked routes, '+invalidCases.length+' unmapped cases, optional CLEAR guard, custom IDs.');
