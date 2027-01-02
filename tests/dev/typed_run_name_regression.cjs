// Node >=24 smoke test of the actual adapters, compiler and validator.
// No PXT typecheck, Blockly rendering, Script API or in-game execution.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const cp = require('node:child_process');
const root = path.resolve(__dirname, '../..');
const read = file => fs.readFileSync(path.join(root,file),'utf8');
const manifest = JSON.parse(read('pxt.json'));
const dependencies = manifest.files.filter(f => /^(src\/ast|commands)\/.+\.ts$/.test(f) ||
    /^src\/project\/resource_(ast|codec)\.ts$/.test(f));
function body(file, ns) {
    const match=read(file).match(new RegExp('(?:^|\\n)namespace '+ns+'\\s*\\{([\\s\\S]*)\\}\\s*$'));
    assert(match,file);
    return match[1];
}
const ast=[],other=[];
for(const file of dependencies) {
    if(/(?:^|\n)namespace MCFunctionAST\s*\{/.test(read(file))) ast.push(body(file,'MCFunctionAST'));
    else other.push(read(file));
}
const commands=['src/blocks/agent_blocks.ts','src/blocks/c3_execute_blocks.ts','src/blocks/c4_help_blocks.ts','src/blocks/session_command_blocks.ts','src/blocks/world_search_blocks.ts','src/blocks/area_schedule_blocks.ts','src/blocks/simple_command_blocks.ts'].map(f=>body(f,'Command'));
const expected=['tellRaw','title','titleRaw','replaceItem','listPlayers','testFor','scheduleDelayAdd','inputPermissionQuery','weatherQuery','scheduleAreaClearNamed','tickingAreaAddRegion','tickingAreaRemove','tickingAreaPreload','tickingAreaList','packStack','scheduleAreaAdd','scheduleCancel','tickingAreaRemoveAll'];
const source=read('src/blocks/c3_execute_run_blocks.ts');
const visible=[...(source+'\n'+read('src/blocks/c3_tag_list_run_blocks.ts')).matchAll(/((?:    \/\/%[^\n]*\n)+)    export function (\w+)/g)].filter(m=>m[1].includes('group="RUN - ')&&!m[1].includes('blockHidden=true')).map(m=>m[2]);
assert.equal(visible.length,111);
assert.equal(new Set(visible).size,111);
const education=['agentMoveOrAct','agentTurn','agentTeleport','agentPlace','agentCollect','agentTransfer',
    'agentSetItem','agentDrop','agentDropAll','agentCreate','abilitySet','agentGetPosition','agentQuerySlot'];
assert.equal(visible.filter(name=>education.includes(name)).length,13);
for(const locale of ['ko','ja']){
    const labels=JSON.parse(read('_locales/'+locale+'/command_block_coding-strings.json'));
    for(const [key,members] of Object.entries({
        AgentRunAction:['Move','Attack','Destroy','Till'], RunAbility:['Mute','WorldBuilder'],
        AgentRunSlotQuery:['GetItemCount','GetItemDetail']
    })){
        const options=source.split('export enum '+key+' {')[1].split('}')[0];
        assert.deepEqual([...options.matchAll(/block="[^"]+"\s+(\w+)/g)].map(m=>m[1]),members);
        for(const name of members)assert(labels['MCFunctionExecuteRun.'+key+'.'+name+'|block']);
    }
}
for (const name of expected.concat(education)) {
    const block=source.match(new RegExp('block="(run [^"]+)"[\\s\\S]*?export function '+name+'\\('));
    // Anchor the annotation immediately before the intended definition.
    const header=source.split('export function '+name+'(')[0].split('/**').at(-1);
    const label=header.match(/block="([^"]+)"/)[1];
    assert(block && label.startsWith('run '),name);
    for(const locale of ['ko','ja']){
        const labels=JSON.parse(read('_locales/'+locale+'/command_block_coding-strings.json'));
        const docs=JSON.parse(read('_locales/'+locale+'/command_block_coding-jsdoc-strings.json'));
        const key='MCFunctionExecuteRun.'+name;
        assert.deepEqual(labels[key+'|block'].match(/\$\w+/g),label.match(/\$\w+/g),key);
        assert(docs[key].length>20,key+' help');
    }
}
// Static metadata gate: the new group is registered once, with both
// translations. All RUN IDs remain unique within the existing RUN namespaces.
const runText=source+'\n'+read('src/blocks/c3_tag_list_run_blocks.ts');
const runIds=[...runText.matchAll(/blockId=(mcfunction_execute_run_\w+)/g)].map(m=>m[1]);
assert.equal(new Set(runIds).size,runIds.length);
const groups=JSON.parse(read('custom.ts').match(/groups='(\[[^\n]+\])'/)[1]);
assert.equal(groups.filter(g=>g==='RUN - Server and Administration').length,1);
for(const locale of ['ko','ja']){
    const labels=JSON.parse(read('_locales/'+locale+'/command_block_coding-strings.json'));
    assert.equal(labels['{id:group}RUN - Server and Administration'],locale==='ko'?'RUN · 서버·관리':'RUN · サーバー・管理');
}
// The ordinary PACKSTACK help must not promise a verified pack count.
const packHelp=read('src/blocks/session_command_blocks.ts').split('export function packStack(')[0].split('/**').at(-1);
assert.match(packHelp,/not a verified pack list or count/);
assert.match(packHelp,/game chat/);
for(const [locale,caveat,chat] of [
    ['ko',/실제 팩 목록이나 개수를 확인한 것은 아닙니다/,/게임 채팅/],
    ['ja',/実際のパック一覧や数を確認したものではありません/,/ゲーム内チャット/]
]){
    const help=JSON.parse(read('_locales/'+locale+'/command_block_coding-jsdoc-strings.json'))['Command.packStack'];
    assert.match(help,caveat);
    assert.match(help,chat);
}
const scanHeader=read('src/blocks/world_search_blocks.ts').split('export function testForBlocksCheck(')[0].split('/**').at(-1);
assert(!scanHeader.includes('scan.defl='),'optional scan must not carry an expression default');
assert(scanHeader.includes('|| scan mode $scan'));
const fixture=String.raw`
import assert from "node:assert/strict";
const A=MCFunctionAST,C=MCFunctionCompiler,V=MCFunctionValidator,R=MCFunctionResource;
// Keep existing English regression expectations while loading the real
// language selector. Test all three actual translations below.
MCFunctionNotice.setLanguage(MCFunctionNotice.Language.English);
const sel=(base,filters=[])=>({base,filters,scores:[],hasItems:[]});
const name=(value,inverted=false)=>sel(A.SelectorBase.AllEntities,[{key:"name",value,inverted}]);
const cases=[
 ["Alex",false,'@e[name=Alex]'],
 ["CBX QA Initiator",false,'@e[name="CBX QA Initiator"]'],
 ["CBX QA Initiator",true,'@e[name=!"CBX QA Initiator"]'],
 ['"CBX QA Initiator"',false,'@e[name="CBX QA Initiator"]'],
 ['A"B\\C',false,'@e[name="A\\"B\\\\C"]'],
 ["학생 日本語",false,'@e[name="학생 日本語"]'],
 ["a,b]",false,'@e[name="a,b]"]'],
 ["!Alex",false,'@e[name="!Alex"]'],
 ["",false,'@e[name=""]']
];
for(const [value,inverse,expected] of cases) {
    const s=name(value,inverse),before=JSON.stringify(s);
    assert.equal(C.compileSelector(s),expected);
    assert.equal(JSON.stringify(s),before);
    assert(!V.hasError(V.validateSelector(s)));
}
assert.equal(C.compileSelector(sel(A.SelectorBase.AllEntities,[{key:"tag",value:"qa_tag",inverted:true}])),"@e[tag=!qa_tag]");
for(const invalid of ["a\nb","a\rb","a\u0000b",undefined])
    assert(V.validateSelector(name(invalid)).some(i=>i.code==="SELECTOR_NAME_INVALID"&&i.level===V.ValidationLevel.Error));
const t={target:{kind:A.PlayerTargetKind.Selector,selector:sel(A.SelectorBase.Self)}};
const initiator={target:{kind:A.PlayerTargetKind.Selector,selector:sel(A.SelectorBase.Initiator)}};
const message={text:R.raw({kind:R.TextPartKind.Translate,value:"cbx.test"})};
const at=Command.TitleLocationChoice.Actionbar;
const block=Command.replaceItemDestinationBlock({position:A.createAbsolutePosition(1,64,2)},0);
const entity=Command.replaceItemDestinationEntity(t,A.SlotLocation.Hotbar,1);
const components=A.createItemCommandComponents();components.keepOnDeath=true;
const comp={components};
const p1={position:A.createAbsolutePosition(1,64,2)};
const p2={position:A.createAbsolutePosition(2,64,3)};
const p3={position:A.createAbsolutePosition(5,64,6)};
const movement=Command.InputPermissionChoice.Movement;
const self={selector:t.target.selector};
const box=Command.scheduleBox(p1,p2);
const circle=Command.scheduleCircle(p1,1);
const named=Command.areaReferenceName("lesson");
const located=Command.areaReferencePosition(p1);
const preloadOn=Command.areaPreloadValue(true),preloadOff=Command.areaPreloadValue(false);
const cases2=[
 ["scheduleAreaClearNamed",["lesson","lesson/init"],"schedule on_area_loaded clear tickingarea lesson lesson/init"],
 ["tickingAreaAddRegion",[box],"tickingarea add 1 64 2 2 64 3"],
 ["tickingAreaAddRegion",[box,"lesson"],"tickingarea add 1 64 2 2 64 3 lesson"],
 ["tickingAreaAddRegion",[box,"lesson",preloadOn],"tickingarea add 1 64 2 2 64 3 lesson true"],
 ["tickingAreaAddRegion",[circle,"lesson",preloadOff],"tickingarea add circle 1 64 2 1 lesson false"],
 ["tickingAreaRemove",[named],"tickingarea remove lesson"],
 ["tickingAreaRemove",[located],"tickingarea remove 1 64 2"],
 ["tickingAreaPreload",[named],"tickingarea preload lesson"],
 ["tickingAreaPreload",[named,Command.areaPreloadNone()],"tickingarea preload lesson"],
 ["tickingAreaPreload",[named,preloadOn],"tickingarea preload lesson true"],
 ["tickingAreaPreload",[named,preloadOff],"tickingarea preload lesson false"],
 ["tickingAreaPreload",[located],"tickingarea preload 1 64 2"],
 ["tickingAreaList",[],"tickingarea list"],
 ["tickingAreaList",[true],"tickingarea list all-dimensions"],
 ["tickingAreaList",[false],"tickingarea list"],
 ["inputPermissionQuery",[self,movement],"inputpermission query @s movement"],
 ["inputPermissionQuery",[self,movement,Command.InputStateChoice.Enabled],"inputpermission query @s movement enabled"],
 ["inputPermissionQuery",[self,movement,Command.InputStateChoice.Disabled],"inputpermission query @s movement disabled"],
 ["weatherQuery",[],"weather query"],
 ["listPlayers",[],"list"],
 ["testFor",[Command.testForEntityCheck(t)],"testfor @s"],
 ["testFor",[Command.testForBlockCheck(p1,{blockId:"minecraft:stone"})],"testforblock 1 64 2 minecraft:stone"],
 ["testFor",[Command.testForBlocksCheck(p1,p2,p3)],"testforblocks 1 64 2 2 64 3 5 64 6"],
 ["testFor",[Command.testForBlocksCheck(p1,p2,p3,Command.TestForScanChoice.All)],"testforblocks 1 64 2 2 64 3 5 64 6 all"],
 ["testFor",[Command.testForBlocksCheck(p1,p2,p3,Command.TestForScanChoice.Masked)],"testforblocks 1 64 2 2 64 3 5 64 6 masked"],
 ["scheduleDelayAdd",["lesson/init",2,A.ScheduleTimeUnit.Seconds],"schedule delay add lesson/init 2S"],
 ["scheduleDelayAdd",["lesson/init",20,A.ScheduleTimeUnit.BareTicks,Command.scheduleDelayModeNone()],"schedule delay add lesson/init 20"],
 ["scheduleDelayAdd",["lesson/init",40,A.ScheduleTimeUnit.Ticks,Command.scheduleDelayMode(A.ScheduleDelayMode.Append)],"schedule delay add lesson/init 40T append"],
 ["scheduleDelayAdd",["lesson/init",1,A.ScheduleTimeUnit.Days,Command.scheduleDelayMode(A.ScheduleDelayMode.Replace)],"schedule delay add lesson/init 1D replace"],
 ["tellRaw",[t,message],'tellraw @s {"rawtext":[{"translate":"cbx.test"}]}'],
 ["title",[t,Command.titleShow(at,"hello")],"title @s actionbar hello"],
 ["title",[t,Command.titleClear()],"title @s clear"],
 ["title",[t,Command.titleReset()],"title @s reset"],
 ["title",[t,Command.titleTimes(1,2,3)],"title @s times 1 2 3"],
 ["titleRaw",[t,Command.titleRawShow(at,message)],'titleraw @s actionbar {"rawtext":[{"translate":"cbx.test"}]}'],
 ["titleRaw",[t,Command.titleClear()],"titleraw @s clear"],
 ["titleRaw",[t,Command.titleReset()],"titleraw @s reset"],
 ["titleRaw",[t,Command.titleTimes(1,2,3)],"titleraw @s times 1 2 3"],
 ["replaceItem",[block,"minecraft:bread"],"replaceitem block 1 64 2 slot.container 0 minecraft:bread"],
 ["replaceItem",[entity,"minecraft:bread",Command.replaceItemKeep(),{count:2},{data:0}],"replaceitem entity @s slot.hotbar 1 keep minecraft:bread 2 0"],
 ["replaceItem",[entity,"minecraft:bread",undefined,undefined,{data:0}],"replaceitem entity @s slot.hotbar 1 minecraft:bread 1 0"],
 ["replaceItem",[entity,"minecraft:bread",Command.replaceItemDestroy(),undefined,undefined,comp],'replaceitem entity @s slot.hotbar 1 destroy minecraft:bread 1 0 {"minecraft:keep_on_death":{}}']
];
for (const [key,args,expected] of cases2) {
    const count=captured.length;
    const value=MCFunctionExecuteRun[key](...args);
    assert(value instanceof Command.ExecuteRunValue);
    assert.equal(captured.length,count,"reporter must not execute");
    Command[key](...args);
    assert.deepEqual(value.command,captured.at(-1),key+" direct AST equality");
    assert.equal(C.compileCommand(value.command),expected,key);
    assert(!V.hasError(V.validateCommand(value.command)),key+" "+JSON.stringify(V.validateCommand(value.command)));
    const nested=A.createExecuteCommand([{kind:A.ExecuteClauseKind.As,target:t.target}],value.command);
    assert.equal(C.compileCommand(nested),"execute as @s run "+expected);
}
// Phase-four commands: compare direct AST, original C-shaped capture and
// new one-block reporters. Only the dispatch boundary is faked.
const phase4=[
 ["scheduleCancel",[Command.ScheduleCancelScope.Delay,"lesson/init"],"schedule delay clear lesson/init"],
 ["scheduleCancel",[Command.ScheduleCancelScope.Area,"lesson/init"],"schedule on_area_loaded clear function lesson/init"],
 ["scheduleCancel",[Command.ScheduleCancelScope.All,"lesson/init"],"schedule clear lesson/init"],
 ["scheduleAreaAdd",[box,"lesson/init"],"schedule on_area_loaded add 1 64 2 2 64 3 lesson/init"],
 ["scheduleAreaAdd",[circle,"lesson/init"],"schedule on_area_loaded add circle 1 64 2 1 lesson/init"],
 ["scheduleAreaAdd",[Command.scheduleNamedArea("lesson"),"lesson/init"],"schedule on_area_loaded add tickingarea lesson lesson/init"],
 ["scheduleAreaClearNamed",["lesson"],"schedule on_area_loaded clear tickingarea lesson"],
 ["tickingAreaRemoveAll",[],"tickingarea remove_all"]
];
for(const [type,id] of [[A.PackStackType.Server,"server"],[A.PackStackType.Client,"client"]]){
    for(const [details,suffix] of [[undefined,""],[A.PackStackDetails.Default,""],[A.PackStackDetails.Verbose," verbose"],[A.PackStackDetails.VerboseWithoutVanilla," verbose exclude-vanilla"]])
        phase4.push(["packStack",[type,details],"packstack "+id+suffix]);
}
const runC=(handler,polarity=Command.ExecutePolarity.If)=>ExecuteC.execute(()=>{
    ExecuteC.asEntity(t);
    ExecuteC.atEntity(t);
    ExecuteC.ifEntity(polarity,t);
    ExecuteC.runC(handler);
});
// The ordinary selectors also contain INTERACT and GETITEMSPACE. Match by
// action name, not by their different numeric indexes in the RUN dropdowns.
{
    const E=MCFunctionExecuteRun, forward=A.AgentDirection.Forward;
    const reads=E.AgentRunSlotQuery, flags=MCFunctionFields.BooleanLiteral;
    const examples=[
        ["agentTurn",[A.AgentTurn.Left],"agent turn left"],
        ["agentTurn",[A.AgentTurn.Right],"agent turn right"],
        ["agentTeleport",[p1],"agent tp 1 64 2"],
        ["agentPlace",[1,forward],"agent place 1 forward"],
        ["agentCollect",[],"agent collect all"],
        ["agentCollect",["minecraft:stone"],"agent collect minecraft:stone"],
        ["agentTransfer",[1,1,2],"agent transfer 1 1 2"],
        ["agentSetItem",[1,"minecraft:stone",3,0],"agent setitem 1 minecraft:stone 3 0"],
        ["agentSetItem",[27,"lesson:gem",1,2],"agent setitem 27 lesson:gem 1 2"],
        ["agentDrop",[1,1,forward],"agent drop 1 1 forward"],
        ["agentDropAll",[forward],"agent dropall forward"],
        ["agentCreate",[],"agent create"],
        ["agentInteract",[forward],"agent interact forward"],
        ["agentGetPosition",[],"agent getposition"],
        ["agentQuerySlot",[reads.GetItemCount,1],"agent getitemcount 1",
            ()=>Command.agentQuerySlot(Command.AgentSlotQuery.GetItemCount,1)],
        ["agentQuerySlot",[reads.GetItemDetail,27],"agent getitemdetail 27",
            ()=>Command.agentQuerySlot(Command.AgentSlotQuery.GetItemDetail,27)]
    ];
    for(const name of ["Move","Attack","Destroy","Till"])
        examples.push(["agentMoveOrAct",[E.AgentRunAction[name],forward],"agent "+name.toLowerCase()+" forward",
            ()=>Command.agentMoveOrAct(Command.AgentMovementAction[name],forward)]);
    for(const name of ["Mute","WorldBuilder"])for(const flag of [flags.True,flags.False]){
        const id=name.toLowerCase();
        examples.push(["abilitySet",[t,E.RunAbility[name],flag],"ability @s "+id+" "+(flag===flags.True),
            ()=>Command.ability(t,Command.abilitySet(id,flag))]);
    }
    for(const [key,args,line,action] of examples){
        const ordinary=action||(()=>Command[key](...args));
        const sent=dispatches.length, prev=captured.length;
        const value=E[key](...args);
        assert(value instanceof Command.ExecuteRunValue);
        assert.equal(dispatches.length,sent);
        assert.equal(captured.length,prev);
        ordinary();
        assert.deepEqual(value.command,captured.at(-1),key+" ordinary AST");
        assert(!V.hasError(V.validateCommand(value.command)),line);
        assert.equal(C.compileCommand(value.command),line);
        for(const [polarity,condition] of [[Command.ExecutePolarity.If,"if"],[Command.ExecutePolarity.Unless,"unless"]]){
            const before=dispatches.length;
            runC(ordinary,polarity);
            assert.equal(dispatches.length,before+1,line);
            const cShape=dispatches.at(-1);
            const chain=Command.executeTargetContext(Command.ExecuteTargetContextMode.As,t,
                Command.executeTargetContext(Command.ExecuteTargetContextMode.At,t,
                    Command.executeIfEntity(polarity,t,Command.executeEnd())));
            const nested=ExecuteOne.command(chain,value).command;
            assert.equal(dispatches.length,before+1);
            ExecuteOne.execute(chain,value);
            assert.equal(dispatches.length,before+2);
            assert.equal(captured.length,prev+1);
            assert.deepEqual(nested,dispatches.at(-1));
            const compiled="execute as @s at @s "+condition+" entity @s run "+line;
            assert.equal(C.compileCommand(nested),compiled);
            assert.equal(C.compileCommand(cShape),compiled);
            const payload=MCFunctionOrderedPreview.prepareFunctionChunk([nested]);
            assert.equal(payload.encoded,MCFunctionOrderedPreview.encodeUtf16(compiled));
            assert.equal(payload.encoded,MCFunctionOrderedPreview.prepareFunctionChunk([cShape]).encoded);
        }
    }
    const all={target:{kind:A.PlayerTargetKind.Selector,selector:sel(A.SelectorBase.AllPlayers)}};
    const pair=Command.executeTargetContext(Command.ExecuteTargetContextMode.As,all,
        Command.executeTargetContext(Command.ExecuteTargetContextMode.At,t,Command.executeEnd()));
    const group=ExecuteOne.command(pair,E.agentQuerySlot(reads.GetItemDetail,27)).command;
    assert.equal(C.compileCommand(group),"execute as @a at @s run agent getitemdetail 27");
    assert(!V.hasError(V.validateCommand(group)));
    const invalid=[
        E.agentMoveOrAct(-1,forward), E.agentMoveOrAct(0,99), E.agentTurn(99), E.agentTeleport(undefined),
        E.agentPlace(0,forward), E.agentCollect("bad id"), E.agentTransfer(1,1,28), E.agentTransfer(1,0,2),
        E.agentSetItem(1,"minecraft:stone",1,-1), E.agentSetItem(1,"",1,0), E.agentDrop(1,1.5,forward),
        E.agentDropAll(99), E.agentQuerySlot(2,1), E.agentQuerySlot(reads.GetItemCount,0),
        E.agentQuerySlot(reads.GetItemDetail,28), E.agentQuerySlot(reads.GetItemCount,1.5),
        E.abilitySet(t,99,flags.False), E.abilitySet(t,0,undefined), E.abilitySet(t,1,2),
        E.abilitySet(undefined,0,flags.True)
    ];
    for(const value of invalid){
        const sent=dispatches.length, prev=captured.length;
        assert(V.hasError(V.validateCommand(value.command)),JSON.stringify(value.command));
        const chain=Command.executeAs(t,Command.executeEnd());
        const nested=ExecuteOne.command(chain,value).command;
        assert.equal(MCFunctionOrderedPreview.prepareFunctionChunk([nested]),undefined);
        ExecuteOne.execute(chain,value);
        assert.equal(dispatches.length,sent);
        assert.equal(captured.length,prev);
    }
    console.log("PASS Education: "+examples.length+" AST pairs, "+examples.length*2+" C/one-block payload pairs, "+invalid.length+" invalid RUN gates");
}

for(const [key,args,expected] of phase4){
    Command[key](...args);
    const direct=captured.at(-1);
    assert.equal(C.compileCommand(direct),expected,key);
    assert(!V.hasError(V.validateCommand(direct)),key);
    const before=captured.length, sent=dispatches.length, errors=structureErrors.length;
    for(const [polarity,condition] of [[Command.ExecutePolarity.If,"if"],[Command.ExecutePolarity.Unless,"unless"]]){
        runC(()=>Command[key](...args),polarity);
        const nested=dispatches.at(-1);
        assert.equal(C.compileCommand(nested),"execute as @s at @s "+condition+" entity @s run "+expected,key);
        assert.equal(!!MCFunctionRuntime.displayQueryLeaf(nested),key==="packStack",key);
        assert.equal(captured.length,before,"RUN C command must not execute separately");
        assert.equal(structureErrors.length,errors);
        if(key==="packStack"){
            assert.deepEqual(MCFunctionRuntime.displayQueryLeaf(nested),direct);
            assert.equal(MCFunctionOrderedPreview.prepareFunctionChunk([direct]).encoded,
                MCFunctionOrderedPreview.encodeUtf16("\u0000?"+expected));
            assert.equal(MCFunctionOrderedPreview.prepareFunctionChunk([nested]).encoded,
                MCFunctionOrderedPreview.encodeUtf16("\u0000?"+expected.length+":"+C.compileCommand(nested)));
        }
    }
    assert.equal(dispatches.length,sent+2);
    // Existing ordinary name-only cancellation is intentionally not exposed
    // via the required-name-and-function RUN. Keep that exception separate.
    if(key==="scheduleAreaClearNamed")continue;
    const beforeReport=captured.length, beforeDispatch=dispatches.length;
    const value=MCFunctionExecuteRun[key](...args);
    assert(value instanceof Command.ExecuteRunValue,key);
    assert.equal(captured.length,beforeReport,"reporter does not execute");
    assert.equal(dispatches.length,beforeDispatch,"reporter does not dispatch");
    assert.deepEqual(value.command,direct,key+" shared canonical AST");
    assert(!V.hasError(V.validateCommand(value.command)),key);
    for(const [polarity,condition] of [[Command.ExecutePolarity.If,"if"],[Command.ExecutePolarity.Unless,"unless"]]){
        const conditional=Command.executeIfEntity(polarity,t,Command.executeEnd());
        const scoped=key==="tickingAreaRemoveAll"?Command.executeIn(Command.ExecuteDimensionChoice.Overworld,conditional):conditional;
        const chain=Command.executeTargetContext(Command.ExecuteTargetContextMode.As,t,
            Command.executeTargetContext(Command.ExecuteTargetContextMode.At,t,scoped));
        const nestedValue=ExecuteOne.command(chain,value);
        const dimension=key==="tickingAreaRemoveAll"?"in overworld ":"";
        assert.equal(C.compileCommand(nestedValue.command),"execute as @s at @s "+dimension+condition+" entity @s run "+expected,key);
        assert.equal(dispatches.length,beforeDispatch+(polarity===Command.ExecutePolarity.If?0:1),"nested reporter does not dispatch");
        ExecuteOne.execute(chain,value);
        const nested=dispatches.at(-1);
        assert.deepEqual(nested,nestedValue.command,key+" one-block execute and command reporter equality");
        assert.equal(captured.length,beforeReport,"leaf must not execute separately");
        if(key==="packStack"){
            assert.equal(MCFunctionRuntime.displayQueryLeaf(nested),value.command);
            assert.equal(MCFunctionOrderedPreview.prepareFunctionChunk([nested]).encoded,
                MCFunctionOrderedPreview.encodeUtf16("\u0000?"+expected.length+":"+C.compileCommand(nested)));
        } else {
            assert.equal(MCFunctionRuntime.displayQueryLeaf(nested),undefined);
        }
    }
    assert.equal(dispatches.length,beforeDispatch+2);
}
for(const [key,args] of [
 ["scheduleCancel",[-1,"lesson/init"]],
 ["scheduleCancel",[Command.ScheduleCancelScope.Delay,""]],
 ["scheduleCancel",[Command.ScheduleCancelScope.Area,"/lesson/init"]],
 ["scheduleAreaAdd",[box,""]],
 ["scheduleAreaAdd",[undefined,"lesson/init"]]
]){
    const sent=dispatches.length, errors=structureErrors.length;
    runC(()=>Command[key](...args));
    assert.equal(dispatches.length,sent,"invalid C RUN must not dispatch");
    assert.equal(structureErrors.length,errors+1);
}
for(const [key,args,code] of [
 ["scheduleCancel",[undefined,"lesson/init"],"SCHEDULE_ACTION_INVALID"],
 ["scheduleCancel",[-1,"lesson/init"],"SCHEDULE_ACTION_INVALID"],
 ["scheduleCancel",[A.ScheduleAction.AreaClearNamed,"lesson/init"],"SCHEDULE_ACTION_INVALID"],
 ["scheduleCancel",[Command.ScheduleCancelScope.All,undefined],"SCHEDULE_FUNCTION_INVALID"],
 ["scheduleCancel",[Command.ScheduleCancelScope.Delay,""],"SCHEDULE_FUNCTION_INVALID"],
 ["scheduleCancel",[Command.ScheduleCancelScope.Area,"/lesson/init"],"SCHEDULE_FUNCTION_INVALID"],
 ["scheduleAreaAdd",[box,""],"SCHEDULE_FUNCTION_INVALID"],
 ["scheduleAreaAdd",[undefined,"lesson/init"],undefined],
 ["packStack",[99],"PACKSTACK_TYPE_INVALID"],
 ["packStack",[A.PackStackType.Server,99],"PACKSTACK_DETAILS_INVALID"]
]){
    const beforeDispatch=dispatches.length,beforeCapture=captured.length;
    const invalid=MCFunctionExecuteRun[key](...args);
    const issues=V.validateCommand(invalid.command);
    assert(V.hasError(issues),key);
    if(code)assert(issues.some(i=>i.code===code&&i.level===V.ValidationLevel.Error),code);
    const chain=Command.executeAs(t,Command.executeEnd());
    const nested=ExecuteOne.command(chain,invalid).command;
    assert.equal(MCFunctionOrderedPreview.prepareFunctionChunk([nested]),undefined,key);
    ExecuteOne.execute(chain,invalid);
    assert.equal(dispatches.length,beforeDispatch,key+" invalid reporter must not dispatch");
    assert.equal(captured.length,beforeCapture);
}
console.log("PASS 16 ordinary AST cases, 32 C-shaped compilation/capture cases, 24 PACKSTACK query payload scenarios, 5 invalid C RUN gates");
console.log("PASS 15 new RUN AST comparisons, 30 one-block/nested command comparisons, 16 scoped PACKSTACK payload comparisons, 10 invalid one-block RUN gates");
// Both root EXECUTE error paths retain stable codes and block dispatch.
for(const [language,validationMessage,cycleMessage] of [
    [MCFunctionNotice.Language.Korean,
        "ERROR [EXECUTE_VALIDATION] EXECUTE 정의가 잘못되어 RUN 실행을 차단했습니다.",
        "ERROR [EXECUTE_CYCLE] EXECUTE 조건 연결이 순환되어 RUN 실행을 차단했습니다."],
    [MCFunctionNotice.Language.English,
        "ERROR [EXECUTE_VALIDATION] Invalid EXECUTE definition; RUN blocked.",
        "ERROR [EXECUTE_CYCLE] Cyclic EXECUTE clauses; RUN blocked."],
    [MCFunctionNotice.Language.Japanese,
        "ERROR [EXECUTE_VALIDATION] EXECUTE の定義が無効なため、RUN の実行を中止しました。",
        "ERROR [EXECUTE_CYCLE] EXECUTE の条件接続が循環しているため、RUN の実行を中止しました。"]
]){
    MCFunctionNotice.setLanguage(language);
    const beforeDispatch=dispatches.length,beforeCapture=captured.length,beforeNotice=notices.length;
    ExecuteOne.execute(Command.executeAs(t,Command.executeEnd()),
        MCFunctionExecuteRun.scheduleCancel(Command.ScheduleCancelScope.Delay,""));
    assert.equal(notices.at(-1),validationMessage);
    const cyclic=Command.executeAs(t,Command.executeEnd());
    cyclic.next=cyclic;
    ExecuteOne.execute(cyclic,MCFunctionExecuteRun.packStack(A.PackStackType.Server));
    assert.equal(notices.at(-1),cycleMessage);
    assert.equal(notices.length,beforeNotice+2);
    assert.equal(dispatches.length,beforeDispatch);
    assert.equal(captured.length,beforeCapture);
}
MCFunctionNotice.setLanguage(MCFunctionNotice.Language.English);
console.log("PASS ordinary PACKSTACK help KO/EN/JA, EXECUTE_VALIDATION and EXECUTE_CYCLE KO/EN/JA, no dispatch");
// Required RUN cancellation MUST NOT broaden a missing function to name-only.
for(const missing of [undefined,""," ","/lesson/init"]) {
    const invalid=MCFunctionExecuteRun.scheduleAreaClearNamed("lesson",missing).command;
    assert(V.validateCommand(invalid).some(i=>i.code==="SCHEDULE_FUNCTION_INVALID"&&i.level===V.ValidationLevel.Error));
    assert(V.hasError(V.validateCommand(A.createExecuteCommand([{kind:A.ExecuteClauseKind.As,target:t.target}],invalid))));
    assert.equal(MCFunctionOrderedPreview.prepareFunctionChunk([invalid]),undefined);
}
Command.scheduleAreaClearNamed("lesson","");
assert.equal(C.compileCommand(captured.at(-1)),"schedule on_area_loaded clear tickingarea lesson");
assert(!V.hasError(V.validateCommand(captured.at(-1))));
// The collapsed scan input must preserve the absent suffix. An actual invalid
// enum (including NaN) must not be silently replaced by all.
const absent=Command.testForBlocksCheck(p1,p2,p3,undefined);
assert.equal(absent.check.scan,undefined);
for(const bad of [NaN,-1,99]) {
    const invalid=MCFunctionExecuteRun.testFor(Command.testForBlocksCheck(p1,p2,p3,bad)).command;
    assert(V.validateCommand(invalid).some(i=>i.code==="TESTFORBLOCKS_SCAN_INVALID"&&i.level===V.ValidationLevel.Error));
}
const query=MCFunctionExecuteRun.inputPermissionQuery(self,movement).command;
assert.equal(query.query,true);
assert.equal(query.state,undefined);
assert(V.validateCommand(MCFunctionExecuteRun.inputPermissionQuery(self,movement,99).command).some(i=>i.code==="INPUTPERMISSION_STATE_INVALID"));
// Existing typed bridge query dispatch and scope metadata must be used for
// both new reporters: no raw command routing or wire-format change.
for (const leaf of [
 query,
 MCFunctionExecuteRun.inputPermissionQuery(self,movement,Command.InputStateChoice.Enabled).command,
 MCFunctionExecuteRun.inputPermissionQuery(self,movement,Command.InputStateChoice.Disabled).command,
 MCFunctionExecuteRun.weatherQuery().command,
 MCFunctionExecuteRun.tickingAreaList().command,
 MCFunctionExecuteRun.tickingAreaList(true).command,
 MCFunctionExecuteRun.tickingAreaPreload(named).command,
 MCFunctionExecuteRun.tickingAreaPreload(located).command]) {
    assert(MCFunctionRuntime.isBridgeDisplayQuery(leaf));
    const nested=A.createExecuteCommand([{kind:A.ExecuteClauseKind.As,target:t.target}],leaf);
    assert.equal(MCFunctionRuntime.displayQueryLeaf(nested),leaf);
    const plain=MCFunctionOrderedPreview.prepareFunctionChunk([leaf]);
    const scoped=MCFunctionOrderedPreview.prepareFunctionChunk([nested]);
    assert.equal(plain.encoded,MCFunctionOrderedPreview.encodeUtf16("\u0000?"+C.compileCommand(leaf)));
    assert.equal(scoped.encoded,MCFunctionOrderedPreview.encodeUtf16("\u0000?"+C.compileCommand(leaf).length+":"+C.compileCommand(nested)));
}
assert(!MCFunctionRuntime.isBridgeDisplayQuery(MCFunctionExecuteRun.inputPermission(self,movement,Command.InputStateChoice.Enabled).command));
const whoMessage=MCFunctionExecuteRun.tellRaw(initiator,message).command;
const line=C.compileCommand(whoMessage);
assert.deepEqual(C.dialogueInitiatorBinding(whoMessage,line),{line,positions:[8]});
const whoReplace=MCFunctionExecuteRun.replaceItem(Command.replaceItemDestinationEntity(initiator,A.SlotLocation.Hotbar,1),"minecraft:bread").command;
const replaceLine=C.compileCommand(whoReplace);
assert.deepEqual(C.dialogueInitiatorBinding(whoReplace,replaceLine),{line:replaceLine,positions:[19]});
// Exercise the actual ordered submit -> nonce/status -> cleanup -> history hook.
// The fake player is a scoreboard/receipt transport only, not a world or Script API.
const O=MCFunctionOrderedPreview,S=MCFunctionTickingAreaSession;
const scores=new Map();
let receiverStatus=2,wrongNonce=false,failCommit=false;
let commits=0;
const player={execute(line) {
    const tokens=line.split(" ");
    if(tokens[0]==="scoreboard"&&tokens[1]==="players"&&tokens[3]==="@s"){
        const action=tokens[2],object=tokens[4];
        if(action==="set"){scores.set(object,Number(tokens[5]));return true;}
        if(action==="test"){const score=scores.get(object);return score!==undefined&&score>=Number(tokens[5])&&score<=Number(tokens[6]);}
        if(action==="reset"){scores.delete(object);return true;}
    }
    if(line.startsWith("scriptevent cbxp4o2h:commit ")){
        commits++;
        if(failCommit)return false;
        scores.set("cbxo2h",receiverStatus);
        if(wrongNonce)scores.set("cbxo2hn",-1);
    }
    return true;
}};
const loops={pause(){}};
const TimeQuery={GameTime:0},gameplay={timeQuery(){return 1;}};
O.setAckTransport(O.AckTransport.PlayerScoreboard);
O.setReceiptMode(true);
O.setDiagnosticsEnabled(true);
const inDim=(d,leaf,extra=[])=>A.createExecuteCommand([{kind:A.ExecuteClauseKind.In,dimension:d},...extra],leaf);
const ow=A.ExecuteDimension.Overworld,nether=A.ExecuteDimension.Nether;
const run=(d,k,...args)=>inDim(d,MCFunctionExecuteRun[k](...args).command);
const submit=(node,status=2,route="native_command",fn=false)=>{
    notices.length=0;receiverStatus=status;
    O.submit(route,[node],false,fn);
    assert.equal(O.lastAckStatus(),wrongNonce?O.AckStatus.Error:failCommit?O.AckStatus.SendFailed:status===0?O.AckStatus.Timeout:status);
    return notices.filter(x=>x.includes("[SESSION_KNOWN]")).join("\n");
};
const allList=MCFunctionExecuteRun.tickingAreaList(true).command;
const list=()=>submit(allList,10,"query");
assert.match(list(),/No acknowledged record/);
submit(run(ow,"tickingAreaAddRegion",box,"lesson",preloadOn));
const addId=O.lastRequestId();
submit(run(nether,"tickingAreaAddRegion",box,"lesson"));
let history=list();
assert.match(history,/overworld \/ lesson \/ preload=true/);
assert(history.includes("ACK "+addId));
assert.match(history,/nether \/ lesson \/ preload=unknown/);
assert.match(history,/not current world state/);
assert(!history.includes("uncertain"));
O.setDiagnosticsEnabled(false);
assert(!list().includes(" · ACK "));
O.setDiagnosticsEnabled(true);
assert(!submit(run(ow,"tickingAreaList"),10).includes("nether / lesson"));
assert.match(submit(MCFunctionExecuteRun.tickingAreaList().command,10,"query"),/Single execution dimension not established/);
assert.equal(submit(run(ow,"tickingAreaList"),2),"","condition false DONE query must stay silent");
assert.equal(submit(run(ow,"tickingAreaList"),9),"","ZERO_RESULT query must stay silent");
submit(run(ow,"tickingAreaPreload",named,preloadOff));
assert.match(submit(run(ow,"tickingAreaPreload",named),10),/preload=false/);
assert.match(submit(run(ow,"tickingAreaPreload",located),10),/No acknowledged record/);
for(const status of [3,9,0]){
    submit(run(ow,"tickingAreaPreload",named,preloadOn),status);
    history=submit(run(ow,"tickingAreaPreload",named),10);
    assert.match(history,/preload=false.*uncertain/);
}
wrongNonce=true;
submit(run(ow,"tickingAreaPreload",named,preloadOn));
wrongNonce=false;
assert.match(submit(run(ow,"tickingAreaPreload",named),10),/preload=false.*uncertain/);
failCommit=true;
submit(run(ow,"tickingAreaPreload",named,preloadOn));
failCommit=false;
assert.match(submit(run(ow,"tickingAreaPreload",named),10),/preload=false.*uncertain/);
submit(run(ow,"tickingAreaPreload",named,preloadOn));
assert(!submit(run(ow,"tickingAreaPreload",named),10).includes("uncertain"));
submit(run(ow,"tickingAreaRemove",named));
assert.match(submit(run(ow,"tickingAreaList"),10),/No acknowledged record/);
assert.match(list(),/nether \/ lesson/);
// Missing dimension, relative geometry, coordinate references, unknown/multi
// execution scope and batch receipts must not create false per-area records.
submit(MCFunctionExecuteRun.tickingAreaAddRegion(box,"no_dimension").command);
const rel=Command.scheduleBox({position:A.createRelativePosition(0,0,0)},p2);
submit(run(ow,"tickingAreaAddRegion",rel,"relative"));
submit(run(ow,"tickingAreaAddRegion",box));
submit(run(ow,"tickingAreaPreload",located,preloadOn));
const multi=inDim(ow,MCFunctionExecuteRun.tickingAreaAddRegion(box,"multi").command,
    [{kind:A.ExecuteClauseKind.As,target:{kind:A.PlayerTargetKind.Selector,selector:sel(A.SelectorBase.AllPlayers)}}]);
submit(multi);
const afterAt=inDim(ow,MCFunctionExecuteRun.tickingAreaAddRegion(box,"after_at").command,[{kind:A.ExecuteClauseKind.At,target:t.target}]);
submit(afterAt);
submit(inDim(ow,run(ow,"tickingAreaAddRegion",box,"nested")));
submit(run(ow,"tickingAreaAddRegion",box,"function_preview"),2,"native_command",true);
const noReceipt=run(ow,"tickingAreaAddRegion",box,"wrong_request");
S.acceptReceipt("native_command",noReceipt,"qgood","qwrong",O.AckStatus.Done,true);
S.acceptReceipt("native_command",noReceipt,"qgood","qgood",O.AckStatus.Done,false);
S.acceptReceipt("query",noReceipt,"qgood","qgood",O.AckStatus.Done,true);
history=list();
for(const excluded of ["no_dimension","relative","multi","after_at","nested","function_preview","wrong_request"])assert(!history.includes(excluded),excluded);
assert.match(history,/nether \/ lesson \/ preload=unknown.*uncertain/);
const batched=run(ow,"tickingAreaAddRegion",box,"prepared");
receiverStatus=2;
O.submitPrepared("native_command",O.prepareFunctionChunk([batched]),false);
assert.equal(O.lastAckStatus(),2);
assert(!list().includes("prepared"));
const add=run(ow,"tickingAreaAddRegion",box,"fresh");
submit(add);
assert.match(list(),/fresh/);
S.notePotentialChanges([A.createRawCommand("say unknown")]);
assert.match(list(),/fresh.*uncertain/);
// Whole-area removal has no per-name receipt. Preserve uncertainty instead
// of clearing history or inventing a world count. Fake receipts only.
submit(run(ow,"tickingAreaAddRegion",box,"whole_remove_probe_ow"));
submit(run(nether,"tickingAreaAddRegion",box,"whole_remove_probe_nether"));
const removeAll=MCFunctionExecuteRun.tickingAreaRemoveAll().command;
submit(inDim(ow,removeAll));
history=list();
assert.match(history,/overworld \/ whole_remove_probe_ow \/ preload=unknown.*uncertain/);
assert.match(history,/nether \/ whole_remove_probe_nether \/ preload=unknown/);
assert(!history.split("\n").find(x=>x.includes("whole_remove_probe_nether")).includes("uncertain"));
submit(removeAll);
assert.match(list(),/nether \/ whole_remove_probe_nether \/ preload=unknown.*uncertain/);
console.log("PASS simulated remove_all receipt conservatively invalidates relevant dimension or unknown scope");
const beforeInvalid=commits;
O.submit("native_command",[run(ow,"scheduleAreaClearNamed","lesson","")]);
assert.equal(O.lastAckStatus(),O.AckStatus.Rejected);
assert.equal(commits,beforeInvalid);
console.log("PASS single nonce-bound TICKINGAREA history: matching ACK, query fallback, stale failures, scope and opaque batch gates");
console.log("PASS selector name quoting / validation, 42 direct-vs-RUN AST and nested compiler cases, 16 typed query payloads, initiator positions");
`;
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'cbx-run-name-'));
try{
    const file=path.join(temp,'fixture.ts');
    const sourceText=[
        'namespace MCFunctionAST {\n'+ast.join('\n')+'\n}',
        // Node transform-types does not bind all unqualified namespace enum references.
        // Supply the same exported enum used by the real TypeScript/PXT namespace compiler.
        'const CommandKind=MCFunctionAST.CommandKind;', ...other,
        read('src/registry/registry_lookup.generated.ts'),
        'namespace MCFunctionMakeCodeNativePilot {\n'+['src/registry/makecode_native_pilot.generated.ts','src/registry/makecode_native_pilot.ts'].map(f=>body(f,'MCFunctionMakeCodeNativePilot')).join('\n')+'\n}',
        read('src/compiler/compiler.ts'), read('src/validator/validator.ts'), read('src/fields/value_input.ts'),
        'const captured=[],dispatches=[],structureErrors=[];\nnamespace Command {\nexport function executeAudioCommand(command){ if(!ExecuteC.captureRunCommand(MCFunctionValidator.validateCommand(command),command))captured.push(command); }\n'+commands.join('\n')+'\n}',
        read('src/blocks/command_adapter.ts'),source,read('src/blocks/execute_shape_namespaces.ts'),
        'namespace FunctionFile { export function allowCommandExecution(){return true;} export function capturePreviewAction(issues,action,command){return ExecuteC.captureRunCommand(issues,command);} export function reportStructureError(code,message){structureErrors.push({code,message});} }',
        'namespace RuntimeBridge { export function initializePreview(){} } namespace MCFunctionTagListDirect {export function tryDisplay(){return false;}} namespace MCFunctionCBX12Bridge {export function isEnabled(){return true;} export function execute(command){dispatches.push(command);}}',
        read('src/preview/runtime_dispatcher.ts'),
        read('src/preview/notice_language.ts'),
        'const notices=[]; namespace MCFunctionPreview { export function previewSay(message){notices.push(message);} export function observeSessionBooleanSetting(command){} }',
        'Array.prototype.removeAt=function(i){return this.splice(i,1)[0];};',
        read('src/preview/ticking_area_session.ts'),read('src/preview/ordered_preview.ts'),fixture
    ].join('\n');
    fs.writeFileSync(file,sourceText);
    cp.execFileSync(process.execPath,['--experimental-transform-types',file],{stdio:'inherit'});
} finally {fs.rmSync(temp,{recursive:true,force:true});}
console.log('PASS 111 RUN reporters and KO/JA placeholders and help; no PXT or in-game check');
