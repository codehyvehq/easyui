import { Button, cn, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@codehyve/easyui';
import { ChevronDownIcon, ExternalLinkIcon } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { useLoaderData } from 'react-router';

import type { EntryPage } from '../examples.ts';
import api from '../generated/api.json';
import { Code } from './code.tsx';
import { DocsPage } from './docs-page.tsx';
import { headingsOf, idOf } from './headings.ts';
import { Markdown } from './markdown.tsx';
import { PreviewFrame } from './preview-frame.tsx';

interface ApiPart {
    name: string;
    props: Array<{ name: string; type: string; isOptional: boolean; about: string }>;
}

const parts = api as Record<string, Array<ApiPart> | undefined>;

/** The example over its code, which opens in place. */
function Example({ entry, source }: { entry: EntryPage['entry']; source: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const id = useId();
    return (
        <div className="overflow-hidden rounded-card border border-line bg-surface shadow-2xs">
            <div className="relative">
                <PreviewFrame entry={entry} />
            </div>
            <div id={id} className={cn('relative border-t border-line', !isOpen && 'max-h-28 overflow-hidden')}>
                <div inert={!isOpen}>
                    <Code code={source} className="rounded-none border-0" />
                </div>
                {!isOpen && (
                    <div aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent to-surface-sunken" />
                )}
            </div>
            <div className="flex justify-center gap-2 border-t border-line bg-surface-sunken py-2">
                <Button
                    variant="ghost"
                    size="sm"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <ChevronDownIcon
                        aria-hidden
                        strokeWidth={1.75}
                        className={cn('transition-transform duration-fast', isOpen && 'rotate-180')}
                    />
                    {isOpen ? 'Hide code' : 'View code'}
                </Button>
                <Button variant="ghost" size="sm" asChild>
                    <a href={`/preview.html?example=${entry.slug}`} target="_blank" rel="noreferrer">
                        <ExternalLinkIcon aria-hidden strokeWidth={1.75} />
                        Open alone
                    </a>
                </Button>
            </div>
        </div>
    );
}

function Props({ part }: { part: ApiPart }) {
    return (
        <section className="flex flex-col gap-3">
            <h3 id={`props-${idOf(part.name)}`} className="font-mono text-description text-ink">
                {part.name}
            </h3>
            <div className="overflow-hidden rounded-card border border-line bg-surface shadow-2xs">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Prop</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>What it does</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {part.props.map((prop) => (
                            <TableRow key={prop.name}>
                                <TableCell className="align-top font-mono text-meta text-ink">
                                    {prop.name}
                                    {prop.isOptional ? '?' : ''}
                                </TableCell>
                                <TableCell className="max-w-72 align-top font-mono text-meta whitespace-normal">
                                    {prop.type}
                                </TableCell>
                                <TableCell className="min-w-60 align-top whitespace-normal">{prop.about}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </section>
    );
}

function Entry({ entry, about, guide, source }: EntryPage) {
    const own = parts[entry.slug];
    const names = own?.map(({ name }) => name) ?? [];
    const headings = useMemo(() => {
        const props = parts[entry.slug] ?? [];
        return [
            { id: 'example', text: 'Example' },
            ...(props.length > 0 ? [{ id: 'import', text: 'Import' }] : []),
            ...headingsOf(guide),
            ...(props.length > 0 ? [{ id: 'props', text: 'Props' }] : []),
            ...props.map(({ name }) => ({ id: `props-${idOf(name)}`, text: name, isPart: true })),
        ];
    }, [entry.slug, guide]);

    return (
        <DocsPage
            href={entry.href}
            title={entry.name}
            description={about}
            text={`# ${entry.name}\n\n${about}\n\n${guide}\n\n## Example\n\n\`\`\`tsx\n${source}\n\`\`\`\n`}
            headings={headings}
        >
            <section id="example" aria-label="Example">
                <Example entry={entry} source={source} />
            </section>
            {names.length > 0 && (
                <section className="flex flex-col gap-3">
                    <h2 id="import" className="text-section-title">
                        Import
                    </h2>
                    <Code
                        code={
                            names.length > 3
                                ? `import {\n${names.map((name) => `  ${name},\n`).join('')}} from '@codehyve/easyui';`
                                : `import { ${names.join(', ')} } from '@codehyve/easyui';`
                        }
                    />
                </section>
            )}
            {guide && <Markdown>{guide}</Markdown>}
            {own && own.length > 0 && (
                <div className="flex flex-col gap-6">
                    <h2 id="props" className="text-section-title">
                        Props
                    </h2>
                    {own.map((part) => (
                        <Props key={part.name} part={part} />
                    ))}
                </div>
            )}
        </DocsPage>
    );
}

export function ComponentPage() {
    const page = useLoaderData<EntryPage>();
    return <Entry key={page.entry.slug} {...page} />;
}
