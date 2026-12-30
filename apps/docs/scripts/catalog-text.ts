import { readFileSync } from 'node:fs';

import { catalog, type CatalogEntry, type CatalogSection } from '../src/catalog.ts';

/** The first paragraph of a guide: what the component is, in a sentence or two. */
export function summaryOf(slug: string) {
    const guide = readFileSync(new URL(`../src/guides/${slug}.md`, import.meta.url), 'utf8');
    return (guide.split(/\n\s*\n/)[1] ?? '').replace(/\s+/g, ' ').trim();
}

/** The list of one section, a heading for each group and a line for each entry. */
export function listOf(section: CatalogSection, line: (entry: CatalogEntry) => string, level = '##') {
    return section.groups.map(({ name }) => {
        const entries = catalog.filter((entry) => entry.section === section && entry.group === name);
        return `${level} ${name}\n\n${entries.map(line).join('\n')}`;
    });
}
