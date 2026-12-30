import { AppLink, PageHeader, Section } from 'easyuikit';

import { catalog, type CatalogEntry, type CatalogSection } from '../catalog.ts';
import summaries from '../generated/summaries.json';
import { PreviewFrame } from './preview-frame.tsx';

const about = summaries as Record<string, string>;

function Card({ entry, hasPicture }: { entry: CatalogEntry; hasPicture: boolean }) {
    return (
        <li className="relative flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface shadow-2xs transition-[box-shadow,border-color] duration-base ease-standard focus-within:shadow-focus hover:border-line-strong hover:shadow-md">
            {hasPicture && (
                <div className="border-b border-line-2 bg-canvas">
                    <PreviewFrame entry={entry} height={260} />
                </div>
            )}
            <div className="flex flex-col gap-0.5 px-4 py-3">
                <AppLink
                    href={entry.href}
                    className="truncate text-body font-medium text-ink outline-none after:absolute after:inset-0"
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

/** What is in one section, by group. Blocks show a picture, as people choose those by their look. */
export function SectionPage({ section }: { section: CatalogSection }) {
    const hasPictures = section.slug === 'blocks';
    return (
        <>
            <title>{`${section.name} · Easy UI Kit`}</title>
            <PageHeader title={section.name} description={section.about} />
            {section.groups.map((group) => (
                <Section key={group.name} title={group.name} card={false}>
                    <ul
                        className={
                            hasPictures ? 'grid gap-4 md:grid-cols-2' : 'grid gap-4 sm:grid-cols-2 xl:grid-cols-3'
                        }
                    >
                        {catalog
                            .filter((entry) => entry.section === section && entry.group === group.name)
                            .map((entry) => (
                                <Card key={entry.slug} entry={entry} hasPicture={hasPictures} />
                            ))}
                    </ul>
                </Section>
            ))}
        </>
    );
}
