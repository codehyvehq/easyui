import { AppLink, Button, cn, CopyButton, PageHeader, Tooltip, TooltipContent, TooltipTrigger } from '@codehyve/easyui';
import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import { neighborsOf, type Stop } from './docs-nav.ts';
import { type Heading, useCurrentHeading } from './headings.ts';

function StepButton({ to, isNext }: { to?: Stop; isNext?: boolean }) {
    const Icon = isNext ? ArrowRightIcon : ArrowLeftIcon;
    if (!to) return null;
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button variant="outline" size="icon" asChild>
                    <AppLink href={to.href} aria-label={`${isNext ? 'Next' : 'Previous'}: ${to.name}`}>
                        <Icon aria-hidden strokeWidth={1.75} />
                    </AppLink>
                </Button>
            </TooltipTrigger>
            <TooltipContent>{to.name}</TooltipContent>
        </Tooltip>
    );
}

function StepCard({ to, isNext }: { to?: Stop; isNext?: boolean }) {
    if (!to) return <span />;
    return (
        <AppLink
            href={to.href}
            className={cn(
                'flex min-w-0 flex-col gap-0.5 rounded-card border border-line bg-surface px-4 py-3 shadow-2xs transition-[box-shadow,border-color] duration-base ease-standard hover:border-line-strong hover:shadow-md',
                isNext && 'text-right',
            )}
        >
            <span className="text-meta text-ink-3">{isNext ? 'Next' : 'Previous'}</span>
            <span className="truncate font-medium text-ink">{to.name}</span>
        </AppLink>
    );
}

function Contents({ headings }: { headings: ReadonlyArray<Heading> }) {
    const current = useCurrentHeading(headings);
    return (
        <nav
            aria-label="On this page"
            className="sticky top-14 hidden max-h-[calc(100dvh-3.5rem)] w-52 flex-none self-start overflow-y-auto py-8 xl:block"
        >
            <h2 className="mb-2 text-meta text-ink-3">On this page</h2>
            <ul className="flex flex-col gap-1.5">
                {headings.map(({ id, text, isPart }) => (
                    <li key={id} className={cn(isPart && 'pl-3')}>
                        <a
                            href={`#${id}`}
                            aria-current={id === current ? 'true' : undefined}
                            className="block truncate text-description text-ink-3 transition-colors duration-fast ease-standard hover:text-ink aria-[current=true]:text-ink"
                        >
                            {text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

interface DocsPageProps {
    href: string;
    title: string;
    description: string;
    /** The page as Markdown, to copy. */
    text: string;
    headings: ReadonlyArray<Heading>;
    children: ReactNode;
}

/** One page of the docs: its title, what it says, what is on it and where to go next. */
export function DocsPage({ href, title, description, text, headings, children }: DocsPageProps) {
    const { before, after } = neighborsOf(href);
    return (
        <div className="flex justify-between gap-10">
            <title>{`${title} · Easy UI`}</title>
            <meta name="description" content={description} />
            <div className="mx-auto flex w-full max-w-[760px] min-w-0 flex-col gap-8">
                <PageHeader
                    title={title}
                    description={description}
                    actions={
                        <>
                            <CopyButton value={text} variant="outline" size="md">
                                Copy page
                            </CopyButton>
                            <StepButton to={before} />
                            <StepButton to={after} isNext />
                        </>
                    }
                />
                {children}
                <div className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-6">
                    <StepCard to={before} />
                    <StepCard to={after} isNext />
                </div>
            </div>
            <div className="-my-8 hidden xl:block">
                <Contents headings={headings} />
            </div>
        </div>
    );
}
