/**
 * Adds the text version of the docs to `dist/`, for language models: `llms.txt` with an index,
 * `llms-full.txt` with everything, and one Markdown file beside the page of each entry.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { catalog, sections } from '../src/catalog.ts';
import { guides } from '../src/guides.ts';
import { listOf, summaryOf } from './catalog-text.ts';

interface Part {
    name: string;
    props: Array<{ name: string; type: string; isOptional: boolean; about: string }>;
}

const file = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const read = (path: string) => readFileSync(file(path), 'utf8').trim();
const api = JSON.parse(read('../src/generated/api.json')) as Record<string, Array<Part>>;
const cell = (text: string) => text.replaceAll('|', '\\|');

function propsTable({ name, props }: Part) {
    const rows = props.map(
        (prop) => `| \`${prop.name}${prop.isOptional ? '?' : ''}\` | \`${cell(prop.type)}\` | ${cell(prop.about)} |`,
    );
    return [`### ${name}`, '', '| Prop | Type | What it does |', '| --- | --- | --- |', ...rows].join('\n');
}

const pages = catalog.map(({ slug, section, href }) => {
    const props = api[slug]?.map(propsTable) ?? [];
    return {
        href,
        text: [
            read(`../src/guides/${slug}.md`),
            `## ${section.slug === 'blocks' ? 'Code' : 'Example'}\n\n\`\`\`tsx\n${read(`../src/${section.slug === 'blocks' ? 'blocks' : 'examples'}/${slug}.tsx`)}\n\`\`\``,
            ...(props.length > 0 ? ['## Props', ...props] : []),
        ].join('\n\n'),
    };
});

const intro = '# Easy UI Kit\n\n> React components, tokens and page patterns for SaaS products, in light and dark.';
const texts = guides.map(({ slug, name }) => ({ slug, text: `# ${name}\n\n${read(`../src/guides/${slug}.md`)}` }));
const index = sections.flatMap((section) => [
    `## ${section.name}\n\n${section.about}`,
    ...listOf(section, ({ name, slug, href }) => `- [${name}](${href}.md): ${summaryOf(slug)}`, '###'),
]);

for (const { slug } of sections) mkdirSync(file(`../dist/${slug}`), { recursive: true });
for (const { href, text } of pages) writeFileSync(file(`../dist${href}.md`), `${text}\n`);
for (const { slug, text } of texts) writeFileSync(file(`../dist/${slug}.md`), `${text}\n`);
const guideList = guides.map(({ slug, name, about }) => `- [${name}](/${slug}.md): ${about}`).join('\n');
writeFileSync(file('../dist/llms.txt'), `${[intro, `## Guides\n\n${guideList}`, ...index].join('\n\n')}\n`);
writeFileSync(
    file('../dist/llms-full.txt'),
    `${[intro, ...texts.map(({ text }) => text), ...pages.map(({ text }) => text)].join('\n\n')}\n`,
);
