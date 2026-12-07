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
const receiver = ["preview_queries.js", "readback_queries.js", "query.js"]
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
    id: "qa", typeId: "minecraft:player", dimension, location: { x: 5, y: 65, z: -1 },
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
console.log("PASS pack counts, weather sources, closest biome coordinates and missing capability.");
