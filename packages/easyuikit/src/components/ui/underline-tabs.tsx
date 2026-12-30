'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Slot, Tabs as TabsPrimitive } from 'radix-ui';

import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { TabCount, plateTabClass, useTabRow } from './tab-indicators.js';

type UnderlineVariant = 'line' | 'plate';

const VariantContext = React.createContext<UnderlineVariant>('line');

/** Class variants for the tab row. */
const underlineListVariants = cva(
    'relative flex w-full max-w-full scroll-fade-x [scrollbar-width:none] items-center overflow-x-auto shadow-[inset_0_-1px_0_0_var(--color-line)]',
    {
        variants: {
            variant: {
                // Padded by the ring's overhang so a focused end tab is not clipped.
                line: '-mx-1.5 w-auto max-w-none gap-5 bg-[linear-gradient(var(--color-line),var(--color-line))] bg-[length:calc(100%-0.75rem)_1px] bg-[position:center_bottom] bg-no-repeat px-1.5 shadow-none',
                plate: 'h-12 gap-1',
            },
        },
        defaultVariants: { variant: 'line' },
    },
);

/** Class variants for one tab or link. */
const underlineTabVariants = cva(
    "relative inline-flex shrink-0 items-center justify-center gap-1.5 pointer-coarse:min-w-11 text-body font-medium whitespace-nowrap text-ink-3 transition-colors duration-fast ease-standard outline-none select-none hover:text-ink focus-visible:rounded-xs focus-visible:shadow-focus-inset disabled:pointer-events-none disabled:opacity-50 aria-[current=page]:text-ink data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[state=active]:text-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                line: 'relative h-10 pointer-coarse:h-11 before:pointer-events-none before:absolute before:-inset-x-1.5 before:inset-y-2 before:rounded-sm focus-visible:rounded-none focus-visible:shadow-none focus-visible:before:shadow-focus-inset',
                // The tab spans the row so the bar lands at its foot.
                plate: plateTabClass,
            },
        },
        defaultVariants: { variant: 'line' },
    },
);

/** Root of an underline tab set: views that share one place on the page. */
function UnderlineTabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
    return (
        <TabsPrimitive.Root data-slot="underline-tabs" className={cn('flex flex-col gap-6', className)} {...props} />
    );
}

type UnderlineTabsListProps = React.ComponentProps<typeof TabsPrimitive.List> &
    VariantProps<typeof underlineListVariants>;

/**
 * The tab row. A hairline runs under it and a bar slides to the active tab. `variant="plate"`
 * adds a grey plate behind the active tab that slides with the bar, sitting clear of it; use it
 * for record pages and side panels.
 */
function UnderlineTabsList({ className, variant = 'line', children, ...props }: UnderlineTabsListProps) {
    const v = variant ?? 'line';
    const { list, before, after } = useTabRow(v);
    return (
        <VariantContext.Provider value={v}>
            <TabsPrimitive.List
                ref={list as React.Ref<HTMLDivElement>}
                data-slot="underline-tabs-list"
                data-variant={v}
                className={cn(underlineListVariants({ variant: v }), className)}
                {...props}
            >
                {before}
                {children}
                {after}
            </TabsPrimitive.List>
        </VariantContext.Provider>
    );
}

/** One tab in an {@link UnderlineTabsList}. */
function UnderlineTabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
    const variant = React.useContext(VariantContext);
    return (
        <TabsPrimitive.Trigger
            data-slot="underline-tabs-trigger"
            className={cn(underlineTabVariants({ variant }), className)}
            {...props}
        />
    );
}

/** The panel for one tab. */
function UnderlineTabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
    return (
        <TabsPrimitive.Content
            data-slot="underline-tabs-content"
            className={cn('flex-1 outline-none', className)}
            {...props}
        />
    );
}

type UnderlineNavProps = React.ComponentProps<'nav'> & VariantProps<typeof underlineListVariants>;

/**
 * The link version: a `<nav>` where each tab is its own page. The bar follows the link with
 * `aria-current="page"`. Same `variant`s as {@link UnderlineTabsList}. Give it an `aria-label`.
 */
function UnderlineNav({ className, variant = 'line', children, ...props }: UnderlineNavProps) {
    const v = variant ?? 'line';
    const { list, before, after } = useTabRow(v);
    return (
        <VariantContext.Provider value={v}>
            <nav
                ref={list}
                data-slot="underline-nav"
                data-variant={v}
                className={cn(underlineListVariants({ variant: v }), className)}
                {...props}
            >
                {before}
                {children}
                {after}
            </nav>
        </VariantContext.Provider>
    );
}

type UnderlineNavLinkProps = React.ComponentProps<'a'> & {
    /** This link is the current page. Sets `aria-current="page"`. */
    active?: boolean;
    /** Style another element instead of the link of `LinkProvider`. */
    asChild?: boolean;
};

/** One link in an {@link UnderlineNav}. Pass `active` for the current page. */
function UnderlineNavLink({ className, active = false, asChild = false, ...props }: UnderlineNavLinkProps) {
    const variant = React.useContext(VariantContext);
    const Comp = asChild ? Slot.Root : AppLink;
    return (
        <Comp
            data-slot="underline-nav-link"
            aria-current={active ? 'page' : undefined}
            className={cn(underlineTabVariants({ variant }), className)}
            {...props}
        />
    );
}

/** A count after a tab label, e.g. the number of open tasks. */
const UnderlineTabsCount = TabCount;

export {
    UnderlineTabs,
    UnderlineTabsList,
    UnderlineTabsTrigger,
    UnderlineTabsContent,
    UnderlineTabsCount,
    UnderlineNav,
    UnderlineNavLink,
    underlineListVariants,
    underlineTabVariants,
};
export type { UnderlineTabsListProps, UnderlineNavProps, UnderlineNavLinkProps, UnderlineVariant };

export type UnderlineTabsProps = React.ComponentProps<typeof UnderlineTabs>;
export type UnderlineTabsTriggerProps = React.ComponentProps<typeof UnderlineTabsTrigger>;
export type UnderlineTabsContentProps = React.ComponentProps<typeof UnderlineTabsContent>;
export type UnderlineTabsCountProps = React.ComponentProps<typeof UnderlineTabsCount>;
