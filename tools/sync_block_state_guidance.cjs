/** Synchronize block-state help after tools/generate_registry.ps1. Node only; no packages. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
const json = p => JSON.parse(read(p));
const write = process.argv.includes('--write');
if (process.argv.length !== 3 || (!write && process.argv[2] !== '--check')) {
    throw Error('Usage: node tools/sync_block_state_guidance.cjs --check|--write');
}
const catalog = json('registry/source/bedrock/block_states.json').states;
const ownerEntries = json('registry/derived/bedrock/block_state_usage.json').blocks;
const commandIds = new Set(json('registry/source/bedrock/blocks.json').entries.map(e => e.id));
const registry = read('src/registry/block_state_registry.generated.ts');
const usage = new Map();
for (const entry of ownerEntries) {
    let ids;
    if (entry.id) ids = [entry.id];
    else {
        // Current snapshots contain explicit IDs. Match the updater's simple
        // wildcard form if an older derived input is used; reject exotic patterns.
        assert(entry.pattern && /^[a-zA-Z0-9_:.*?/-]+$/.test(entry.pattern), 'Unsupported usage pattern');
        const re = new RegExp('^' + entry.pattern.replace(/[.]/g, '\\.').replace(/\*/g, '.*').replace(/\?/g, '.') + '$', 'i');
        ids = [...commandIds].filter(id => re.test(id));
        assert(ids.length, 'No matches: ' + entry.pattern);
    }
    for (const id of ids) {
        if (!usage.has(id)) usage.set(id, new Set());
        for (const state of entry.states) usage.get(id).add(state);
    }
}
function generatedArray(name) {
    const body = registry.match(new RegExp('let ' + name + ': string\\[\\] = \\[([\\s\\S]*?)\\n    \\];'));
    assert(body, 'Missing generated ' + name);
    return [...body[1].matchAll(/^\s*("(?:[^"\\]|\\.)*"),\s*$/gm)].map(m => JSON.parse(m[1]));
}
const ownerIds = generatedArray('usageBlocks');
const ownerLists = generatedArray('usageStateLists');
assert.equal(ownerIds.length, usage.size);
assert.equal(ownerIds.length, ownerLists.length);
assert.equal(new Set(ownerIds).size, ownerIds.length);
ownerIds.forEach((id, i) => {
    assert(usage.has(id), id);
    assert.deepEqual((ownerLists[i] ? ownerLists[i].split(',') : []).sort(), [...usage.get(id)].sort(), id);
});
const guidance = new Map();
for (const state of catalog) {
    const id = state.id;
    const nums = state.type === 'number' ? [...state.values].sort((a,b) => a-b) : [];
    const range = nums.length > 6 && nums.every((v,i) => Number.isInteger(v) && (!i || nums[i-1]+1 === v));
    const values = range ? nums[0] + '..' + nums[nums.length-1] + ' (integers)' : state.values.join(', ');
    const matching = ownerIds.filter(owner => usage.get(owner).has(id));
    const documented = matching.filter(owner => commandIds.has(owner));
    const examples = [...new Set([...documented.filter(owner => owner.startsWith('minecraft:oak_')), ...documented, ...matching])].slice(0,3);
    guidance.set(id, { values, count: matching.length, examples: examples.join(', ') });
    assert(registry.includes('if (stateId == ' + JSON.stringify(id) + ') return ' + JSON.stringify(values) + ';'), id + ': regenerate the runtime Registry first');
}
function suffix(id, lang) {
    const {values, count, examples} = guidance.get(id);
    if (lang === 'ko') return 'Bedrock Registry 허용값: ' + values.replace('(integers)', '(정수)') +
        '. 적용 예시(등록 블록 ' + count + '개): ' + (examples || '없음') + '. Education 버전별 지원 확인 필요.';
    if (lang === 'ja') return 'Bedrock Registry の許容値: ' + values.replace('(integers)', '(整数)') +
        '. 適用例（登録ブロック ' + count + ' 個）: ' + (examples || 'なし') + '. Education のバージョン別対応を確認してください。';
    return 'Bedrock Registry values: ' + values + '. Example block IDs (' + count + ' listed): ' +
        (examples || 'none') + '. Verify Education version support.';
}
const names = new Map();
const handPath = 'src/libraries/block_state_library.ts';
const hand = read(handPath);
const handExpected = hand.replace(/(\/\*\* )([^*\n]+)( \*\/)(\n    \/\/% group="[^\n]+\n    \/\/% blockId=mcfunction_block_state_library_[^\n]+\n    \/\/% block="([^"]+) = \$\w+"\n    export function (\w+)\()/g,
    (_, lead, base, close, declaration, id, name) => {
        assert(guidance.has(id), id);
        assert(!names.has(name), name);
        names.set(name, {id, manual: true});
        return lead + base.split(' Bedrock Registry values:')[0] + ' ' + suffix(id, 'en') + close + declaration;
    });
const generated = read('src/libraries/block_state_library.generated.ts');
for (const m of generated.matchAll(/\/\*\* ([^*\n]+) \*\/\n    \/\/% group="[^\n]+"\n    \/\/% weight=\d+\n    \/\/% blockId=mcfunction_block_state_registry_\w+\n    \/\/% block="([^"]+) = \$value"\n    export function (\w+)\(/g)) {
    const [, help, id, name] = m;
    assert(guidance.has(id), id);
    assert.equal(help, 'Block state ' + id + '. ' + suffix(id, 'en'), id + ': regenerate the reporter library first');
    assert(!names.has(name), name);
    names.set(name, {id, manual: false});
}
assert.equal(names.size, guidance.size, 'Expected exactly one typed reporter per state');
assert.equal(new Set([...names.values()].map(v => v.id)).size, guidance.size);
const changes = [];
function checkOrWrite(p, expected) {
    if (read(p) === expected) return;
    changes.push(p);
    if (write) fs.writeFileSync(path.join(root,p), expected, 'utf8');
}
const localized = [];
for (const lang of ['ko','ja']) {
    const manifest = json('pxt.json');
    const p = '_locales/' + lang + '/' + manifest.name + '-jsdoc-strings.json';
    assert(manifest.files.includes(p), 'PXT help resource must be registered: ' + p);
    const table = json(p);
    const marker = lang === 'ko' ? ' Bedrock Registry 허용값:' : ' Bedrock Registry の許容値:';
    for (const key of Object.keys(table)) {
        // Remove only obsolete generated state-help entries previously owned by this tool.
        const match = /^MCFunctionBlockStateLibrary\.(state[A-Z]\w*)$/.exec(key);
        if (match && !names.has(match[1]) && table[key].includes(marker)) delete table[key];
    }
    for (const [name,{id,manual}] of names) {
        const key = 'MCFunctionBlockStateLibrary.' + name;
        if (manual) assert(table[key], 'Missing manual translation: ' + key);
        const base = table[key] ? table[key].split(marker)[0] :
            (lang === 'ko' ? '블록 상태 ' : 'ブロックの状態 ') + id + '.';
        table[key] = base + ' ' + suffix(id, lang);
    }
    localized.push([p, JSON.stringify(table, null, 4) + '\n']);
}
checkOrWrite(handPath, handExpected);
for (const [p, content] of localized) checkOrWrite(p, content);
if (!write && changes.length) throw Error('Guidance out of date; run --write after regeneration: ' + changes.join(', '));
console.log('Verified block-state guidance: ' + names.size + ' reporters, 3 languages' +
    (changes.length ? '; synchronized ' + changes.join(', ') : '; no changes'));
