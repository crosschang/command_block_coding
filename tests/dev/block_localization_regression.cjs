/** Run with TypeScript available to Node. Verifies MakeCode strings and block inputs. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const root = path.resolve(__dirname, '../..');
const manifest = require(path.join(root, 'pxt.json'));
const blockLabels = new Map();
const helpKeys = new Set();
const defaultKeys = new Set();
const categoryNames = new Set();
const groupNames = new Set();
const localizedGroups = new Set([
    'AGENT', 'Buttons', 'CAMERA', 'Commands', 'DIALOGUE', 'Events', 'EXECUTE',
    'Files', 'GAMETEST', 'LOOT', 'PLACE', 'RIDE', 'Scenes', 'SCOREBOARD',
    'STRUCTURE', 'WEATHER'
]);
const requiredLabels = new Set(['ResourceFiles.previewLiveDialogue|block']);

for (const file of manifest.files.filter(file => file.endsWith('.ts'))) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);

    function visit(node, pathParts = []) {
        const container = ts.isModuleDeclaration(node) || ts.isEnumDeclaration(node);
        const name = node.name?.text;
        if (name && ts.isFunctionDeclaration(node)) {
            const key = [...pathParts, name].join('.');
            for (const doc of node.jsDoc || []) {
                if (doc.comment) helpKeys.add(key);
                for (const tag of doc.tags || []) {
                    if (ts.isJSDocParameterTag(tag) && tag.comment)
                        helpKeys.add(key + '|param|' + tag.name.getText(tree));
                }
            }
        }

        if (name && (ts.isModuleDeclaration(node) || ts.isFunctionDeclaration(node) || ts.isEnumMember(node))) {
            const qualifiedName = [...pathParts, name].join('.');
            const key = qualifiedName + '|block';
            let hasBlock = false;
            let hasBlockId = false;
            let hidden = false;
            let groupName;
            for (const range of ts.getLeadingCommentRanges(source, node.getFullStart()) || []) {
                const annotation = source.slice(range.pos, range.end);
                if (!annotation.startsWith('//%')) continue;
                hasBlock ||= /\bblock(?:Id|=)/.test(annotation);
                hasBlockId ||= /\bblockId=/.test(annotation);
                hidden ||= /\b(?:hidden|blockHidden)=true\b/.test(annotation);
                assert.doesNotMatch(annotation, /[가-힣]/, file + ' ' + qualifiedName + ' default block metadata');
                for (const [, parameter] of annotation.matchAll(/\b(\w+)\.defl="[^"]+"/g))
                    defaultKeys.add(qualifiedName + '|param|' + parameter + '|defl');
                const group = /\bgroup="([^"]+)"/.exec(annotation);
                if (group) {
                    groupName = group[1];
                    groupNames.add(groupName);
                }
                const label = /\bblock=("(?:(?:[^"\\])|\\.)*")/.exec(annotation);
                if (label) {
                    const value = JSON.parse(label[1]);
                    blockLabels.set(key, value);
                    if (ts.isModuleDeclaration(node)) categoryNames.add(value);
                }
            }
            if (hasBlock && ts.isFunctionDeclaration(node)) {
                for (const doc of node.jsDoc || [])
                    assert.doesNotMatch(doc.getText(tree), /[가-힣]/, file + ' ' + qualifiedName + ' default tooltip');
                if (hasBlockId && blockLabels.has(key) && !hidden && !file.endsWith('.generated.ts') &&
                    localizedGroups.has(groupName || pathParts[0]))
                    requiredLabels.add(key);
            }
        }

        const childPath = container && name ? [...pathParts, name] : pathParts;
        ts.forEachChild(node, child => visit(child, childPath));
    }

    visit(tree);
}

// Keep optional inputs in the same section and preserve MakeCode's field breaks.
function blockShape(text) {
    const sections = text.split('||').map(section =>
        Array.from(section.matchAll(/[%$][A-Za-z_]\w*/g), match => match[0]).sort());
    return [sections, text.match(/\|+/g) || []];
}

for (const language of ['ja', 'ko']) {
    const prefix = '_locales/' + language + '/' + manifest.name;
    const stringsPath = prefix + '-strings.json';
    const helpPath = prefix + '-jsdocs-strings.json';
    for (const file of [stringsPath, helpPath]) assert(manifest.files.includes(file), file);
    const strings = require(path.join(root, stringsPath));
    const help = require(path.join(root, helpPath));

    for (const [key, text] of Object.entries(strings)) {
        assert.equal(typeof text, 'string', key);
        assert.notEqual(text.trim(), '', key);
        if (key.startsWith('{id:category}')) assert(categoryNames.has(key.slice(13)), key);
        else if (key.startsWith('{id:group}')) assert(groupNames.has(key.slice(10)), key);
        else if (key.endsWith('|defl')) assert(defaultKeys.has(key), key);
        else {
            assert(blockLabels.has(key), key);
            assert.deepEqual(blockShape(text), blockShape(blockLabels.get(key)), language + ' ' + key);
        }
    }
    for (const [key, text] of Object.entries(help)) {
        assert(helpKeys.has(key), key);
        assert(text.trim(), key);
    }
    for (const key of ['Preview.diagnostics', 'Preview.requestClosestBiome', 'Command.teleportUnified',
        'Command.locate', 'Command.scheduleCancel', 'ExecuteC.execute', 'MCFunctionFields.targetSelector']) {
        assert(strings[key + '|block'], language + ' ' + key);
    }
    const requiredCommandFamilies = /^(?:Command\.(?:aimAssist|AimAssistModeChoice\.|testFor|TestForScanChoice\.|time|TimePresetChoice\.|TimeQueryChoice\.|dayLock)|MCFunctionExecuteRun\.(?:aimAssist|time|dayLock))/;
    for (const [key] of blockLabels) {
        if (requiredCommandFamilies.test(key)) assert(strings[key], language + ' ' + key);
    }
    for (const key of requiredLabels) assert(strings[key], language + ' ' + key);
    console.log(language + ' ' + Object.keys(strings).length + ' block strings and ' +
        Object.keys(help).length + ' help strings verified');
}
