'use strict';
// Registry ID flyout partition: reproduce PXT 13.2.21's non-built-in
// category filter without launching Minecraft (webapp/src/blocks.tsx).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const taxonomy = require('../../registry/derived/bedrock/id_flyout_taxonomy.json');
const order = taxonomy.categories.map(c=>c.name);
assert.equal(new Set(order).size,order.length);
assert(order.includes(taxonomy.fallback));
const specs = [
    {kind:'item', namespace:'MCFunctionItemLibrary', parent:3, hidden:['mcfunction_item_from_block_id']},
    {kind:'block', namespace:'MCFunctionBlockLibrary', parent:2}
];
const load = file => fs.readFileSync(path.join(root,file),'utf8');
function expectedGroup(id) {
    const local=id.split(':').pop();
    const overrides=taxonomy.overrides.filter(r=>r.ids.includes(local));
    assert(overrides.length<=1,'duplicate taxonomy override: '+id);
    if(overrides.length)return overrides[0].category;
    for(const rule of taxonomy.rules){
        assert(order.includes(rule.category));
        if((rule.ids.includes(local) || rule.patterns.some(p=>new RegExp(p).test(local))) &&
            !rule.excludePatterns.some(p=>new RegExp(p).test(local)))return rule.category;
    }
    return taxonomy.fallback;
}
for(const [id,want] of Object.entries({
    'minecraft:oak_log':'Wood','minecraft:diamond_sword':'Tools Weapons and Equipment',
    'minecraft:stone_stairs':'Stone Stairs Slabs and Walls','minecraft:redstone_torch':'Redstone and Devices',
    'minecraft:bread':'Food and Potions','minecraft:pig_spawn_egg':'Spawn Eggs',
    'minecraft:command_block':'Education and Special IDs','minecraft:cyan_terracotta':'Colors and Building',
    'minecraft:chiseled_bookshelf':'Crafting Storage and Utilities','minecraft:unknown_fixture_347':'Other IDs'
}))assert.equal(expectedGroup(id),want,id);
for(const lang of ['ko','ja']){
    const locale=JSON.parse(load('_locales/'+lang+'/command_block_coding-strings.json'));
    for(const c of taxonomy.categories)assert.equal(locale['{id:subcategory}'+c.name],c[lang]);
}
function readRows(spec) {
    const generated = load('src/libraries/'+spec.kind+'_library.generated.ts');
    const manual = load('src/libraries/'+spec.kind+'_library.ts');
    assert.deepEqual(JSON.parse(manual.match(/\/\/% subcategories='([^']+)'/)[1]),order);
    const rows = [...generated.matchAll(/\/\/% subcategory="([^"]+)"\n\s*\/\/% group="Registry"\n\s*\/\/% weight=\d+\n\s*\/\/% blockId=(\w+)\n\s*\/\/% block="(?:item|block) ([^"]+)"\n\s*export function (\w+)\(\)/g)]
        .map(([,subcategory,blockId,id,name])=>({subcategory,blockId,id,name}));
    const source=JSON.parse(load('registry/source/bedrock/'+spec.kind+'s.json')).entries;
    assert.equal(rows.length,source.length);
    assert.deepEqual(new Set(rows.map(r=>r.id)),new Set(source.map(x=>x.id)));
    assert.equal(new Set(rows.map(r=>r.blockId)).size,rows.length);
    assert.equal((manual.match(/\/\/% blockId=/g)||[]).length,spec.parent+(spec.hidden||[]).length);
    assert.equal((manual.match(/\/\/% blockHidden=true/g)||[]).length,(spec.hidden||[]).length);
    assert(!/\/\/% subcategory=/.test(manual),'manual direct/native selectors must stay in parent');
    for(const r of rows)assert.equal(r.subcategory,expectedGroup(r.id),r.id);
    const groups=Object.fromEntries(order.map(g=>[g,rows.filter(r=>r.subcategory===g).length]));
    assert(Math.max(...Object.values(groups))<=200,'rebalance the Registry ID flyout budget');
    console.log(spec.kind+': parent '+spec.parent+' blocks; '+rows.length+' Registry values; largest child '+Math.max(...Object.values(groups)));
    return rows;
}
// Verify actual PXT compiler API attrs, including merged namespace comments.
// The matching PXT webapp filters a parent on !subcategory&&!advanced,
// and a named child on its subcategory; we do not claim UI timing.
function verifyPxtApis(apis) {
    const by=apis.byQName;
    for(const spec of specs) {
        const rows=readRows(spec);
        assert.deepEqual(by[spec.namespace].attributes.subcategories,order);
        const symbols=Object.values(by).filter(s=>s.namespace===spec.namespace&&s.attributes.blockId&&!s.attributes.blockHidden);
        for(const row of rows) {
            const s=by[spec.namespace+'.'+row.name];
            assert(s,row.name);
            assert.equal(s.attributes.blockId,row.blockId);
            assert.equal(s.attributes.subcategory,row.subcategory);
            assert(s.attributes.jsDoc.includes(row.id));
            assert(!s.attributes.advanced);
        }
        const parent=symbols.filter(s=>!s.attributes.subcategory&&!s.attributes.advanced);
        assert.equal(parent.length,spec.parent);
        if(spec.kind==='item'){
            assert.deepEqual(new Set(parent.map(s=>s.attributes.blockId)),new Set([
                'mcfunction_item_custom_id','mcfunction_native_item_id','mcfunction_native_block_item_id'
            ]));
            const unified=by['MCFunctionItemLibrary.custom'];
            assert.equal(unified.retType,'string');
            assert.deepEqual(new Set(unified.parameters[0].type.split(/\s*\|\s*/)),new Set(['string','MCFunctionFields.BlockValue']));
            assert.equal(global.pxt.blocks.compileInfo(unified).parameters[0].shadowBlockId,'text');
            const legacy=by['MCFunctionItemLibrary.fromBlock'];
            assert.equal(legacy.attributes.blockId,'mcfunction_item_from_block_id');
            assert.equal(legacy.attributes.blockHidden,true);
            assert.equal(legacy.parameters[0].type,'MCFunctionFields.BlockValue');
        }
        for(const group of order)assert.equal(symbols.filter(s=>s.attributes.subcategory===group).length,rows.filter(r=>r.subcategory===group).length);
    }
    // Exercise the actual PXT subcategory translation path for both languages.
    const util=global.pxt.Util;
    for(const lang of ['ko','ja']){
        util.setUserLanguage(lang);
        const locale=JSON.parse(load('_locales/'+lang+'/command_block_coding-strings.json'));
        util.copySubcategoryStrings(locale);
        for(const c of taxonomy.categories)assert.equal(util.rlf('{id:subcategory}'+c.name),c[lang]);
    }
    util.setUserLanguage('en');
    console.log('PASS official PXT actual API metadata: parent/child partitions, IDs, KO/JA subcategory labels and JSDoc intact');
}
if(require.main===module) {
    specs.forEach(readRows);
    console.log('PASS Registry ID flyout partition (static counts, not observed UI latency)');
}
module.exports={verifyPxtApis};
