/* Local semantic test only. No PXT or real Minecraft execution is claimed.
 * Run: NODE_PATH=<typescript installation>/node_modules node tests/dev/chunk_functionfile_runtime_mock.cjs
 * The optional receiver argument is a local-only BP execution.js; BP code is never committed.
 */
const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path'),os=require('os'),ts=require('typescript');
const root=path.resolve(__dirname,'../..'),config=JSON.parse(fs.readFileSync(path.join(root,'pxt.json')));
const files=config.files.filter(f=>f.endsWith('.ts')&&f!=='main.ts').map(f=>path.join(root,f));
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'cbx-chunk-'));let compiled='';
const program=ts.createProgram([...files,path.join(__dirname,'chunk_preview_api.d.ts'),
 path.join(root,'tests/CHUNK_FUNCTIONFILES_ON_MAIN.ts'),path.join(root,'tests/NPC_DIALOGUE_LANGUAGE_MAIN.ts')],
 {target:ts.ScriptTarget.ES5,module:ts.ModuleKind.None,outFile:path.join(temp,'all.js'),skipLibCheck:true});
const errors=ts.getPreEmitDiagnostics(program).filter(d=>d.category===ts.DiagnosticCategory.Error);
assert.equal(errors.length,0,ts.formatDiagnosticsWithColorAndContext(errors,{getCanonicalFileName:f=>f,getCurrentDirectory:()=>root,getNewLine:()=> '\n'}));
program.emit(undefined,(file,data)=>{if(file.endsWith('.js'))compiled=data});assert(compiled);
const receiverPath=process.argv[2];assert(receiverPath,'Pass local BP execution.js path (not included in git)');
const receiver=fs.readFileSync(receiverPath,'utf8').replace(/^import .*?;\s*$/gm,'').replace(/^export function /gm,'function ');
const queryPath=path.join(path.dirname(receiverPath),'preview_queries.js');
const queries=fs.existsSync(queryPath) ? fs.readFileSync(queryPath,'utf8')
 .replace(/^import .*?;\s*$/gm,'').replace(/^export function /gm,'function ') : '';
const resourcePath=process.argv[3];
const resourceReceiver=resourcePath ? fs.readFileSync(resourcePath,'utf8').replace(/^import .*?;\s*$/gm,'') : '';
const localizerPath=[path.join(path.dirname(receiverPath),'localization.js'),
 resourcePath && path.join(path.dirname(resourcePath),'localization.js'),
 path.join(root,'../ProjectSrc/CBXLiveDialogue/localization.js')]
 .find(file=>file&&fs.existsSync(file));
const localizer=localizerPath ? fs.readFileSync(localizerPath,'utf8').replace(/^export function /gm,'function ') : '';
function fixture(options={}){
 const chats={},out=[],native=[],executed=[],jobs=[],background=[],events=[],objectives=new Map(),clockStages=[];
 let weatherChanged;
 const properties=options.properties || new Map();
 const dimension={id:'minecraft:overworld',getWeather:options.missingWeatherApi ? undefined : ()=> 'Rain',
  getEntities:({tags})=>tags.every(t=>p.tags.has(t))?[p]:[]};
 const world={getAllPlayers:()=>[p],getDimension:name=>name==='overworld'?dimension:{getEntities:()=>[]},
  afterEvents:{weatherChange:{subscribe:handler=>{weatherChanged=handler}},playerLeave:{subscribe:()=>{}}},
  getDynamicProperty:id=>properties.get(id),setDynamicProperty:(id,value)=>properties.set(id,value),
  getDay:()=>12,getTimeOfDay:()=>123,getAbsoluteTime:()=>288123,gameRules:{keepInventory:true},
  scoreboard:{getObjectives:()=>[...objectives.values()],getObjective:id=>objectives.get(id),
    getParticipants:()=>[...new Map([...objectives.values()].flatMap(o=>o.getScores())
        .map(entry=>[entry.participant.id,entry.participant])).values()],
    addObjective:id=>{
   const scores=new Map(),o={id,displayName:id,getScore:p=>scores.get(p.id||p),setScore:(p,n)=>scores.set(p.id||p,n),
    removeParticipant:p=>scores.delete(p.id||p),getScores:()=>[...scores].map(([id,score])=>({participant:{id,displayName:id},score}))};
   objectives.set(id,o);return o
  }}};
 const system={currentTick:100,run:f=>jobs.push(f),runTimeout:()=>{},afterEvents:{scriptEventReceive:{subscribe:f=>events.push(f)}}};
 const p={id:'owner',name:'Owner',isValid:true,dimension,scoreboardIdentity:{id:'owner'},
  inputPermissions:{isPermissionCategoryEnabled:category=>category===1},
  typeId:'minecraft:player',tags:new Set(),getTags:()=>[...p.tags],sendMessage:s=>out.push(s),hasTag:t=>p.tags.has(t),addTag:t=>p.tags.add(t),removeTag:t=>p.tags.delete(t),runCommand:line=>{
   executed.push(line);
   return {successCount:line.startsWith('packstack ') ? 2 : command(line,true)?1:0}
  }};
 const score=(obj,who)=>objectives.get(obj)?.getScore(who==='@s'?p:who);
 function command(line,fromReceiver=false){
  if(!fromReceiver){native.push(line);assert(line.length<=200,'all submitted native commands <=200 chars');}
  let m=/^scriptevent (\S+) (.*)$/.exec(line);
  if(m){if(options.dropResourcePart&&m[1]==='cbxresource:part')return true;if(options.failPart&&m[1].endsWith(':part'))return false;if(options.holdReceipt&&m[1].endsWith(':commit'))return true;events.forEach(f=>f({id:m[1],message:m[2],sourceEntity:p}));assert.equal(executed.length,options.executedBefore||0,'no partial execution');return true;}
  if(line.startsWith('tellraw ')){out.push(line);return true}
  if(line.startsWith('say ')){out.push(line);return true}
  m=/^scoreboard players (set|add|test|reset) (\S+) (\S+)(?: (-?\d+)(?: (-?\d+))?)?$/.exec(line);
  if(m){const o=objectives.get(m[3]);if(!o)return false;const who=m[2]==='@s'?p:m[2];if(m[1]==='set'){o.setScore(who,+m[4]);return true}if(m[1]==='add'){o.setScore(who,(o.getScore(who)||0)+Number(m[4]));return true}if(m[1]==='reset'){o.removeParticipant(who);return true}const n=o.getScore(who);return n!==undefined&&n>=+m[4]&&n<=+m[5];}
  m=/^scoreboard players operation (\S+) (\S+) (=|\+=) (\S+) (\S+)$/.exec(line);
  if(m){let n=score(m[2],m[1]),r=score(m[5],m[4]);if(r===undefined)return false;objectives.get(m[2]).setScore(m[1],m[3]==='='?r:n+r);return true}
  m=/^tag @s (add|remove) (\S+)$/.exec(line);if(m){if(m[1]==='add')p.tags.add(m[2]);else p.tags.delete(m[2]);return true}
  m=/^testfor @s\[tag=(\S+)\]$/.exec(line);if(m)return p.tags.has(m[1]);
  if(line==='testfor @s')return true;
  if(line==='weather rain')return true;
  m=/^execute as @s run tag @s add (\S+)$/.exec(line);if(m){p.tags.add(m[1]);return true}
  m=/^execute if (entity|blocks?) (.*) run scoreboard objectives list$/.exec(line);
  if(m)return m[2]==='@s'||m[2].endsWith('stone')||m[2].endsWith('masked');
  if(line==='scoreboard objectives list')return true;
  if(line.startsWith('execute as @s positioned 8 80 8 run '))
   return command(line.slice('execute as @s positioned 8 80 8 run '.length),true);
  if(line.startsWith('execute ')){
   let t=line.split(' '),pass=true;
   while(t[0]==='execute'){
    t.shift();while(t[0]==='if'||t[0]==='unless'){const mode=t.shift();assert.equal(t.shift(),'score');const who=t.shift().replace(/^"(.*)"$/,'$1'),obj=t.shift();assert.equal(t.shift(),'matches');const value=t.shift();const equal=score(obj,who)===Number(value);pass=pass&&(mode==='if'?equal:!equal)}assert.equal(t.shift(),'run');
   }
   return pass&&command(t.join(' '),true);
  }
  throw Error('unexpected command '+line);
 }
 function flush(){while(jobs.length){system.currentTick++;jobs.shift()()}}
 function flushBackground(){while(background.length)background.shift()()}
 const ctx=vm.createContext({console,Math,Number,Set,Map,system,world,CommandPermissionLevel:{GameDirectors:1,Owner:4},InputPermissionCategory:{Camera:1},TimeQuery:{GameTime:1},gameplay:{timeQuery:()=>{clockStages.push(ctx.MCFunctionOrderedPreview.lastClockStage());if(options.onClock)options.onClock(ctx,native,flushBackground);return system.currentTick}},loops:{pause:duration=>{flush();if(options.onPause)options.onPause(duration,flushBackground)},runInBackground:f=>background.push(f),forever:()=>{throw Error('unexpected background worker')}},player:{onChat:(n,f)=>chats[n]=f,say:s=>out.push(s),execute:command}});
 vm.runInContext(localizer,ctx);
 vm.runInContext(queries,ctx);
 if(resourceReceiver) vm.runInContext("(function () {\n" + resourceReceiver + "\n})();", ctx);
 vm.runInContext(receiver,ctx);flush();world.scoreboard.addObjective('cbx_ff1');
 vm.runInContext(compiled,ctx);assert.equal(executed.length,0,'definition capture never executes authored commands');
 return{ctx,chats,out,native,executed,clockStages,p,objectives,flush,flushBackground,
  weatherChanged:(dimension,newWeather)=>weatherChanged({dimension,newWeather}),
  run(name){options.executedBefore=executed.length;chats[name]();flush();return ctx.MCFunctionOrderedPreview.lastAckStatus()}};
}
const f=fixture();assert.equal(f.run('ffready'),2);assert.equal(f.run('ffreset'),2);assert.equal(f.executed.length,4);
const before=f.executed.length;assert.equal(f.run('ffflow'),2,f.out.join('\n'));
assert.equal(f.executed.length-before,5,'five ordered batch commands');
assert.equal(f.objectives.get('cbx_ff1').getScore('#r'),17);assert(f.p.tags.has('cbx_ff_ok'));
f.run('ffcheck');assert(f.out.some(s=>s.includes('result17=true goodTag=true badTag=false ack=2')));
assert.equal(f.run('fffalse'),9);assert(!f.p.tags.has('cbx_ff_bad'));f.run('ffcheck');assert(f.out.some(s=>s.includes('ack=9')));
const clocks=f.clockStages.length;f.run('ffstate');assert.equal(f.clockStages.length,clocks,'status must not query clock');
assert(f.native.some(s=>s.startsWith('scriptevent cbxp4o2h:begin ')));assert(!f.native.some(s=>s.includes(':batch ')));
assert.equal(f.clockStages.length,24,'four completed actual requests, six clock points each');
// Freeze/re-entry at the first native clock yield: original AST and extra submit must not affect current plan.
let node,entered=false;const frozen=fixture({onClock:(ctx,native)=>{if(!node||entered)return;entered=true;node.message='MUTATED';const n=native.length;ctx.MCFunctionOrderedPreview.submit('reentrant',[ctx.MCFunctionAST.createSayCommand('BAD')]);assert(native.length>=n);}});
node=frozen.ctx.MCFunctionAST.createSayCommand('ORIGINAL');frozen.ctx.RuntimeBridge.initializePreview();frozen.ctx.MCFunctionOrderedPreview.submit('snapshot',[node]);assert(frozen.executed.includes('say ORIGINAL'));assert(!frozen.executed.includes('say MUTATED'));assert(!frozen.executed.includes('say BAD'));
const fail=fixture({failPart:true});assert.equal(fail.run('ffsetup'),6);assert.equal(fail.executed.length,0,'failed incomplete request not executed');
const largeBefore=f.executed.length;assert.equal(f.run('fflarge'),2);assert.equal(f.executed.length-largeBefore,66);assert.equal(f.objectives.get('cbx_ff1').getScore('#r'),81);f.run('fflargecheck');assert(f.out.some(s=>s.includes('result81=true ack=2')));
const largeBegin=f.native.filter(s=>s.startsWith('scriptevent cbxp4o2h:begin ')).at(-1).split(' ');assert(Number(largeBegin[4])>1400);assert(Number(largeBegin[3])>15);
const cap=fixture();cap.ctx.RuntimeBridge.initializePreview();cap.ctx.MCFunctionOrderedPreview.submit('long_line',[cap.ctx.MCFunctionAST.createSayCommand('x'.repeat(360))]);assert.equal(cap.ctx.MCFunctionOrderedPreview.lastAckStatus(),2);assert.equal(cap.executed.length,1,'single command encoded >1400 accepted');
const comments=fixture();comments.ctx.RuntimeBridge.initializePreview();comments.ctx.MCFunctionOrderedPreview.submit('comments',[comments.ctx.MCFunctionAST.createRawCommand('# full line comment'),comments.ctx.MCFunctionAST.createSayCommand('HASH # preserved')]);assert.equal(comments.ctx.MCFunctionOrderedPreview.lastAckStatus(),2);assert.deepEqual(comments.executed,['say HASH # preserved']);
const integrity=fixture();integrity.ctx.RuntimeBridge.initializePreview();integrity.ctx.MCFunctionOrderedPreview.submit('bad_line',[integrity.ctx.MCFunctionAST.createRawCommand('say a\nb')]);assert.equal(integrity.ctx.MCFunctionOrderedPreview.lastAckStatus(),7);assert.equal(integrity.executed.length,0);

const execute = fixture();
execute.ctx.Preview.diagnostics(true);
vm.runInContext(`
    function compareScore(value) {
        return Command.executeIfScore(Command.ExecutePolarity.If,
            Command.scoreboardFakePlayer("#r"), "cbx_ff1",
            MCFunctionFields.rangeMinMax(value, value), Command.executeEnd());
    }
    FunctionFile.define("zero_then_run", function () {
        Command.execute(compareScore(99), MCFunctionExecuteRun.nestedExecute(compareScore(0),
            MCFunctionExecuteRun.tag(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), "never")));
        Command.execute(compareScore(0), MCFunctionExecuteRun.tag(
            MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), "did_run"));
        Command.say("AFTER_ZERO");
    });
    FunctionFile.define("zero_then_error", function () {
        Command.execute(compareScore(99), MCFunctionExecuteRun.tag(
            MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), "never"));
        Command.execute(compareScore(0), MCFunctionExecuteRun.tag(
            MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), "did_run"));
        Command.say("NEVER_AFTER_ERROR");
    });
    FunctionFile.define("ordinary_zero", function () {
        Command.raw("testfor @s[tag=never]");
        Command.say("NEVER_AFTER_ORDINARY_ZERO");
    });
`, execute.ctx);
execute.objectives.get('cbx_ff1').setScore('#r', 0);
assert.equal(execute.run('zero_then_run'), 9, 'uncached preview retains the zero result');
assert(!execute.p.hasTag('never'));
assert(execute.p.hasTag('did_run'));
assert(execute.executed.includes('say AFTER_ZERO'));
assert(execute.out.some(s => /firstStep=1 zeroSteps=1 completed=2 laterSteps=PROCESSED/.test(s)));
execute.flushBackground();
assert.equal(execute.run('zero_then_run'), 9, 'prepared packet retains the same policy');
const nativeRun = execute.p.runCommand;
execute.p.runCommand = line => {
    if (line.endsWith('tag @s add did_run')) throw Error('native command exception');
    return nativeRun(line);
};
assert.equal(execute.run('zero_then_error'), 3);
assert(!execute.executed.includes('say NEVER_AFTER_ERROR'));
assert(execute.out.some(s => /ERROR id=\S+ atStep=2 completed=0 laterSteps=BLOCKED/.test(s)));
assert.equal(execute.run('ordinary_zero'), 9);
assert(!execute.executed.includes('say NEVER_AFTER_ORDINARY_ZERO'));

if (queries) {
 const waypoints=fixture();
 vm.runInContext(`
    FunctionFile.define("waypoints_enable", function () {
        Command.gamerule(Command.gameruleEnumAction(MCFunctionGameruleLibrary.playerwaypoints(), "everyone"));
    });
    FunctionFile.define("waypoints_disable", function () {
        Command.gamerule(Command.gameruleEnumAction(MCFunctionGameruleLibrary.playerwaypoints(), "off"));
    });
    FunctionFile.define("waypoints_scoped", function () {
        Command.raw("execute as @s run gamerule playerwaypoints off");
    });
 `,waypoints.ctx);
 const rules=waypoints.ctx.world.gameRules;
 waypoints.p.commandPermissionLevel=1;
 assert.equal(waypoints.run('waypoints_enable'),3,'stable API is unavailable');
 assert(waypoints.out.some(s=>s.includes('게임 채팅에서 /gamerule playerwaypoints everyone')));
 assert(!waypoints.out.some(s=>s.includes('PLAYERWAYPOINTS_API_UNAVAILABLE')));
 assert(!Object.hasOwn(rules,'playerWaypoints'),'unsupported API must not create a shadow property');
 waypoints.ctx.Preview.diagnostics(true);
 rules.playerWaypoints='Off';
 waypoints.p.commandPermissionLevel=0;
 assert.equal(waypoints.run('waypoints_enable'),3,'a player without command permission cannot set the gamerule');
 assert(waypoints.out.some(s=>s.includes('PLAYERWAYPOINTS_PERMISSION_REQUIRED')));
 assert.equal(rules.playerWaypoints,'Off');
 waypoints.p.commandPermissionLevel=1;
 assert.equal(waypoints.run('waypoints_enable'),2);
 assert.equal(rules.playerWaypoints,'Everyone');
 assert(waypoints.out.some(s=>s.includes('stateChecks=1')));
 assert.equal(waypoints.run('waypoints_disable'),2);
 assert.equal(rules.playerWaypoints,'Off');
 assert.deepEqual(waypoints.executed,[],'the standalone change never retries the rejected native command');
 assert.equal(waypoints.run('waypoints_enable'),2);
 waypoints.p.runCommand=line=>{
    assert.equal(line,'execute as @s run gamerule playerwaypoints off');
    return {successCount:0};
 };
 assert.equal(waypoints.run('waypoints_scoped'),9);
 assert.equal(rules.playerWaypoints,'Everyone','a scoped command retains the native execution path');
 Object.defineProperty(rules,'playerWaypoints',{get:()=> 'Everyone',set(){}});
 assert.equal(waypoints.run('waypoints_disable'),3);
 assert(waypoints.out.some(s=>s.includes('PLAYERWAYPOINTS_STATE_MISMATCH')));

 const readback=fixture();
 vm.runInContext(`
    FunctionFile.define("live_readback", function () {
        Command.say("BEFORE_QUERIES");
        Command.listPlayers();
        Command.testFor(Command.testForEntityCheck(MCFunctionFields.targetSelector(
            MCFunctionFields.self(MCFunctionFields.noSelectorCondition()))));
        Command.testFor(Command.testForEntityCheck(MCFunctionFields.namedPlayerTarget("Missing")));
        Command.weatherQuery();
        Command.inputPermissionQuery(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()),
            Command.InputPermissionChoice.Camera, Command.InputStateChoice.Enabled);
        Command.gamerule(Command.gameruleListAction());
        Command.tag(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), Command.tagList());
        Command.scoreboard(Command.scoreboardObjectiveList());
        Command.scoreboard(Command.scoreboardPlayersList());
        Command.scoreboard(Command.scoreboardPlayersList(Command.scoreboardFakePlayer("fake holder")));
        Command.say("AFTER_QUERIES");
    });
 `,readback.ctx);
 readback.p.addTag('outside_extension');
 readback.objectives.get('cbx_ff1').setScore('fake holder',0);
 assert.equal(readback.run('live_readback'),2,readback.out.join('\n'));
 const lines=readback.out.join('\n');
 for(const part of ['LIST 접속자 · Owner','TESTFOR · 일치','TESTFOR · 불일치',
  'WEATHER QUERY · Rain','camera · Owner=enabled (일치)','keepInventory=true',
  'TAG LIST · Owner = [outside_extension]','cbx_ff1 (cbx_ff1)','fake holder / cbx_ff1=0'])
  assert(lines.includes(part),part);
 assert(lines.indexOf('BEFORE_QUERIES')<lines.indexOf('LIST 접속자'));
 assert(lines.indexOf('TAG LIST')<lines.indexOf('AFTER_QUERIES'));
 assert.deepEqual([...readback.p.tags],['outside_extension']);
 assert.deepEqual(JSON.parse(JSON.stringify(readback.ctx.parsePreviewQuery('scoreboard players test "fake holder" cbx_ff1 -1 0'))),
  {type:'score-test',target:'"fake holder"',name:'cbx_ff1',minimum:'-1',maximum:'0'});

 const properties=new Map();
 const weather=fixture({missingWeatherApi:true,properties});
 vm.runInContext(`
    FunctionFile.define("weather_query", function () { Command.weatherQuery(); });
    FunctionFile.define("weather_set_query", function () {
        Command.raw("weather rain");
        Command.weatherQuery();
    });
 `,weather.ctx);
 assert.equal(weather.run('weather_query'),10);
 assert(weather.out.some(s=>s.includes('/weather query')));
 assert.equal(weather.run('weather_set_query'),10);
 weather.weatherChanged('overworld','Rain');
 assert.equal(weather.run('weather_query'),2);
 assert(weather.out.some(s=>s.includes('WEATHER QUERY (관측값) · Rain')));
 weather.weatherChanged('overworld','Thunder');
 assert.equal(weather.run('weather_query'),2);
 assert(weather.out.some(s=>s.includes('WEATHER QUERY (관측값) · Thunder')));
 const reopened=fixture({missingWeatherApi:true,properties});
 reopened.ctx.RuntimeBridge.initializePreview();
 reopened.ctx.Command.weatherQuery();
 assert.equal(reopened.ctx.MCFunctionOrderedPreview.lastAckStatus(),10);
 assert(reopened.out.some(s=>s.includes('마지막 저장 관측값 Thunder')));

 const scoped=fixture();
 vm.runInContext(`
    FunctionFile.define("scoped_query", function () {
        Command.execute(Command.executeAs(MCFunctionFields.targetSelector(MCFunctionFields.self(
            MCFunctionFields.noSelectorCondition())), Command.executePositioned(
            MCFunctionPositionFields.absolute(8, 80, 8), Command.executeEnd())),
            MCFunctionExecuteRun.tagList(MCFunctionFields.self(MCFunctionFields.noSelectorCondition())));
        Command.packStack(MCFunctionAST.PackStackType.Client, MCFunctionAST.PackStackDetails.VerboseWithoutVanilla);
        Command.say("AFTER_PACKSTACK");
    });
 `,scoped.ctx);
 scoped.p.addTag('in_scope');
 assert.equal(scoped.run('scoped_query'),10,scoped.out.join('\n'));
 assert(scoped.executed.some(s=>s.startsWith('execute as @s positioned 8 80 8 run execute as @s run tag @s add ')));
 assert(scoped.out.some(s=>s.includes('TAG LIST · Owner = [in_scope]')));
 assert(scoped.out.some(s=>s.includes('/packstack client verbose exclude-vanilla')));
 assert(scoped.out.some(s=>s.includes('팩 2개')));
 assert(scoped.out.some(s=>s.includes('say AFTER_PACKSTACK')));
 assert(scoped.out.some(s=>s.includes('일부 값을 읽지 못했어요')));

 const areas=fixture();
 vm.runInContext(`
    FunctionFile.define("area_queries", function () {
        Command.tickingAreaList(true);
        Command.locateStructure("village", Command.locateNewChunks(MCFunctionFields.BooleanLiteral.True));
        Command.say("AFTER_AREA_QUERIES");
    });
 `,areas.ctx);
 assert.equal(areas.run('area_queries'),10,areas.out.join('\n'));
 assert(areas.out.some(s=>s.includes('/tickingarea list all-dimensions')));
 assert(areas.out.some(s=>s.includes('/locate structure village true')));
 assert.deepEqual(areas.executed,['say AFTER_AREA_QUERIES']);
 assert.equal(areas.ctx.parsePreviewQuery('tickingarea preload qa true'),undefined);
 assert(areas.ctx.parsePreviewQuery('tickingarea preload ~ ~ ~'));

 const biome=fixture();
 biome.p.location={x:10,y:64,z:20};
 biome.p.dimension.findClosestBiome=(origin,id)=>{
    assert.equal(origin,biome.p.location);
    assert.equal(id,'minecraft:plains');
    return {x:-1.2,y:64,z:42};
 };
 biome.ctx.Command.locateBiome('plains');
 assert(biome.out.some(s=>s.includes('LOCATE BIOME · -2 64 42')));
 const beforeFalseScope=biome.out.length;
 const query=biome.ctx.parsePreviewQuery('locate biome plains');
 biome.ctx.displayPreviewQuery(biome.p,query,'execute if entity @e[tag=missing] run ');
 assert.equal(biome.out.length,beforeFalseScope);
 biome.ctx.displayPreviewQuery(biome.p,query,'execute as @s positioned 8 80 8 run ');
 assert(biome.out.at(-1).includes('조회 불가'));
}

const prepared=fixture();
vm.runInContext(`
    FunctionFile.define("caller", function () { Command.mcFunction("target") })
    FunctionFile.define("target", function () { Command.say("ORIGINAL") })
`,prepared.ctx);
prepared.flushBackground();
assert.equal(prepared.out.filter(s=>s.includes("P4O2H_READY") || s.includes("함수 실행 준비가 끝났어요.")).length,0);
assert.equal(prepared.executed.length,0,"preparation never executes the authored commands");
const compile=prepared.ctx.MCFunctionCompiler.compileCommand;
prepared.ctx.MCFunctionCompiler.compileCommand=()=>{throw Error("must reuse prepared packet")};
assert.equal(prepared.run("caller"),2);
prepared.flushBackground();
assert.deepEqual(prepared.executed,["say ORIGINAL"]);
assert(!prepared.out.some(s=>/P4O2H (?:CHUNK_BEGIN|CHUNK_ACCEPT|DONE)|ACK_DONE|PLAYER_SCORE_PASS/.test(s)));
assert(!prepared.out.some(s=>s.includes("응답을 기다리는 중") || s.includes("명령 실행이 끝났어요")));
assert(!prepared.native.some(s=>s.startsWith("scriptevent cbxp4o2h:diagnostics ")));
prepared.ctx.MCFunctionCompiler.compileCommand=compile;
vm.runInContext('FunctionFile.define("target", function () { Command.say("REDEFINED") })',prepared.ctx);
assert.equal(prepared.run("caller"),2,"a request before the second preparation still sees the latest definition");
prepared.flushBackground();
assert.equal(prepared.run("caller"),2);
assert.deepEqual(prepared.executed,["say ORIGINAL","say REDEFINED","say REDEFINED"]);
assert.equal(prepared.out.filter(s=>s.includes("P4O2H_READY")).length,0);

const diagnostic = fixture();
diagnostic.ctx.Preview.diagnostics(true);
diagnostic.flushBackground();
assert.equal(diagnostic.out.filter(s=>s.includes("P4O2H_READY")).length,1);
assert.equal(diagnostic.run("ffready"),2);
assert.equal(diagnostic.native.filter(s=>s.startsWith("scriptevent cbxp4o2h:diagnostics ")).length,1);
for (const marker of ["CHUNK_BEGIN", "CHUNK_ACCEPT", "P4O2H DONE", "ACK_DONE"])
 assert(diagnostic.out.some(s=>s.includes(marker)), marker);
diagnostic.ctx.Preview.diagnostics(false);
const oldOutput = diagnostic.out.length;
assert.equal(diagnostic.run("ffready"),2);
assert(!diagnostic.out.slice(oldOutput).some(s=>/CHUNK_BEGIN|CHUNK_ACCEPT|P4O2H DONE|ACK_DONE/.test(s)));

let firedPreparationTimer = false;
const slowlyPrepared = fixture({onPause(duration,runTimers){
 if(duration!==100 || firedPreparationTimer)return;
 firedPreparationTimer=true;
 runTimers();
}});
slowlyPrepared.flushBackground();
const preparationMessages = slowlyPrepared.out.filter(s=>s.includes("함수 실행을 준비하는 중이에요.") ||
 s.includes("함수 실행 준비가 끝났어요."));
assert.equal(preparationMessages.length,2);
assert(preparationMessages[0].includes("준비하는 중"));
assert(preparationMessages[1].includes("준비가 끝났어요"));

let ranTimer=false;
const delayed=fixture({onClock(_ctx,_native,runTimers){
 if(ranTimer)return;
 ranTimer=true;
 runTimers();
}});
delayed.flushBackground();
assert.equal(delayed.run("ffready"),2);
delayed.flushBackground();
assert.equal(delayed.out.filter(s=>s.includes("Minecraft 응답을 기다리는 중이에요.")).length,1);
assert(delayed.out.findIndex(s=>s.includes("응답을 기다리는 중")) <
 delayed.out.findIndex(s=>s.includes("명령 실행이 끝났어요.")));
assert.equal(delayed.run("fffalse"),9);
assert(!delayed.out.some(s=>s.includes("ACK_ZERO_RESULT")&&s.includes("실행 완료")));

const pending=fixture({holdReceipt:true});
pending.flushBackground();
assert.equal(pending.run("ffready"),4);
pending.flushBackground();
assert(pending.out.some(s=>s.includes("아직 완료 응답을 받지 못했어요")&&s.includes("다시 보내기 전에")));
assert(!pending.out.some(s=>s.includes("실행 완료")||s.includes("P4O2H_WAITING")));
assert.equal(pending.native.filter(s=>s.startsWith("scriptevent cbxp4o2h:commit ")).length,1);
fs.rmSync(temp,{recursive:true,force:true});
const malformed=fixture();
const bad=malformed.ctx;
bad.FunctionFile.define('badshape',()=>{
    bad.Command.say('BEFORE_INVALID');
    bad.ExecuteC.execute(()=>bad.Command.say('OUTSIDE_RUN'));
    bad.Command.say('AFTER_INVALID');
});
malformed.run('badshape');
assert(bad.FunctionFile.runPreview('badshape'));
assert.equal(bad.MCFunctionOrderedPreview.lastAckStatus(),7);
assert.equal(malformed.executed.length,0);
assert(!malformed.native.some(line=>line.startsWith('scriptevent cbxp4o2h:begin ')));
bad.FunctionFile.define('res_nested',()=>{
    bad.DialogueFile.button(bad.ResourceText.plain('orphan'),()=>{});
    bad.Command.say('AFTER_ORPHAN');
});
malformed.run('res_nested');
assert(!malformed.native.some(line=>line.startsWith('scriptevent cbxp4o2h:begin ')));
assert.equal(malformed.executed.length,0);

function defineResourceExample(ctx) {
    ctx.LanguageFile.define('en_US',()=>ctx.LanguageFile.entry('npc.name','Guide'));
    ctx.LanguageFile.define('ko_KR',()=>ctx.LanguageFile.entry('npc.message','어서 오세요 😀'));
    ctx.DialogueFile.define('demo','1.17',()=>ctx.DialogueFile.scene('intro',
        ctx.ResourceText.translate('npc.name'),ctx.ResourceText.translate('npc.message'),()=>{
            ctx.DialogueFile.button(ctx.ResourceText.translate('npc.missing'),
                ()=>ctx.DialogueFile.buttonCommand('say NEVER_DURING_PREVIEW'));
        }));
}
const invalidResource=fixture();
const res=invalidResource.ctx;
defineResourceExample(res);
res.DialogueFile.define('wrong','1.17',()=>res.DialogueFile.scene('wrong',
    res.ResourceText.plain('title'),res.ResourceText.plain('body'),()=>{
        res.Command.say('DO_NOT_EXECUTE_IN_SCENE');
    }));
assert.equal(res.ResourceFiles.outputs().length,0);
assert.match(res.ResourceFiles.diagnostics(),/DIALOGUE wrong\/wrong: RESOURCE_BLOCK_CONTEXT/);
res.ResourceFiles.previewDialogue('intro','ko_KR');
assert.equal(invalidResource.executed.length,0);
assert(!invalidResource.native.some(line=>line.startsWith('scriptevent cbxresource:')));
const invalidLang=fixture();
invalidLang.ctx.LanguageFile.define('en_US',()=>{
    invalidLang.ctx.Command.say('DO_NOT_EXECUTE_IN_LANG');
});
assert.equal(invalidLang.executed.length,0);
assert.match(invalidLang.ctx.ResourceFiles.diagnostics(),/LANG en_US: RESOURCE_BLOCK_CONTEXT/);

const npc=fixture();
const npcFiles=npc.ctx.ResourceFiles;
npc.chats.npcscene(0);
assert(npc.out.some(line=>line.includes('npcscene 1')));
npc.chats.npcscene(1);
npc.chats.npcscene(2);
npcFiles.openNpcDialogue('Story:Intro','ja_JP');
npcFiles.openNpcDialogue('bad tag','en_US');
npcFiles.openNpcDialogue('cbx_config_welcome','en_US\nsay bad');
npcFiles.openNpcDialogue('cbx_config_welcome',npcFiles.dialogueLocale(99));
npc.ctx.LanguageFile.define('en_US',()=>npcFiles.openNpcDialogue('cbx_config_welcome','en_US'));
assert.deepEqual(npc.native.filter(line=>line.startsWith('scriptevent cbxnpcconfig:')),[
    'scriptevent cbxnpcconfig:open cbx_config_welcome ko_KR',
    'scriptevent cbxnpcconfig:open cbx_config_welcome en_US',
    'scriptevent cbxnpcconfig:open Story:Intro ja_JP',
]);
assert.equal(npc.out.filter(line=>line.includes('NPC_DIALOGUE_INPUT')).length,3);
assert.match(npcFiles.diagnostics(),/LANG en_US: RESOURCE_BLOCK_CONTEXT/);
console.log('PASS NPC language chooser: selector mapping, custom code, invalid input and definition guards.');

if (resourceReceiver) {
    const options={};
    const preview=fixture(options);
    defineResourceExample(preview.ctx);
    const previewFiles=preview.ctx.ResourceFiles;
    previewFiles.previewDialogue('intro',previewFiles.dialogueLocale(previewFiles.DialogueLanguage.Korean));
    assert(preview.out.some(line=>line.includes('RECEIVED')));
    assert(preview.out.some(line=>line.includes('DISPLAYED')));
    assert(preview.out.some(line=>line.includes('Guide') && line.includes('어서 오세요 😀') &&
        line.includes('[번역 없음: npc.missing]')));
    assert.equal(preview.executed.length,0,'dialogue button commands are display-only');
    options.dropResourcePart=true;
    previewFiles.previewDialogue('intro',previewFiles.dialogueLocale(previewFiles.DialogueLanguage.English));
    assert(preview.out.some(line=>line.includes('REJECTED')&&line.includes('INCOMPLETE')));
    assert.equal(preview.out.filter(line=>line.includes('DISPLAYED')).length,1);
    options.dropResourcePart=false;
    preview.ctx.ResourceFiles.previewDialogue('intro','en_US');
    assert.equal(preview.out.filter(line=>line.includes('DISPLAYED')).length,2);
    assert(preview.out.some(line=>line.includes('intro (en_US)') && line.includes('Guide') &&
        line.includes('[번역 없음: npc.message]')));
    console.log('PASS resource bridge: assembly, locale fallback, Unicode, missing translation and incomplete transfer.');
}
console.log('PASS structural placement: malformed Execute and resource definitions send no authored commands.');

console.log('PASS TypeScript 5.9 ES5 compile + full public FunctionFile/Command path + real local BP receiver/mock Minecraft: definition capture, local call flattening, five-command flow, # fake scores=17, three-level execute, ACK2/9, six ON points/request, query-free status, frozen inputs/re-entry, incomplete-send failure, 66-command >1400 plan, one long command, full-line comment/embedded # preservation, malformed line rejection. max native chars='+Math.max(...f.native.map(s=>s.length))+'; large frames='+largeBegin[3]+' encoded='+largeBegin[4]+'. PXT and in-game integration pending.');
