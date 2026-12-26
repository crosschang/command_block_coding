/** Node + TypeScript. Tests Registry guidance and validator/Preview routes without Minecraft. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const root = path.resolve(__dirname, '../..');
const read = p => fs.readFileSync(path.join(root,p),'utf8');
const json = p => JSON.parse(read(p));
const files = json('pxt.json').files.filter(p =>
    /^(?:src\/ast\/|commands\/|src\/registry\/).*\.ts$/.test(p) ||
    ['src/validator/validator.ts','src/compiler/compiler.ts','src/preview/notice_language.ts','src/preview/diagnostic_store.ts'].includes(p));
const source = files.map(read).join('\n');
const transpiled = ts.transpileModule(source, {compilerOptions:{target:ts.ScriptTarget.ES2017},reportDiagnostics:true});
assert.equal(transpiled.diagnostics.length,0);
const chat = [];
const ctx = vm.createContext({
    player:{say(s){chat.push(s)},onChat(){}},
    MCFunctionPreview:{previewSay(s){chat.push(s)}}
});
vm.runInContext(transpiled.outputText,ctx);
const A = ctx.MCFunctionAST, R = ctx.MCFunctionBlockStateRegistry, IDs = ctx.MCFunctionRegistryLookup;
const V = ctx.MCFunctionValidator, D = ctx.MCFunctionDiagnostics, N = ctx.MCFunctionNotice, C = ctx.MCFunctionCompiler;
const catalog = json('registry/source/bedrock/block_states.json').states;
const usage = json('registry/derived/bedrock/block_state_usage.json').blocks;
const st = (...entries) => ({entries});
const str = A.createStringBlockState, num = A.createNumberBlockState, bool = A.createBooleanBlockState;
const check = (block, ...entries) => V.validateBlockStates(st(...entries), block);
const codes = issues => Array.from(issues, i=>i.code);
function issue(issues, code, level) {
    const item = issues.find(i=>i.code===code);
    assert(item, code + ': ' + JSON.stringify(issues));
    assert.equal(item.level,level,code);
    return item;
}

let values = 0, relationships = 0;
for(const state of catalog) {
    for(const value of state.values) {
        assert(state.type==='number' ? R.isAllowedNumberValue(state.id,value) :
            state.type==='boolean' ? R.isAllowedBooleanValue(state.id,value) :
            R.isAllowedStringValue(state.id,value), state.id + ': ' + value);
        values++;
    }
    assert(R.getAllowedValuesText(state.id), state.id);
}
for(const owner of usage) {
    // Current official snapshot has per-ID entries rather than patterns.
    assert(owner.id, 'Expand usage patterns before this regression test');
    assert(R.hasUsageForBlock(owner.id), owner.id);
    assert.equal(R.getStateListTextForBlock(owner.id), owner.states.join(', '),owner.id);
    for (const key of owner.states) {
        assert(R.isStateAllowedForBlock(owner.id,key),owner.id+' '+key);
        relationships++;
    }
}
assert.deepEqual(codes(check('minecraft:oak_log',str('pillar_axis','x'))),[]);
const invalid = issue(check('minecraft:oak_log',str('pillar_axis','north')),'BLOCK_STATE_VALUE_INVALID',V.ValidationLevel.Error);
assert(invalid.message.includes('north') && invalid.message.includes('y, x, z'));
assert(invalid.messageKo.includes('허용값') && invalid.messageJa.includes('許容値'));
const mismatch=issue(check('minecraft:oak_log',num('pillar_axis',3)),'BLOCK_STATE_TYPE_MISMATCH',V.ValidationLevel.Error);
assert(mismatch.message.includes('text') && mismatch.message.includes('number (3)'));
const warn=issue(check('minecraft:oak_stairs',bool('open_bit',true)),'BLOCK_STATE_NOT_APPLICABLE',V.ValidationLevel.Warning);
assert(warn.message.includes('weirdo_direction'));
assert(warn.message.includes('upside_down_bit'));
assert(warn.message.includes('minecraft:corner'));
assert(issue(check('minecraft:oak_planks',str('pillar_axis','x')),'BLOCK_STATE_NOT_APPLICABLE',V.ValidationLevel.Warning).message.includes('Listed states: none'));
assert(issue(check('minecraft:oak_log',str('typo_state','x')),'BLOCK_STATE_UNKNOWN',V.ValidationLevel.Warning).message.includes('pillar_axis'));
assert(issue(check('minecraft:oak_log',str('minecraft:typo_state','x')),'BLOCK_STATE_UNKNOWN',V.ValidationLevel.Warning));
const metaOnly = usage.find(b=>b.states.length && !IDs.isKnownBlock(b.id) && !b.states.includes('pillar_axis'));
assert(metaOnly);
assert(issue(check(metaOnly.id,str('pillar_axis','x')),'BLOCK_STATE_NOT_APPLICABLE',V.ValidationLevel.Warning).message.includes(metaOnly.states[0]));
const pos=A.createAbsolutePosition(1,64,1), pos2=A.createAbsolutePosition(2,65,2);
const metaCommand=A.createSetBlockCommand(pos,metaOnly.id,st(str('pillar_axis','x')));
const metaIssues=V.validateCommand(metaCommand);
issue(metaIssues,'BLOCK_ID_UNKNOWN',V.ValidationLevel.Warning);
issue(metaIssues,'BLOCK_STATE_NOT_APPLICABLE',V.ValidationLevel.Warning);
// Custom IDs are exempt from vanilla-only state value/applicability checks.
assert.deepEqual(codes(check('lesson:custom_block',str('pillar_axis','diagonal'),num('open_bit',9),str('lesson:color','purple'))),[]);
assert.deepEqual(codes(check('minecraft:oak_log',str('lesson:color','purple'))),[]);
assert.deepEqual(codes(check('lesson:custom_block',str('minecraft:unknown','x'))),[]);
issue(check('lesson:custom_block',str('lesson:bad key','x')),'BLOCK_STATE_KEY_INVALID',V.ValidationLevel.Error);
issue(check('lesson:custom_block',str('lesson:color','x'),str('lesson:color','y')),'BLOCK_STATE_KEY_DUPLICATE',V.ValidationLevel.Error);
issue(check('lesson:custom_block',str('lesson:color','bad\nvalue')),'BLOCK_STATE_STRING_INVALID',V.ValidationLevel.Error);
issue(check('lesson:custom_block',{key:'lesson:flag',kind:99}),'BLOCK_STATE_VALUE_KIND_INVALID',V.ValidationLevel.Error);
const cs=A.createSetBlockCommand(pos,'lesson:custom_block',st(str('lesson:color','purple')));
assert.deepEqual(codes(V.validateCommand(cs)),['BLOCK_ID_CUSTOM_NAMESPACE']);
assert.equal(C.compileCommand(cs),'setblock 1 64 1 lesson:custom_block ["lesson:color"="purple"]');
const good=A.createSetBlockCommand(pos,'minecraft:oak_log',st(str('pillar_axis','x')));
assert.equal(C.compileCommand(good),'setblock 1 64 1 minecraft:oak_log ["pillar_axis"="x"]');
// Every already-supported state-bearing command route reaches the same Validator.
const wrong=st(bool('open_bit',true));
const routes=[
    A.createSetBlockCommand(pos,'minecraft:oak_log',wrong),
    A.createFillCommand(pos,pos2,'minecraft:oak_log',wrong),
    A.createFillCommand(pos,pos2,'minecraft:stone',undefined,A.FillMode.Replace,'minecraft:oak_log',wrong),
    A.createCloneCommand(pos,pos2,A.createAbsolutePosition(8,64,8),A.CloneMaskKind.Filtered,A.CloneMode.Normal,'minecraft:oak_log',wrong),
    A.createExecuteCommand([{kind:A.ExecuteClauseKind.IfBlock,position:pos,blockId:'minecraft:oak_log',blockStates:wrong}],A.createSayCommand('check')),
    {kind:A.CommandKind.TestFor,check:{kind:A.TestForKind.Block,position:pos,blockId:'minecraft:oak_log',blockStates:wrong}}
];
for (const cmd of routes) {
    issue(V.validateCommand(cmd),'BLOCK_STATE_NOT_APPLICABLE',V.ValidationLevel.Warning);
    assert(!V.hasError(V.validateCommand(cmd)), JSON.stringify(V.validateCommand(cmd)));
}
// Display language is selected only at the Preview boundary; warnings do not become errors.
assert.equal(N.diagnosticText(warn.message,warn.messageKo,warn.messageJa),warn.messageKo);
assert(D.showStandaloneBlockStateIssue(warn));
assert(chat.join(' ').includes('등록된 상태'));
let n=chat.length; D.showStandaloneBlockStateWarnings([warn]); assert.equal(chat.length,n);
N.setLanguage(N.Language.English); D.refreshNoticeLanguage();
D.showStandaloneBlockStateWarnings([warn]);
assert(chat.join(' ').includes('Listed states'));
N.setLanguage(N.Language.Japanese); D.refreshNoticeLanguage();
D.replaceDefinitionIssues('guidanceqa',[warn,invalid]);
chat.length=0; D.showFunctionDetailsOnly('guidanceqa');
assert(chat.join(' ').includes('登録された状態'));
assert(chat.join(' ').includes('許容値'));
assert.equal(D.countFunctionLevel('guidanceqa',V.ValidationLevel.Warning),1);
assert.equal(D.countFunctionLevel('guidanceqa',V.ValidationLevel.Error),1);
assert.equal(N.diagnosticText('fallback'),'fallback');
// The standalone direct-command path previously filtered these native conflicts
// out even though Validator and FunctionFile diagnostics retained them.
const stack=A.createItemStack('minecraft:bed',2,0);
stack.nativeSelectionData=14;
const itemOverride=issue(V.validateItemStack(stack),'NATIVE_ITEM_DATA_OVERRIDE',V.ValidationLevel.Warning);
const conflict=st(num('huge_mushroom_bits',0));
conflict.nativeSelectionConflict=num('huge_mushroom_bits',14);
const blockOverride=issue(V.validateBlockStates(conflict,'minecraft:brown_mushroom_block'),
    'NATIVE_BLOCK_STATE_OVERRIDE',V.ValidationLevel.Warning);
N.setLanguage(N.Language.Korean); D.refreshNoticeLanguage(); chat.length=0;
D.showStandaloneBlockStateWarnings([itemOverride,blockOverride]);
assert(chat.join(' ').includes('NATIVE_ITEM_DATA_OVERRIDE'));
assert(chat.join(' ').includes('NATIVE_BLOCK_STATE_OVERRIDE'));
n=chat.length; D.showStandaloneBlockStateWarnings([itemOverride,blockOverride]); assert.equal(chat.length,n);
console.log('PASS: direct native item/state override warnings and repeat suppression.');
console.log('PASS: '+catalog.length+' states / '+values+' values / '+relationships+' relationships; '+routes.length+' command routes; custom and localized diagnostic cases.');
