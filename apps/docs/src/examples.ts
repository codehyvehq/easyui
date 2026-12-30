import type { ComponentType } from 'react';

import { catalog, type CatalogEntry } from './catalog.ts';

const modules = import.meta.glob<{ default: ComponentType }>('./{examples,blocks}/*.tsx');
const sources = import.meta.glob<string>('./{examples,blocks}/*.tsx', { query: '?raw', import: 'default' });
const guides = import.meta.glob<string>('./guides/*.md', { query: '?raw', import: 'default' });

function pick<T>(files: Record<string, () => Promise<T>>, path: string): Promise<T> {
    const load = files[path];
    return load ? load() : Promise.reject(new Error(`There is no ${path}`));
}

const fileOf = ({ slug, section }: CatalogEntry) =>
    `./${section.slug === 'blocks' ? 'blocks' : 'examples'}/${slug}.tsx`;

export const findEntry = (slug: string | null | undefined) => catalog.find((entry) => entry.slug === slug);

/** The example itself, ready to render. */
export const loadExample = async (entry: CatalogEntry) => (await pick(modules, fileOf(entry))).default;

/** The code of an example, as it stands in its file. */
export const loadSource = (slug: string) => pick(sources, fileOf(findEntry(slug)!));

/** A guide in Markdown. */
export const loadGuide = (slug: string) => pick(guides, `./guides/${slug}.md`);

export interface EntryPage {
    entry: CatalogEntry;
    /** What it is, in a paragraph. */
    about: string;
    /** The rest of its guide, in Markdown. */
    guide: string;
    source: string;
}

/** What the page of an entry shows. */
export async function loadPage(entry: CatalogEntry): Promise<EntryPage> {
    const [text, source] = await Promise.all([loadGuide(entry.slug), loadSource(entry.slug)]);
    // A guide opens with the name and one paragraph, which the heading of the page shows.
    const [, about = '', guide = ''] = /^# .+\n+([\s\S]+?)(?:\n\n([\s\S]*))?$/.exec(text.trimEnd()) ?? [];
    return { entry, about: about.replaceAll('`', '').replaceAll('\n', ' '), guide, source: source.trimEnd() };
}
