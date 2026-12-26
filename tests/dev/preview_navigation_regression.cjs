'use strict';
// Actual PXT metadata and legacy JS -> Blocks XML; no in-game bridge call.
const assert = require('node:assert/strict');
const hidden = {
    requestPackCount: 'cbx_preview_request_pack_count',
    requestWeather: 'cbx_preview_request_weather',
    requestClosestBiome: 'cbx_preview_request_biome',
    readQuery: 'cbx_preview_read_query',
    queryStatus: 'cbx_preview_query_status',
    packCount: 'cbx_preview_pack_count',
    weatherText: 'cbx_preview_weather_text',
    biomePosition: 'cbx_preview_biome_position'
};
const publicPreview = {
    setNoticeLanguage: 'cbx_preview_notice_language',
    diagnostics: 'cbx_preview_diagnostics',
    ready: 'mcfunction_preview_ready'
};
function verifyPxtApis(apis) {
    const actual = global.pxtc.getBlocksInfo(apis).blocks;
    const visible = actual.filter(b => !b.attributes.blockHidden && !b.attributes.hidden && !b.attributes.advanced);
    const effective = b => (b.attributes.blockNamespace || b.namespace).split('.')[0];
    const preview = visible.filter(b => effective(b) === 'Preview');
    assert.deepEqual(new Set(preview.map(b => b.attributes.blockId)), new Set(Object.values(publicPreview)));
    for (const [name, id] of Object.entries(hidden)) {
        const b = apis.byQName['Preview.' + name];
        assert.equal(b.attributes.blockId, id);
        assert.equal(String(b.attributes.blockHidden), 'true');
        assert.equal(String(b.attributes.hidden), 'true');
        assert(b.attributes.jsDoc, name + ' help');
        assert(!visible.some(v => v.attributes.blockId === id), id + ' unexpectedly visible');
    }
    // Normal commands remain visible; no relocation to Preview and no loss of
    // existing query adapters. The full command membership test also runs.
    for (const name of ['weatherQuery','timeQuery','locate','packStack','listPlayers',
                        'gameruleQueryAction','scoreboardObjectiveList',
                        'scoreboardPlayersList','scoreboardPlayersTest','testFor',
                        'inputPermissionQuery','tickingAreaList']) {
        const b = visible.find(v => v.qName === 'Command.' + name);
        assert(b && effective(b) === 'Command', name + ' command must remain visible');
    }
    console.log('PASS PXT Preview visibility: 8 query helpers hidden, 3 public tools retained, canonical COMMAND query blocks retained.');
}
function verifyLegacyXml(xml) {
    for (const id of Object.values(hidden))
        assert(xml.includes('type="' + id + '"'), id + ' legacy block missing from JS -> Blocks XML');
    console.log('PASS legacy 8 hidden Preview block IDs preserved by official PXT JS -> Blocks conversion.');
}
module.exports = { verifyPxtApis, verifyLegacyXml };
