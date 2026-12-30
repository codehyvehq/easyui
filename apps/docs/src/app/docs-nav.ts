import type { NavGroup } from '@codehyve/easyui';

import { catalog, type CatalogSection, sections } from '../catalog.ts';
import { guides } from '../guides.ts';

export interface Stop {
    href: string;
    name: string;
}

const guideGroup: NavGroup = {
    label: 'Get started',
    items: guides.map(({ href, name }) => ({ href, label: name })),
};

const groupsOf = (section: CatalogSection): Array<NavGroup> =>
    section.groups.map(({ name, entries }) => ({
        label: name === section.name ? 'Shown at work' : name,
        items: entries.map((entry) => ({ href: `/${section.slug}/${entry.slug}`, label: entry.name })),
    }));

const sectionAt = (pathname: string) => sections.find(({ slug }) => slug === pathname.split('/')[1]);

/** The menu beside a page: the parts of the section it is in, or the guides. */
export function menuFor(pathname: string): Array<NavGroup> {
    const section = sectionAt(pathname);
    if (!section) return [guideGroup];
    if (section.slug === 'foundations') return [guideGroup, ...groupsOf(section)];
    return [
        { items: [{ href: `/${section.slug}`, label: `All ${section.name.toLowerCase()}` }] },
        ...groupsOf(section),
    ];
}

/** The links of the bar at the top. */
export const mainLinks = [
    {
        href: '/docs',
        label: 'Docs',
        isAt: (path: string) => path.startsWith('/docs') || path.startsWith('/foundations'),
    },
    ...['components', 'patterns', 'blocks'].map((slug) => ({
        href: `/${slug}`,
        label: sections.find((section) => section.slug === slug)!.name,
        isAt: (path: string) => path.split('/')[1] === slug,
    })),
];

/** Everything there is to find, each group with its section, as two sections can name a group alike. */
export const found: Array<{ heading: string; items: NavGroup['items'] }> = [
    {
        heading: 'Guides',
        items: [...guideGroup.items, ...mainLinks.slice(1).map(({ href, label }) => ({ href, label }))],
    },
    ...sections.flatMap((section) =>
        section.groups.map(({ name, entries }) => ({
            heading: name === section.name ? name : `${section.name}: ${name}`,
            items: entries.map((entry) => ({ href: `/${section.slug}/${entry.slug}`, label: entry.name })),
        })),
    ),
];

/** The pages before and after one, in the order of the menu. Guides and each section are rows of their own. */
export function neighborsOf(href: string): { before?: Stop; after?: Stop } {
    const section = catalog.find((entry) => entry.href === href)?.section;
    const row: ReadonlyArray<Stop> = section ? catalog.filter((entry) => entry.section === section) : guides;
    const at = row.findIndex((stop) => stop.href === href);
    return { before: row[at - 1], after: row[at + 1] };
}
