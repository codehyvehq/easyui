import { LinkTab, LinkTabs } from '@codehyve/easyui';
import { Link, useLoaderData } from 'react-router';

import { sections } from '../catalog.ts';
import type { EntryPage } from '../examples.ts';
import { BlockViewer } from './block-viewer.tsx';
import { idOf } from './headings.ts';
import { SiteEnd } from './site-end.tsx';

const blocks = sections.find(({ slug }) => slug === 'blocks')!;

/** The blocks of one group, each at work. */
export function BlocksPage() {
    const { group, pages } = useLoaderData<{ group: string; pages: Array<EntryPage> }>();

    return (
        <>
            <title>Blocks · Easy UI</title>
            <meta name="description" content={blocks.about} />
            <main id="content" className="mx-auto w-full max-w-wide flex-1 px-4 pb-24 md:px-6">
                <header className="mx-auto flex max-w-2xl flex-col items-center gap-4 py-14 text-center md:py-20">
                    <h1 className="text-h2 font-semibold text-ink">Blocks</h1>
                    <p className="text-lead text-ink-2">
                        Whole pages and larger pieces, made of the same components. Try one at any width, then copy its
                        code and change it.
                    </p>
                </header>
                <LinkTabs aria-label="Groups of blocks" className="mb-8 w-full overflow-x-auto">
                    {blocks.groups.map(({ name }) => (
                        <LinkTab key={name} active={name === group} asChild>
                            <Link to={`/blocks?group=${idOf(name)}`} preventScrollReset>
                                {name}
                            </Link>
                        </LinkTab>
                    ))}
                </LinkTabs>
                <div className="flex flex-col gap-16">
                    {pages.map((page) => (
                        <BlockViewer key={page.entry.slug} {...page} />
                    ))}
                </div>
            </main>
            <SiteEnd />
        </>
    );
}
