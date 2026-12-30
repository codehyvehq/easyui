import { AppLink, Button, PageHeader } from '@codehyve/easyui';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import { useLoaderData } from 'react-router';

import { catalog } from '../catalog.ts';
import type { EntryPage } from '../examples.ts';
import { BlockViewer } from './block-viewer.tsx';
import { neighborsOf } from './docs-nav.ts';
import { idOf } from './headings.ts';
import { Markdown } from './markdown.tsx';
import { SiteEnd } from './site-end.tsx';

/** The names a block imports from the package that have a page of their own. */
const partsOf = (source: string) => {
    const names: Array<string> = /import \{([^}]*)\} from '@codehyve\/easyui'/.exec(source)?.[1]?.match(/\w+/g) ?? [];
    return catalog.filter((entry) => names.includes(entry.name));
};

/** One block, large, with the parts it is made with. */
export function BlockPage() {
    const page = useLoaderData<EntryPage>();
    const { entry, about, guide, source } = page;
    const { before, after } = neighborsOf(entry.href);

    return (
        <>
            <title>{`${entry.name} · Easy UI`}</title>
            <meta name="description" content={about} />
            <main id="content" className="mx-auto flex w-full max-w-wide flex-1 flex-col gap-6 px-4 py-8 pb-24 md:px-6">
                <AppLink
                    href={`/blocks?group=${idOf(entry.group)}`}
                    className="flex items-center gap-1.5 self-start rounded-xs text-description text-ink-3 hover:text-ink"
                >
                    <ArrowLeftIcon aria-hidden strokeWidth={1.75} className="size-icon-sm" />
                    {entry.group}
                </AppLink>
                <PageHeader
                    title={entry.name}
                    description={about}
                    actions={[before, after].map(
                        (stop, index) =>
                            stop && (
                                <Button key={stop.href} variant="outline" size="icon" asChild>
                                    <AppLink
                                        href={stop.href}
                                        aria-label={`${index ? 'Next' : 'Previous'}: ${stop.name}`}
                                    >
                                        {index ? (
                                            <ArrowRightIcon aria-hidden strokeWidth={1.75} />
                                        ) : (
                                            <ArrowLeftIcon aria-hidden strokeWidth={1.75} />
                                        )}
                                    </AppLink>
                                </Button>
                            ),
                    )}
                />
                <BlockViewer key={entry.slug} {...page} isAlone />
                <div className="mt-4 grid gap-10 lg:grid-cols-2">
                    <Markdown>{guide}</Markdown>
                    <section aria-labelledby="made-with" className="flex flex-col gap-3">
                        <h2 id="made-with" className="text-section-title">
                            Made with
                        </h2>
                        <ul className="flex flex-wrap gap-2">
                            {partsOf(source).map((part) => (
                                <li key={part.slug}>
                                    <Button variant="outline" size="sm" asChild>
                                        <AppLink href={part.href}>{part.name}</AppLink>
                                    </Button>
                                </li>
                            ))}
                        </ul>
                    </section>
                </div>
            </main>
            <SiteEnd />
        </>
    );
}
