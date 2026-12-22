const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

const root = path.resolve(__dirname, "../..");
const { files } = require(path.join(root, "pxt.json"));
const sources = files.filter(file => file.endsWith(".ts") && file !== "main.ts");
const program = ts.createProgram([...sources.map(file => path.join(root, file)),
    path.join(__dirname, "chunk_preview_api.d.ts")], {
    target: ts.ScriptTarget.ES5, module: ts.ModuleKind.None, outFile: "query-test.js",
});
assert.deepEqual(ts.getPreEmitDiagnostics(program).map(issue =>
    ts.flattenDiagnosticMessageText(issue.messageText, "\n")), []);
let extension;
program.emit(undefined, (_file, output) => { extension = output; });

const directory = process.argv[2];
assert(directory, "Pass the extracted scripts directory of the new bridge");
const receiver = ["localization.js", "preview_queries.js", "readback_queries.js", "query.js"]
    .map(file => fs.readFileSync(path.join(directory, file), "utf8")
        .replace(/^import .*;\r?\n/gm, "").replace(/^export /gm, "")).join("\n");

const tags = new Set();
const jobs = [];
const saved = new Map();
const commands = [];
let receive, weatherChanged;
let count = 0;
const dimension = {};
const actor = {
    id: "qa", name: "QA", typeId: "minecraft:player", dimension, location: { x: 5, y: 65, z: -1 },
    addTag: tag => tags.add(tag), removeTag: tag => tags.delete(tag), hasTag: tag => tags.has(tag),
    getTags: () => [...tags], sendMessage() {},
    runCommand(command) { commands.push(command); return { successCount: count }; },
};
const subscription = capture => ({ subscribe: capture ?? (() => {}) });
const context = vm.createContext({
    GameRule: {}, TimeQuery: { GameTime: 1 }, gameplay: { timeQuery: () => 100 }, loops: {},
    system: { run: job => jobs.push(job), runTimeout() {}, afterEvents: {
        scriptEventReceive: subscription(handler => { receive = handler; }),
    } },
    world: {
        getDimension: () => dimension, getAllPlayers: () => [actor],
        getDynamicProperty: key => saved.get(key), setDynamicProperty: (key, value) => saved.set(key, value),
        afterEvents: { playerSpawn: subscription(), playerLeave: subscription(),
            weatherChange: subscription(handler => { weatherChanged = handler; }) },
    },
    player: { onChat() {}, say() {}, execute(line) {
        if (line === "testfor @s") return true;
        const check = /^testfor @s\[tag=(.+)\]$/.exec(line);
        if (check) return tags.has(check[1]);
        const [, id, message] = /^scriptevent (\S+) (.*)$/.exec(line);
        receive({ id, message, sourceEntity: actor });
        return true;
    } },
});
vm.runInContext(receiver, context);
while (jobs.length) jobs.shift()();
vm.runInContext(extension, context);
const { Preview, MCFunctionAST } = context;
const read = ticket => {
    assert.equal(Preview.queryStatus(Preview.readQuery(ticket)), "PENDING");
    while (jobs.length) jobs.shift()();
    const result = Preview.readQuery(ticket);
    assert.equal(tags.size, 0, "Reading must clear the receiver's reply tags");
    return result;
};

const pending = Preview.requestPackCount(MCFunctionAST.PackStackType.Server, MCFunctionAST.PackStackDetails.Default);
assert.equal(Preview.packCount(Preview.readQuery(pending)), -1);
assert.equal(Preview.packCount(read(pending)), 0);
count = 9;
const pack = read(Preview.requestPackCount(MCFunctionAST.PackStackType.Client,
    MCFunctionAST.PackStackDetails.VerboseWithoutVanilla));
assert.equal(Preview.packCount(pack), 9);
assert.equal(commands.at(-1), "packstack client verbose exclude-vanilla");
assert.equal(pack.probeCalls, 26);

assert.equal(Preview.queryStatus(read(Preview.requestWeather())), "UNAVAILABLE");
weatherChanged({ dimension: "minecraft:nether", newWeather: "Thunder" });
assert.equal(Preview.queryStatus(read(Preview.requestWeather())), "UNAVAILABLE");
weatherChanged({ dimension: "minecraft:overworld", newWeather: "Rain" });
const observed = read(Preview.requestWeather());
assert.equal(Preview.queryStatus(observed), "OBSERVED");
assert.equal(Preview.weatherText(observed), "비");
const start = context.previewWeatherRevision();
weatherChanged({ dimension: "minecraft:overworld", newWeather: "Thunder" });
context.recordPreviewWeather("weather thunder", start);
assert.equal(Preview.queryStatus(read(Preview.requestWeather())), "OBSERVED");
context.recordPreviewWeather("weather clear", context.previewWeatherRevision());
const stale = read(Preview.requestWeather());
assert.equal(Preview.queryStatus(stale), "SAVED");
assert.equal(Preview.weatherText(stale), "뇌우");
dimension.getWeather = () => "Clear";
const current = read(Preview.requestWeather());
assert.equal(Preview.queryStatus(current), "CURRENT");
assert.equal(Preview.weatherText(current), "맑음");
for (const [language, expected] of [
    [context.MCFunctionNotice.Language.English, "Clear"],
    [context.MCFunctionNotice.Language.Japanese, "晴れ"],
    [context.MCFunctionNotice.Language.Korean, "맑음"],
]) {
    Preview.setNoticeLanguage(language);
    assert.equal(Preview.weatherText(read(Preview.requestWeather())), expected);
}

assert.equal(Preview.queryStatus(read(Preview.requestClosestBiome("plains"))), "UNSUPPORTED");
dimension.findClosestBiome = (origin, biome) => {
    assert.equal(origin, actor.location);
    assert.equal(biome, "minecraft:plains");
    return { x: -9.2, y: 64, z: 38.7 };
};
const located = read(Preview.requestClosestBiome("plains"));
assert.equal(Preview.queryStatus(located), "OK");
const pos = Preview.biomePosition(located);
assert.equal(context.MCFunctionCompiler.compilePosition(pos.position), "-10 64 38");
dimension.findClosestBiome = () => undefined;
assert.equal(Preview.queryStatus(read(Preview.requestClosestBiome("plains"))), "NOT_FOUND");
delete dimension.findClosestBiome;
dimension.calculateClosestBiomeFromSeed = () => ({ x: 10, y: 64, z: 0 });
const seed = read(Preview.requestClosestBiome("plains"));
assert.equal(Preview.queryStatus(seed), "SEED");
assert.equal(context.MCFunctionCompiler.compilePosition(Preview.biomePosition(seed).position), "10 64 0");
for (const [locale, list, result] of [
    ["ko_KR", "LIST 접속자", "조회 불가"],
    ["en_US", "LIST Online players", "Result unavailable"],
    ["ja_JP", "LIST オンラインのプレイヤー", "結果を取得できません"],
]) {
    const output = [];
    const recipient = { ...actor, clientSystemInfo: { locale }, sendMessage: text => output.push(text) };
    context.displayPreviewQuery(recipient, { type: "list" });
    context.displayPreviewQuery(recipient, { type: "tickingarea", command: "tickingarea list all-dimensions" });
    assert.equal(output[0], "[Preview] " + list + " · " + actor.name);
    assert(output[1].includes(result));
    assert(output[1].includes("/tickingarea list all-dimensions"));
}
const messages = [];
const agentCalls = [];
Object.assign(context, {
    FORWARD: 10, BACK: 11, LEFT: 12, RIGHT: 13, UP: 14, DOWN: 15,
    Axis: { X: 0, Y: 1, Z: 2 },
    AgentDetection: { Block: 0, Redstone: 1 },
    AgentInspection: { Block: 0, Data: 1 },
    agent: {
        getPosition: () => ({ getValue: axis => [14, 220, 30][axis] }),
        detect(kind, direction) { agentCalls.push([kind, direction]); return kind === 1; },
        inspect(kind, direction) {
            agentCalls.push([kind, direction]);
            return kind === 0 ? 42 : direction === 14 ? 2 : 0;
        },
        getItemCount: slot => slot === 1 ? 5 : 0,
        getItemSpace: slot => slot === 1 ? 59 : 64,
        getItemDetail: slot => slot === 1 ? 1 : 0,
    },
});
context.MCFunctionPreview.previewSay = message => messages.push(message);
context.RuntimeBridge.initializePreview = () => {};
context.player.execute = () => assert.fail("Standalone Agent queries should read the native Agent values");
const C = context.Command;
const directions = MCFunctionAST.AgentDirection;
C.agentGetPosition();
C.agentDetect(directions.Back);
C.agentDetectRedstone(directions.Down);
C.agentInspect(directions.Left);
C.agentSense(C.AgentSenseAction.InspectData, directions.Up);
C.agentInspectData(directions.Forward);
C.agentGetItemCount(1);
C.agentGetItemCount(2);
C.agentGetItemSpace(1);
C.agentGetItemDetail(2);
assert.deepEqual(messages, [
    "AGENT getposition · 14 220 30", "AGENT detect · false", "AGENT detectredstone · true",
    "AGENT inspect · 42", "AGENT inspectdata · 2", "AGENT inspectdata · 0",
    "AGENT getitemcount · 5", "AGENT getitemcount · 0",
    "AGENT getitemspace · 59", "AGENT getitemdetail · 0",
]);
assert.deepEqual(agentCalls, [[0, 11], [1, 15], [0, 12], [1, 14], [1, 10]]);
messages.length = 0;
const self = context.MCFunctionFields.targetSelector(
    context.MCFunctionFields.self(context.MCFunctionFields.noSelectorCondition()));
const dispatched = [];
context.MCFunctionRuntime.resolve = () => context.MCFunctionRuntime.Route.Bridge;
context.MCFunctionCBX12Bridge.execute = command => dispatched.push(context.MCFunctionCompiler.compileCommand(command));
C.ability(self, C.abilityQuery());
C.mobEvent(MCFunctionAST.MobEvent.PillagerPatrols);
C.gameTestPosition();
C.ability(self, C.abilitySet("mayfly", context.MCFunctionFields.BooleanLiteral.True));
assert.deepEqual(dispatched, ["ability @s", "mobevent minecraft:pillager_patrols_event", "gametest pos", "ability @s mayfly true"]);
const unknownSetting = "알 수 없음 · 이번 실행에서 성공 응답을 받은 마지막 블록 설정";
assert.deepEqual(messages, [
    ...["mayfly", "mute", "worldbuilder"].map(name => "INFO [SESSION_KNOWN] " + name + " = " + unknownSetting),
    "조회값은 게임 채팅에서 /ability @s 명령으로 확인하세요.",
    "INFO [SESSION_KNOWN] minecraft:pillager_patrols_event = " + unknownSetting,
    "조회값은 게임 채팅에서 /mobevent minecraft:pillager_patrols_event 명령으로 확인하세요.",
    "GameTest 좌표가 표시되지 않으면 시험 구조의 블록을 조준하고 게임 채팅에서 /gametest pos를 실행하세요.",
]);
for (const [language, lookup, diagnostic] of [
    [context.MCFunctionNotice.Language.English, "Check the value with /ability @s in game chat.", "no problems found."],
    [context.MCFunctionNotice.Language.Japanese, "照会結果はゲーム内チャットで /ability @s を実行して確認してください。", "問題はありません。"],
    [context.MCFunctionNotice.Language.Korean, "조회값은 게임 채팅에서 /ability @s 명령으로 확인하세요.", "문제 없음."],
]) {
    Preview.setNoticeLanguage(language);
    messages.length = 0;
    C.ability(self, C.abilityQuery());
    assert.equal(messages.at(-1), lookup);
    context.player.say = message => messages.push(message);
    context.MCFunctionDiagnostics.showFunctionDetailsOnly("qa");
    assert(messages.at(-1).includes(diagnostic));
}

console.log("PASS pack counts, weather sources, closest biome coordinates, missing capability, and native Agent queries.");
