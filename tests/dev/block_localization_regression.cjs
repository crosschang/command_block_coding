/** Run with TypeScript available to Node. Verifies MakeCode strings and block inputs. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');

const root = path.resolve(__dirname, '../..');
const manifest = require(path.join(root, 'pxt.json'));
const blockLabels = new Map();
const helpKeys = new Set();
const categoryNames = new Set();
const groupNames = new Set();

for (const file of manifest.files.filter(file => file.endsWith('.ts'))) {
    const source = fs.readFileSync(path.join(root, file), 'utf8');
    const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);

    function visit(node, pathParts = []) {
        const container = ts.isModuleDeclaration(node) || ts.isEnumDeclaration(node);
        const name = node.name?.text;
        if (name && node.jsDoc?.length && ts.isFunctionDeclaration(node))
            helpKeys.add([...pathParts, name].join('.'));

        if (name && (ts.isModuleDeclaration(node) || ts.isFunctionDeclaration(node) || ts.isEnumMember(node))) {
            const key = [...pathParts, name].join('.') + '|block';
            for (const range of ts.getLeadingCommentRanges(source, node.getFullStart()) || []) {
                const annotation = source.slice(range.pos, range.end);
                if (!annotation.startsWith('//%')) continue;
                const group = /\bgroup="([^"]+)"/.exec(annotation);
                if (group) groupNames.add(group[1]);
                const label = /\bblock=("(?:(?:[^"\\])|\\.)*")/.exec(annotation);
                if (label) {
                    const value = JSON.parse(label[1]);
                    blockLabels.set(key, value);
                    if (ts.isModuleDeclaration(node)) categoryNames.add(value);
                }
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
    console.log(language + ' ' + Object.keys(strings).length + ' block strings and ' +
        Object.keys(help).length + ' help strings verified');
}
