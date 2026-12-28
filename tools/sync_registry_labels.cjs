#!/usr/bin/env node
'use strict';
/**
 * Synchronize generated fixed-ID reporter labels and semantic Registry subcategories in PXT's existing
 * language files. IDs, reporter names, block IDs, groups, and JS code stay
 * in the original generated TypeScript. No dependency on TypeScript or PXT.
 *
 * Scope core is the PowerShell Registry; b4 is camera/fog. Animation and
 * typed block-state reporters already show their original command values.
 */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const SPECS = [
    ['item', 'Item', 'item', '아이템', 'アイテム'],
    ['block', 'Block', 'block', '블록', 'ブロック'],
    ['entity', 'Entity', 'entity', '엔티티', 'エンティティ'],
    ['effect', 'Effect', 'effect', '효과', '効果'],
    ['sound', 'Sound', 'sound', '소리', 'サウンド'],
    ['music', 'Music', 'track', '음악 트랙', '音楽トラック'],
    ['particle', 'Particle', 'particle', '파티클', 'パーティクル'],
    ['family', 'Family', 'family', '엔티티 계열', 'ファミリー'],
    ['enchantment', 'Enchantment', 'enchantment', '마법 부여', 'エンチャント'],
    ['gamerule', 'Gamerule', 'gamerule', '게임 규칙', 'ゲームルール'],
    ['entity_event', 'EntityEvent', 'event', '이벤트', 'イベント', 'core', true],
    ['spawn_event', 'SpawnEvent', 'spawn event', '스폰 이벤트', 'スポーンイベント', 'core', true],
    ['camera_preset', 'CameraPreset', 'camera', '카메라 프리셋', 'カメラプリセット', 'b4'],
    ['fog', 'Fog', 'fog', '안개', 'フォグ', 'b4']
].map(([file, name, en, ko, ja, scope = 'core', owner = false]) => ({
    file: 'src/libraries/' + file + '_library.generated.ts',
    handFile: 'src/libraries/' + file + '_library.ts',
    ns: 'MCFunction' + name + 'Library', en, ko, ja, scope, owner
}));

const quoted = /"(?:[^"\\]|\\.)*"/g;
const identifier = /^[A-Za-z0-9_.:\/-]+$/;
const keyFor = (spec, name) => spec.ns + '.' + name + '|block';
function parseGenerated(text, spec) {
    // Generated files use a closed, line-oriented reporter format. Fail
    // closed on structural changes rather than generating partial labels.
    const namespaces = [...text.matchAll(/^namespace (\w+)\s*\{/gm)];
    assert.deepEqual(namespaces.map(m => m[1]), [spec.ns], spec.file);
    const starts = [...text.matchAll(/^    \/\/% blockId=([\w$-]+)\s*$/gm)];
    const functionCount = [...text.matchAll(/^    export function [\w$]+\(/gm)].length;
    assert(starts.length > 0 && starts.length === functionCount, spec.file + ': reporter count');
    const functions = new Set(), blockIds = new Set(), rows = [];
    for (const [index, start] of starts.entries()) {
        const fragment = text.slice(start.index, starts[index+1]?.index ?? text.length);
        const blocks = [...fragment.matchAll(/^    \/\/% block=("(?:[^"\\]|\\.)*")\s*$/gm)];
        const decls = [...fragment.matchAll(/^    export function ([\w$]+)\(([^\r\n)]*)\):[^\r\n{]+\{/gm)];
        assert.equal(blocks.length, 1, start[1]);
        assert.equal(decls.length, 1, start[1]);
        assert(!blockIds.has(start[1]), start[1]);
        blockIds.add(start[1]);
        const name = decls[0][1], params = decls[0][2], label = JSON.parse(blocks[0][1]);
        const key = keyFor(spec, name);
        assert(!functions.has(key), key);
        functions.add(key);
        if (params.trim()) {
            // Only the explicit owner-scoped custom event input is generated
            // in these libraries; all other direct inputs are hand-authored.
            assert(spec.owner && name === 'custom' && params === 'eventId: string' &&
                label === spec.en + ' custom $eventId', key + ': unexpected direct reporter');
            rows.push({key, direct: true, ko: spec.ko + ' ID 직접 입력 $eventId',
                ja: spec.ja + ' ID を入力 $eventId'});
            continue;
        }
        const body = fragment.slice(decls[0].index + decls[0][0].length);
        const returns = [...body.matchAll(/\breturn\s+([^;\r\n]+);/g)];
        assert.equal(returns.length, 1, key + ': expected one return expression');
        const literals = returns[0][1].match(quoted) || [];
        assert.equal(literals.length, 1, key + ': expected one literal command ID');
        const id = JSON.parse(literals[0]);
        assert(identifier.test(id), key + ': unexpected command ID');
        let owner = '';
        if (spec.owner) {
            const suffix = ' ' + spec.en + ' ' + id;
            assert(label.endsWith(suffix), key + ': expected owner + ' + spec.en + ' + canonical ID');
            owner = label.slice(0, -suffix.length);
            assert(identifier.test(owner), key + ': invalid owner label');
        } else {
            assert.equal(label, spec.en + ' ' + id, key + ': label must contain the exact returned ID');
        }
        const first = owner ? owner + ' ' : '';
        rows.push({key, id, direct: false, ko: first + spec.ko + ' ' + id, ja: first + spec.ja + ' ' + id});
    }
    return rows;
}

/**
 * Plan both locale edits before writing either. generatedRoot can refer to
 * the B4 updater's candidate output; hand reporters and existing locale
 * resources always come from the real extension root.
 */
function planRegistryLabels({root, scope = 'all', generatedRoot = root}) {
    assert(['all', 'core', 'b4'].includes(scope), 'Invalid registry label scope');
    const manifest = JSON.parse(fs.readFileSync(path.join(root, 'pxt.json'), 'utf8'));
    const selected = SPECS.filter(s => scope === 'all' || s.scope === scope);
    const managed = new Map(), preserved = new Set(), namespaces = new Set();
    let fixed = 0, direct = 0;
    for (const spec of selected) {
        assert(manifest.files.includes(spec.file), 'Unregistered Registry library: ' + spec.file);
        namespaces.add(spec.ns);
        const rows = parseGenerated(fs.readFileSync(path.join(generatedRoot, spec.file), 'utf8'), spec);
        for (const row of rows) {
            assert(!managed.has(row.key), row.key);
            managed.set(row.key, row);
            if (row.direct) direct++; else fixed++;
        }
        if (manifest.files.includes(spec.handFile)) {
            const source = fs.readFileSync(path.join(root, spec.handFile), 'utf8');
            // Preserve manually authored function translations, including
            // direct inputs and any future hand-authored reporter.
            for (const m of source.matchAll(/^    export function ([\w$]+)\(/gm)) {
                const key = keyFor(spec, m[1]);
                assert(!managed.has(key), 'Generated/hand reporter collision: ' + key);
                preserved.add(key);
            }
        }
    }
    // Default-specific shadow adapters share Registry namespaces but are
    // hand-authored in one registered file. Preserve their localized labels
    // without treating stale generated reporters as hand-authored.
    const defaultShadows = 'src/fields/id_shadow_defaults.ts';
    if (manifest.files.includes(defaultShadows)) {
        const source=fs.readFileSync(path.join(root,defaultShadows),'utf8');
        let namespace;
        for(const line of source.split(/\r?\n/)){
            const ns=/^namespace (\w+)\s*\{$/.exec(line);
            if(ns)namespace=ns[1];
            const fn=/^    export function ([\w$]+)\(/.exec(line);
            if(fn&&namespaces.has(namespace)){
                const key=namespace+'.'+fn[1]+'|block';
                assert(!managed.has(key)&&!preserved.has(key),'Generated/hand shadow collision: '+key);
                preserved.add(key);
            }
        }
    }
    // Core owns the semantic ID subcategory labels; B4 candidates remain isolated.
    const taxonomy = scope === 'b4' ? null : JSON.parse(fs.readFileSync(path.join(root,
        'registry/derived/bedrock/id_flyout_taxonomy.json'), 'utf8'));
    if (taxonomy) {
        assert.equal(taxonomy.schemaVersion, 1);
        assert(taxonomy.categories.some(c => c.name === taxonomy.fallback));
        assert.equal(new Set(taxonomy.categories.map(c => c.name)).size, taxonomy.categories.length);
    }
    const navigation = require('./registry_navigation.cjs');
    const navigationCategories = navigation.navigationLabels(navigation.loadNavigation(root),scope);
    const plans = [];
    for (const lang of ['ko', 'ja']) {
        const rel = '_locales/' + lang + '/' + manifest.name + '-strings.json';
        assert(manifest.files.includes(rel), 'Unregistered PXT locale: ' + rel);
        const file = path.join(root, rel);
        const before = fs.readFileSync(file, 'utf8'), table = JSON.parse(before);
        assert(table && typeof table === 'object' && !Array.isArray(table), rel);
        // Delete stale generated function labels only in owned namespaces.
        // Never remove groups, categories, enums, defaults, or hand inputs.
        for (const key of Object.keys(table)) {
            const m = /^([\w$]+)\.([\w$]+)\|block$/.exec(key);
            if (m && namespaces.has(m[1]) && !managed.has(key) && !preserved.has(key)) delete table[key];
        }
        for (const key of [...managed.keys()].sort()) table[key] = managed.get(key)[lang];
        if (taxonomy) for (const category of taxonomy.categories) {
            assert(typeof category[lang] === 'string' && category[lang].trim(), category.name);
            table['{id:subcategory}' + category.name] = category[lang];
        }
        for (const category of navigationCategories) {
            const key=category.key;
            assert(table[key]===undefined || table[key]===category[lang], 'Conflicting Registry subcategory translation: '+lang+' '+key);
            table[key]=category[lang];
        }
        const after = JSON.stringify(table, null, 4) + '\n';
        plans.push({rel, file, before, after});
    }
    return {plans, fixed, direct, scope};
}

function applyRegistryLabels(plan, check = false) {
    const changes = plan.plans.filter(p => p.before !== p.after);
    if (!check) {
        // Detect a concurrent edit before writing either file.
        for (const p of plan.plans) assert.equal(fs.readFileSync(p.file, 'utf8'), p.before,
            'Locale changed during Registry generation: ' + p.rel);
        for (const p of changes) fs.writeFileSync(p.file, p.after, 'utf8');
    }
    console.log('Registry labels (' + plan.scope + '): ' + plan.fixed + ' fixed IDs, ' + plan.direct +
        ' generated direct inputs; ' + changes.length + ' locale file(s) ' + (check ? 'out of date' : 'updated'));
    for (const p of changes) console.log('  ' + p.rel);
    return changes.length;
}

module.exports = {planRegistryLabels, applyRegistryLabels};
if (require.main === module) {
    const args = process.argv.slice(2);
    if (!['--check','--write'].includes(args[0]) ||
        !([1,3].includes(args.length) && (args.length === 1 || args[1] === '--scope'))) {
        console.error('Usage: node tools/sync_registry_labels.cjs --check|--write [--scope all|core|b4]');
        process.exit(2);
    }
    const check = args[0] === '--check';
    const plan = planRegistryLabels({root: path.resolve(__dirname, '..'), scope: args[2] || 'all'});
    if (applyRegistryLabels(plan, check) && check) process.exitCode = 1;
}
