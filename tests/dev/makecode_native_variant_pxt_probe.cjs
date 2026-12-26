// Official PXT 13.2.21 compiler + exact target.js snapshot, no Minecraft execution.
// Run with pxt-core@13.2.21 available to Node:
// node tests/dev/makecode_native_variant_pxt_probe.cjs /path/to/target.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'pxt.json'), 'utf8'));
const catalog = JSON.parse(fs.readFileSync(path.join(root, 'registry/source/makecode/native_ids_2.2.14.json'), 'utf8'));
assert(process.argv[2], 'Pass the official target.js snapshot.');
const source = fs.readFileSync(process.argv[2], 'utf8');
assert.equal(crypto.createHash('sha256').update(source).digest('hex'), catalog.sourceSha256);
const target = JSON.parse(source.replace(/^var pxtTargetBundle = /, '').trim().replace(/;$/, ''));
assert.equal(target.versions.target, manifest.targetVersions.target);
assert.equal(target.versions.pxt, '13.2.21');
const pxtPackage = require.resolve('pxt-core/package.json');
assert.equal(JSON.parse(fs.readFileSync(pxtPackage, 'utf8')).version, target.versions.pxt);
require(path.join(path.dirname(pxtPackage), 'built/pxt.js'));
const {pxt, pxtc} = global;
pxt.setAppTarget(target);
const fileSystem = {}, sourceFiles = [];
const add = (f, text) => { assert.equal(typeof text, 'string', f); fileSystem[f] = text; sourceFiles.push(f); };
// Match the target's core + builder dependencies (builder requires shapes).
for (const id of ['core', 'shapes', 'builder']) {
    const pkg = target.bundledpkgs[id];
    for (const f of JSON.parse(pkg['pxt.json']).files.filter(f=>f.endsWith('.ts')))
        add('pxt_modules/'+id+'/'+f, pkg[f]);
}
for (const f of manifest.files.filter(f=>f.endsWith('.ts')))
    add('pxt_modules/'+manifest.name+'/'+f, fs.readFileSync(path.join(root,f),'utf8'));
// Separate MakeCode student-program fixture. Never overwrite the Extension main.ts.
add('main.ts', `player.onChat("qa", function () {
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeItem(RED_BED))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeItem(BED_ITEM), Command.giveCount(2), Command.giveData(0))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeItem(MUSHROOM14))
    Command.give(MCFunctionFields.self(MCFunctionFields.noSelectorCondition()), MCFunctionItemLibrary.fromMakeCodeItem(EMPTY_LOCATOR_MAP))
    Command.setblock(MCFunctionPositionFields.absolute(1, 64, 2), MCFunctionBlockLibrary.fromMakeCodeBlock(MUSHROOM14))
    Command.setblock(MCFunctionPositionFields.absolute(1, 64, 2), MCFunctionBlockLibrary.fromMakeCodeBlock(TALLGRASS))
    Command.setblock(MCFunctionPositionFields.absolute(1, 64, 2), MCFunctionBlockLibrary.fromMakeCodeBlock(BANNER))
})`);
const opts = {
    fileSystem, sourceFiles, target:{...target.compile,isNative:false,preferredEditor:'blocksprj'},
    name:'cbx-native-variant-probe', ast:true, jres:{}, allowedArgumentTypes:['number','boolean','string']
};
const result = pxtc.compile(opts);
assert(result.success, JSON.stringify(result.diagnostics));
assert.equal(result.diagnostics.length, 0);
assert(result.outfiles['binary.js']);
const dc = pxtc.decompile(result.ast, opts, 'main.ts', true);
assert(dc.success, JSON.stringify(dc.diagnostics));
assert.equal(dc.diagnostics.length, 0);
const xml = dc.outfiles['main.blocks'];
for (const value of ['Item.RedBed','Item.Bed','Item.EmptyLocatorMap','Block.Mushroom14','Block.Tallgrass','Block.Banner'])
    assert(xml.includes('>'+value+'</field>'), value+' not preserved in block XML');
assert(xml.includes('type="mcfunction_native_item_id"'));
assert(xml.includes('type="mcfunction_native_block_id"'));
assert(xml.includes('type="minecraftBlock"')); // block value nested in the unchanged item numeric socket
assert(xml.includes('type="minecraftItem"'));
assert(!xml.includes('type="typescript_statement"'));
console.log('PASS: official PXT '+target.versions.pxt+' / Minecraft '+target.versions.target+
    ' compiled all extension TS files with 7 representative calls; JS → block XML preserved native values, no diagnostics.');
console.log('Not a live editor round trip or Minecraft runtime test.');
