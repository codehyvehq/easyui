import * as React from 'react';
import { ArrowLeft } from 'lucide-react';

import { AppLink } from '../../lib/link.js';
import { activeItem } from '../../lib/navigation.js';
import type { NavItem } from '../../lib/navigation.js';
import { cn } from '../../lib/utils.js';
import { LinkTab, LinkTabs } from '../ui/link-tabs.js';

type PageHeaderProps = Omit<React.ComponentProps<'header'>, 'title'> & {
    /** The screen's heading. Matches its row in the navigation. */
    title: React.ReactNode;
    /** An `EntityTile` before the title: `2xl` with a description, `md` without one. */
    tile?: React.ReactNode;
    /** One line under the heading on what the screen is for. */
    description?: React.ReactNode;
    /** Controls at the end of the title row, such as the screen's primary button. */
    actions?: React.ReactNode;
    /** Content above the title, such as a breadcrumb. Use `back` for a back link. */
    eyebrow?: React.ReactNode;
    /** A record page's back link above the title, e.g. to the list it was opened from. */
    back?: { href: string; label: string };
    /** Beside the title, such as a record's status badge. */
    status?: React.ReactNode;
    /** One line of key facts under the title, in place of a description on record pages. */
    meta?: React.ReactNode;
    /** The page's tab row under the heading, a {@link PageTabs}. */
    tabs?: React.ReactNode;
    /** A segmented row of sub-views under the tabs, a {@link PageTabs} with `kind="views"`. */
    views?: React.ReactNode;
};

/**
 * The heading block a screen opens with: a page title, an optional one-line description under
 * it, and the screen's actions at the end of the row. No rule. A module page adds its
 * tab row; a record page adds a back link, its status, a line of key facts, tabs and sub-views.
 */
function PageHeader({
    className,
    title,
    tile,
    description,
    actions,
    eyebrow,
    back,
    status,
    meta,
    tabs,
    views,
    children,
    ...props
}: PageHeaderProps) {
    return (
        <header data-slot="page-header" className={cn('flex flex-col gap-3', className)} {...props}>
            {eyebrow ? <div data-slot="page-header-eyebrow">{eyebrow}</div> : null}
            {back ? (
                <AppLink
                    data-slot="page-header-back"
                    href={back.href}
                    className="inline-flex w-fit max-w-full items-center gap-1.5 rounded-control text-description text-ink-3 outline-none hover:text-ink focus-visible:shadow-focus pointer-coarse:min-h-11"
                >
                    <ArrowLeft className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="truncate">{back.label}</span>
                </AppLink>
            ) : null}
            <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
                {/* A long title breaks beside the actions, and does not push them below it. */}
                <div className={cn('min-w-0 sm:flex-[1_1_16rem]', tile && 'flex items-start gap-3.5')}>
                    {tile}
                    <div className="flex min-w-0 flex-col gap-1">
                        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1">
                            <h1
                                data-slot="page-header-title"
                                className="text-page-title wrap-anywhere text-balance text-ink"
                            >
                                {title}
                            </h1>
                            {status ? <div data-slot="page-header-status">{status}</div> : null}
                        </div>
                        {description ? (
                            <p
                                data-slot="page-header-description"
                                className="max-w-reading text-description text-pretty text-ink-3"
                            >
                                {description}
                            </p>
                        ) : null}
                        {meta ? (
                            <div
                                data-slot="page-header-meta"
                                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-description text-ink-3"
                            >
                                {meta}
                            </div>
                        ) : null}
                    </div>
                </div>
                {actions ? (
                    <div
                        data-slot="page-header-actions"
                        className="flex max-w-full shrink-0 flex-wrap items-center gap-2"
                    >
                        {actions}
                    </div>
                ) : null}
            </div>
            {children}
            {tabs ? (
                <div data-slot="page-header-tabs" className="mt-1">
                    {tabs}
                </div>
            ) : null}
            {views ? <div data-slot="page-header-views">{views}</div> : null}
        </header>
    );
}

type PageTabsProps = {
    /** The tabs (or sub-views), already filtered for the viewer. */
    items: ReadonlyArray<NavItem>;
    /** The current URL; the tab it fits best is active (a query string can pick one). */
    currentUrl: string;
    /** Names the row for screen readers, e.g. "Accounts" or "Project sections". */
    label: string;
    /** `tabs` is the underline row; `views` the smaller segmented row under it. */
    kind?: 'tabs' | 'views';
    className?: string;
};

/**
 * A page's tab row of links, each tab its own page: a module's tabs, a record's sections, or with
 * `kind="views"` a section's sub-views. Icons and waiting counts show when the items have them; the
 * row scrolls sideways when it runs out of room. Nothing is drawn for fewer than two items.
 */
function PageTabs({ items, currentUrl, label, kind = 'tabs', className }: PageTabsProps) {
    if (items.length < 2) return null;
    const current = activeItem(currentUrl, items)?.href;

    return (
        <LinkTabs
            aria-label={label}
            variant={kind === 'views' ? 'pill' : 'underline'}
            size={kind === 'views' ? 'sm' : 'md'}
            className={className}
        >
            {items.map((item) => (
                <LinkTab key={item.href} asChild active={item.href === current}>
                    <AppLink href={item.href}>
                        {item.icon ? <item.icon strokeWidth={1.75} aria-hidden="true" /> : null}
                        {item.label}
                        {item.badge ? (
                            <span className="rounded-full bg-canvas-sunken px-1.5 text-meta text-ink-2 tabular-nums">
                                {item.badge}
                            </span>
                        ) : null}
                    </AppLink>
                </LinkTab>
            ))}
        </LinkTabs>
    );
}

export { PageHeader, PageTabs };
export type { PageHeaderProps, PageTabsProps };
