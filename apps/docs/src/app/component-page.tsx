import {
    AppLink,
    Button,
    CodeBlock,
    PageHeader,
    Section,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from 'easyuikit';
import { ExternalLinkIcon } from 'lucide-react';
import { Navigate, useLocation, useParams } from 'react-router';

import { catalog, type CatalogEntry } from '../catalog.ts';
import { findEntry, loadGuide, loadSource } from '../examples.ts';
import api from '../generated/api.json';
import { Markdown } from './markdown.tsx';
import { PreviewFrame } from './preview-frame.tsx';
import { useLoaded } from './use-loaded.ts';

interface ApiPart {
    name: string;
    props: Array<{ name: string; type: string; isOptional: boolean; about: string }>;
}

const parts = api as Record<string, Array<ApiPart>>;

/** The names an example imports from the package that have a page of their own. */
const partsOf = (source: string) => {
    const names: Array<string> = /import \{([^}]*)\} from 'easyuikit'/.exec(source)?.[1]?.match(/\w+/g) ?? [];
    return catalog.filter((entry) => names.includes(entry.name));
};

function Props({ part }: { part: ApiPart }) {
    return (
        <Section title={part.name}>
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
                            <TableCell className="max-w-80 align-top font-mono text-meta whitespace-normal">
                                {prop.type}
                            </TableCell>
                            <TableCell className="min-w-60 align-top whitespace-normal">{prop.about}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Section>
    );
}

function Entry({ entry }: { entry: CatalogEntry }) {
    const guide = useLoaded(entry.slug, loadGuide);
    const source = useLoaded(entry.slug, loadSource);
    // The guide opens with the name and one paragraph, which the heading of the page shows.
    const [, about = '', rest = ''] = guide?.match(/^# .+\n+([\s\S]+?)(?:\n\n([\s\S]*))?$/) ?? [];

    return (
        <>
            <title>{`${entry.name} · Easy UI Kit`}</title>
            <PageHeader
                title={entry.name}
                description={about.replaceAll('`', '').replaceAll('\n', ' ')}
                actions={
                    <Button variant="outline" asChild>
                        <a href={`/preview.html?example=${entry.slug}`} target="_blank" rel="noreferrer">
                            <ExternalLinkIcon aria-hidden strokeWidth={1.75} />
                            Open alone
                        </a>
                    </Button>
                }
            />
            <Tabs defaultValue="preview">
                <TabsList variant="pill">
                    <TabsTrigger value="preview">Preview</TabsTrigger>
                    <TabsTrigger value="code">Code</TabsTrigger>
                </TabsList>
                <TabsContent value="preview">
                    <div className="overflow-hidden rounded-card border border-line bg-surface shadow-2xs">
                        <PreviewFrame entry={entry} />
                    </div>
                </TabsContent>
                <TabsContent value="code">{source && <CodeBlock code={source.trimEnd()} />}</TabsContent>
            </Tabs>
            {rest && <Markdown>{rest}</Markdown>}
            {entry.section.slug === 'blocks' && source && (
                <Section title="Made with" card={false}>
                    <ul className="flex flex-wrap gap-2">
                        {partsOf(source).map((part) => (
                            <li key={part.slug}>
                                <Button variant="outline" size="sm" asChild>
                                    <AppLink href={part.href}>{part.name}</AppLink>
                                </Button>
                            </li>
                        ))}
                    </ul>
                </Section>
            )}
            {parts[entry.slug]?.map((part) => (
                <Props key={part.name} part={part} />
            ))}
        </>
    );
}

export function ComponentPage() {
    const entry = findEntry(useParams().slug);
    const { pathname } = useLocation();
    if (!entry) return <Navigate to="/" replace />;
    return pathname === entry.href ? <Entry key={entry.slug} entry={entry} /> : <Navigate to={entry.href} replace />;
}
