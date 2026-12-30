/**
 * Writes what is read from the source, so nobody keeps it up to date by hand:
 *
 * - `src/generated/api.json`: the props of every component, from the types and comments of the package
 * - `src/generated/summaries.json`: what each entry is, in a sentence, for the overviews
 * - `skills/easyuikit/references/*.md`: the lists of components and of blocks for coding agents
 *
 * `--check` changes nothing and fails when one of them is out of date. Both fail
 * when something stands in the wrong section.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import ts from 'typescript';

import { catalog, type CatalogEntry, sections } from '../src/catalog.ts';
import { listOf, summaryOf } from './catalog-text.ts';

const source = fileURLToPath(new URL('../../../packages/easyuikit/src/', import.meta.url));

const program = ts.createProgram([`${source}index.ts`], {
    target: ts.ScriptTarget.ES2022,
    lib: ['lib.es2023.d.ts', 'lib.dom.d.ts', 'lib.dom.iterable.d.ts'],
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    jsx: ts.JsxEmit.ReactJSX,
    strict: true,
    skipLibCheck: true,
    noEmit: true,
    types: [],
});
const checker = program.getTypeChecker();
const text = (parts: Array<ts.SymbolDisplayPart>) => ts.displayPartsToString(parts).replace(/\s+/g, ' ').trim();

/** The props a component adds itself, or takes from Radix and its own variants. */
function propsOf(component: ts.Symbol, at: ts.Declaration) {
    const parameter = checker.getTypeOfSymbolAtLocation(component, at).getCallSignatures()[0]?.parameters[0];
    if (!parameter) return [];

    const type = checker.getTypeOfSymbolAtLocation(parameter, at);
    const props = new Map<string, { name: string; type: string; isOptional: boolean; about: string }>();
    for (const shape of type.isUnion() ? type.types : [type]) {
        for (const prop of checker.getPropertiesOfType(shape)) {
            const file = prop.declarations?.[0]?.getSourceFile().fileName ?? source;
            const isOwn = file.startsWith(source);
            if (props.has(prop.name) || prop.name.startsWith('__')) continue;
            if (!isOwn && !/radix|class-variance-authority/.test(file)) continue;
            if (!isOwn && prop.name === 'asChild') continue;
            const flags = ts.TypeFormatFlags.NoTruncation;
            props.set(prop.name, {
                name: prop.name,
                type: checker
                    .typeToString(checker.getTypeOfSymbolAtLocation(prop, at), undefined, flags)
                    .replaceAll(' | undefined', '')
                    .replace(/import\("[^"]+"\)\./g, ''),
                isOptional: Boolean(prop.flags & ts.SymbolFlags.Optional),
                about: text(prop.getDocumentationComment(checker)),
            });
        }
    }
    return [...props.values()];
}

const index = checker.getSymbolAtLocation(program.getSourceFile(`${source}index.ts`)!)!;
const components = checker
    .getExportsOfModule(index)
    .map((name) => (name.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(name) : name))
    .flatMap((symbol) => {
        const at = symbol.declarations?.[0];
        if (!at || !(symbol.flags & ts.SymbolFlags.Value) || !/^[A-Z][a-z]|^InputOTP/.test(symbol.name)) return [];
        return [{ name: symbol.name, file: at.getSourceFile().fileName, props: propsOf(symbol, at) }];
    });

const api: Record<string, unknown> = {};
for (const { slug, name } of catalog) {
    const file = components.find((component) => component.name === name)?.file;
    const parts = components.filter((component) => component.file === file && component.props.length > 0);
    if (parts.length > 0) api[slug] = parts.map(({ name, props }) => ({ name, props }));
}

// Components and patterns come from their folder of the package. Blocks are not in it.
const folders: Record<string, RegExp | undefined> = {
    components: /components\/(ui|charts)\//,
    patterns: /components\/patterns\//,
};
for (const { slug, name, section } of catalog) {
    const file = components.find((component) => component.name === name)?.file;
    const folder = folders[section.slug];
    const isRight = folder ? (file ? folder.test(file) : existsSync(`${source}components/ui/${slug}.tsx`)) : !file;
    if (isRight) continue;
    console.error(`${name} is not one of the ${section.name}. Move it in src/catalog.ts.`);
    process.exitCode = 1;
}

const line = ({ name, slug }: CatalogEntry) => `- **${name}**: ${summaryOf(slug)}`;
const listsOf = (...slugs: Array<string>) =>
    sections
        .filter(({ slug }) => slugs.includes(slug))
        .flatMap((section) => [`## ${section.name}\n\n${section.about}`, ...listOf(section, line, '###')]);
const note = 'Made by `pnpm generate` from the guides of the docs site.';
const code = 'The code of a block is on the docs site, at `/blocks/<name>.md`, and in `apps/docs/src/blocks`.';

const outputs = {
    '../src/generated/api.json': `${JSON.stringify(api, null, 2)}\n`,
    '../src/generated/summaries.json': `${JSON.stringify(Object.fromEntries(catalog.map(({ slug }) => [slug, summaryOf(slug)])), null, 2)}\n`,
    '../../../skills/easyuikit/references/components.md': `${['# Components and patterns', note, ...listsOf('components', 'patterns')].join('\n\n')}\n`,
    '../../../skills/easyuikit/references/blocks.md': `${['# Blocks', `${note} ${code}`, ...listsOf('blocks')].join('\n\n')}\n`,
};

for (const [path, text] of Object.entries(outputs)) {
    const target = new URL(path, import.meta.url);
    if (!process.argv.includes('--check')) {
        writeFileSync(target, text);
    } else if (!existsSync(target) || text !== readFileSync(target, 'utf8')) {
        console.error(`${path.replaceAll('../', '')} is out of date. Run \`pnpm generate\`.`);
        process.exitCode = 1;
    }
}
