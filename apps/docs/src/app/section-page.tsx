import { AppLink, PageHeader } from '@codehyve/easyui';

import { catalog, type CatalogEntry, type CatalogSection } from '../catalog.ts';
import summaries from '../generated/summaries.json';
import { idOf } from './headings.ts';
import { useTheme } from './theme.ts';

const about = summaries as Record<string, string>;

/** The pictures of the visual tests. A test fails when one is no longer true, so they always are. */
const pictures = import.meta.glob<string>(['../../tests/baselines/*.png', '!**/readme-*.png'], {
    query: '?url',
    import: 'default',
    eager: true,
});

function Card({ entry }: { entry: CatalogEntry }) {
    const { dark } = useTheme();
    return (
        <li className="relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-2xs transition-[box-shadow,border-color] duration-base ease-standard focus-within:shadow-focus hover:border-line-strong hover:shadow-md">
            <div className="flex h-40 flex-col justify-center-safe overflow-hidden border-b border-line-2">
                <img
                    src={pictures[`../../tests/baselines/${entry.slug}-${dark ? 'dark' : 'light'}.png`]}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={entry.width}
                    height={entry.height}
                    className="h-auto max-w-none flex-none"
                    // A small part shows near its own size and runs out of the card; a page shows its full width.
                    style={{ width: entry.width > 760 ? '100%' : entry.width * 0.72 }}
                />
            </div>
            <div className="flex flex-col gap-0.5 px-4 py-3">
                <AppLink
                    href={entry.href}
                    className="truncate font-medium text-ink outline-none after:absolute after:inset-0"
                >
                    {entry.name}
                </AppLink>
                <p className="line-clamp-2 min-h-[2lh] text-description text-ink-3">
                    {about[entry.slug]?.replaceAll('`', '')}
                </p>
            </div>
        </li>
    );
}

/** What is in one section, by group, each with its picture. */
export function SectionPage({ section }: { section: CatalogSection }) {
    return (
        <div className="flex flex-col gap-8">
            <title>{`${section.name} · Easy UI`}</title>
            <meta name="description" content={section.about} />
            <PageHeader title={section.name} description={section.about} />
            {section.groups.map((group) => (
                <section key={group.name} aria-labelledby={idOf(group.name)} className="flex flex-col gap-3">
                    <h2 id={idOf(group.name)} className="text-section-title">
                        {group.name}
                    </h2>
                    <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {catalog
                            .filter((entry) => entry.section === section && entry.group === group.name)
                            .map((entry) => (
                                <Card key={entry.slug} entry={entry} />
                            ))}
                    </ul>
                </section>
            ))}
        </div>
    );
}
