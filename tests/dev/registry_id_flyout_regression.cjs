'use strict';
// Registry ID flyout partition: reproduce PXT 13.2.21's non-built-in
// category filter without launching Minecraft (webapp/src/blocks.tsx).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const order = ['A-B','C','D-F','G-K','L-M','N-O','P','Q-R','S','T-V','W-Z','0-9 / Other'];
const specs = [
    {kind:'item', namespace:'MCFunctionItemLibrary', parent:4},
    {kind:'block', namespace:'MCFunctionBlockLibrary', parent:2}
];
const load = file => fs.readFileSync(path.join(root,file),'utf8');
function expectedGroup(id) {
    const ch = id.split(':').pop()[0]?.toUpperCase();
    return order.slice(0,-1).find(group => group.length===1?ch===group:ch>=group[0]&&ch<=group[2]) || order.at(-1);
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
    assert.equal((manual.match(/\/\/% blockId=/g)||[]).length,spec.parent);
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
        for(const group of order)assert.equal(symbols.filter(s=>s.attributes.subcategory===group).length,rows.filter(r=>r.subcategory===group).length);
    }
    console.log('PASS official PXT actual API metadata: parent/child partitions, IDs and JSDoc intact');
}
if(require.main===module) {
    specs.forEach(readRows);
    console.log('PASS Registry ID flyout partition (static counts, not observed UI latency)');
}
module.exports={verifyPxtApis};
