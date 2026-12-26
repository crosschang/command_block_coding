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
const subcategoryNames = new Set();
const localizedGroups = new Set([
    'AGENT', 'Buttons', 'CAMERA', 'Commands', 'DIALOGUE', 'Events', 'EXECUTE',
    'Files', 'GAMETEST', 'LOOT', 'PLACE', 'RIDE', 'Scenes', 'SCOREBOARD',
    'STRUCTURE', 'WEATHER'
]);
const requiredLabels = new Set(['ResourceFiles.previewLiveDialogue|block']);
const koreanToolboxes = new Set(['ExecuteOne', 'LanguageFile', 'DialogueOne', 'DialogueC']);
const blockKeyById = new Map();
const shadowsByKey = new Map();
const koreanToolboxLabels = new Set([
    '{id:category}LANG FILE', '{id:group}LANG FILE', '{id:group}Entries'
]);
const publicLabels = new Set();
const publicHelpKeys = new Set();
const koreanSyntax = new Map([
    ['Command.dialogueActionChange|block', /\bchange\b/],
    ['Command.ExecutePolarity.Unless|block', /\bunless\b/],
    ['Command.ExecuteTargetContextMode.At|block', /\bat\b/],
    ['Command.CameraFovActionChoice.Set|block', /\bfov_set\b/],
    ['Command.timeSet|block', /\bTIME SET\b/],
    ['ExecuteC.positioned|block', /\bpositioned\b/],
    ['MCFunctionExecuteRun.placeFeatureRule|block', /\bPLACE FEATURERULE\b/],
    ['MCFunctionExecuteRun.structureLoad|block', /\bSTRUCTURE LOAD\b/]
]);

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
            let blockId;
            let hidden = false;
            let groupName;
            let drawer = pathParts[0];
            let subcategoryName;
            const shadowIds = [];
            for (const range of ts.getLeadingCommentRanges(source, node.getFullStart()) || []) {
                const annotation = source.slice(range.pos, range.end);
                if (!annotation.startsWith('//%')) continue;
                hasBlock ||= /\bblock(?:Id|=)/.test(annotation);
                blockId ||= /\bblockId=(\w+)/.exec(annotation)?.[1];
                hidden ||= /\b(?:hidden|blockHidden)=true\b/.test(annotation);
                drawer = /\bblockNamespace=(\w+)/.exec(annotation)?.[1] || drawer;
                for (const [, shadowId] of annotation.matchAll(/\b\w+\.shadow="([^"]+)"/g))
                    shadowIds.push(shadowId);
                assert.doesNotMatch(annotation, /[가-힣]/, file + ' ' + qualifiedName + ' default block metadata');
                for (const [, parameter] of annotation.matchAll(/\b(\w+)\.defl="[^"]+"/g))
                    defaultKeys.add(qualifiedName + '|param|' + parameter + '|defl');
                const subcategory = /\bsubcategory="([^"]+)"/.exec(annotation);
                if (subcategory) { subcategoryNames.add(subcategory[1]); subcategoryName = subcategory[1]; }
                const declaredSubcategories = /\bsubcategories='([^']+)'/.exec(annotation);
                if (declaredSubcategories)
                    for (const value of JSON.parse(declaredSubcategories[1])) subcategoryNames.add(value);
                const declaredGroups = /\bgroups='([^']+)'/.exec(annotation);
                if (declaredGroups && ['MCFunctionFixedIdLibrary','MCFunctionGameruleLibrary'].includes(qualifiedName))
                    for (const value of JSON.parse(declaredGroups[1])) groupNames.add(value);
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
                for (const doc of node.jsDoc || []) {
                    assert.doesNotMatch(doc.getText(tree), /[가-힣]/, file + ' ' + qualifiedName + ' default tooltip');
                    if (hidden || file.endsWith('.generated.ts')) continue;
                    if (doc.comment) publicHelpKeys.add(qualifiedName);
                    for (const tag of doc.tags || []) {
                        if (ts.isJSDocParameterTag(tag) && tag.comment)
                            publicHelpKeys.add(qualifiedName + '|param|' + tag.name.getText(tree));
                    }
                }
                if (blockId && blockLabels.has(key)) {
                    blockKeyById.set(blockId, key);
                    shadowsByKey.set(key, shadowIds);
                    if (!hidden && !file.endsWith('.generated.ts') && localizedGroups.has(groupName || pathParts[0]))
                        requiredLabels.add(key);
                    if (!hidden && (koreanToolboxes.has(drawer) || (subcategoryName === "EXECUTE" && groupName === "Single Block"))) koreanToolboxLabels.add(key);
                }
            }
            if (!hidden && !file.endsWith('.generated.ts') && blockLabels.has(key) &&
                (!ts.isFunctionDeclaration(node) || blockId))
                publicLabels.add(key);
        }

        const childPath = container && name ? [...pathParts, name] : pathParts;
        ts.forEachChild(node, child => visit(child, childPath));
    }

    visit(tree);
}

// Include extension blocks used as default inputs in the Korean toolbox.
for (const key of koreanToolboxLabels) {
    for (const id of shadowsByKey.get(key) || []) {
        const shadowKey = blockKeyById.get(id);
        if (shadowKey) koreanToolboxLabels.add(shadowKey);
    }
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
    // PXT packageLocalizationStringsAsync loads name + "-jsdoc", not "-jsdocs".
    // The example in the official localization guide has the plural spelling;
    // follow the actual loader and genDocs implementation instead.
    const helpPath = prefix + '-jsdoc-strings.json';
    const obsoleteHelpPath = prefix + '-jsdocs-strings.json';
    assert(!manifest.files.includes(obsoleteHelpPath), 'PXT does not load ' + obsoleteHelpPath);
    assert(!fs.existsSync(path.join(root, obsoleteHelpPath)), 'Remove obsolete ' + obsoleteHelpPath);
    for (const file of [stringsPath, helpPath]) assert(manifest.files.includes(file), file);
    const strings = require(path.join(root, stringsPath));
    const help = require(path.join(root, helpPath));
    // PXT merges jsdoc strings first, then block strings. Avoid silently
    // overwriting tooltips, and keep the two visible EXECUTE roots translated.
    for (const key of Object.keys(help)) assert(!Object.hasOwn(strings, key), 'Tooltip collision: ' + key);
    for (const key of ['ExecuteOne.execute', 'ExecuteOne.command', 'ExecuteC.execute']) {
        assert(help[key], language + ' ' + key + ' toolbox help');
        assert.match(help[key], language === 'ko' ? /[가-힣]/ : /[ぁ-ゟ゠-ヿ]/,
            language + ' ' + key + ' untranslated toolbox help');
    }

    for (const [key, text] of Object.entries(strings)) {
        assert.equal(typeof text, 'string', key);
        assert.notEqual(text.trim(), '', key);
        if (key.startsWith('{id:category}')) assert(categoryNames.has(key.slice(13)), key);
        else if (key.startsWith('{id:group}')) assert(groupNames.has(key.slice(10)), key);
        else if (key.startsWith('{id:subcategory}')) assert(subcategoryNames.has(key.slice('{id:subcategory}'.length)), key);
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
    for (const key of publicLabels) {
        const source = blockLabels.get(key);
        if (/^(?:[<>=!%*/+-]+|[dD]?[xyzXYZ]|\d+|tell|msg|w)$/.test(source)) continue;
        assert(strings[key] || strings['{id:category}' + source], language + ' ' + key);
    }
    for (const key of publicHelpKeys) assert(help[key], language + ' ' + key);
    for (const group of groupNames) assert(strings['{id:group}' + group], language + ' group ' + group);
    for (const sub of subcategoryNames) assert(strings['{id:subcategory}' + sub], language + ' subcategory ' + sub);
    const namespaceLabels = new Set([...blockLabels].filter(([key]) => !key.includes('.'))
        .filter(([key]) => strings[key]).map(([, label]) => label));
    for (const category of categoryNames) {
        assert(strings['{id:category}' + category] || namespaceLabels.has(category), language + ' category ' + category);
    }
    if (language === 'ja') {
        for (const table of [strings, help])
            for (const [key, text] of Object.entries(table)) assert.doesNotMatch(text, /[가-힣]/, key);
    }
    if (language === 'ko') {
        for (const key of koreanToolboxLabels) assert(strings[key], language + ' ' + key);
        for (const [key, syntax] of koreanSyntax) assert.match(strings[key], syntax, language + ' ' + key);
        for (const [key, text] of Object.entries(strings)) assert.doesNotMatch(text, /[ぁ-ゟ゠-ヿ]/, key);
    }
    console.log(language + ' ' + Object.keys(strings).length + ' block strings and ' +
        Object.keys(help).length + ' help strings verified');
}
