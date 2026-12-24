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
     'src/libraries/item_library.ts','src/libraries/block_library.ts','src/libraries/entity_library.ts','custom.ts'].includes(p));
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
        assert(IDs.isKnownItem(result));assert.equal(result,e.commandId);
        C.give(selection,result);expected='give @s '+e.commandId;
    }else if(e.kind==='block'){
        assert(IDs.isKnownBlock(result.blockId));assert.equal(result.blockId,e.commandId);
        C.setblock(position,result);expected='setblock 1 64 2 '+e.commandId;
    }else{
        assert(IDs.isKnownEntity(result.entityId));assert.equal(result.entityId,e.commandId);
        C.summon(result);expected='summon '+e.commandId;
    }
    assert.equal(executed.at(-1),expected);
    assert.deepEqual(captured.at(-1),[]);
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
console.log('PASS: '+mapped.length+' mapped IDs, GIVE/SETBLOCK/SUMMON mocked routes, '+invalidCases.length+' unmapped cases, optional CLEAR guard, custom IDs.');
