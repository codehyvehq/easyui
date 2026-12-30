'use client';

import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { useTabRow } from './tab-indicators.js';
import { tabsListVariants, tabsRowVariant, tabsTriggerVariants } from './tabs.js';
import type { TabsSize, TabsVariant } from './tabs.js';

const LinkTabsContext = React.createContext<{
    variant: TabsVariant;
    size: TabsSize;
}>({
    variant: 'underline',
    size: 'md',
});

/**
 * A tab row whose tabs are separate pages (each has its own URL). Looks like {@link TabsList}
 * but renders a `<nav>` of links. Defaults to the `underline` variant; `plate` adds the grey plate
 * and sliding bar. Give it an `aria-label`.
 */
function LinkTabs({
    className,
    variant = 'underline',
    size = 'md',
    children,
    ...props
}: React.ComponentProps<'nav'> & VariantProps<typeof tabsListVariants>) {
    const value = React.useMemo(() => ({ variant: variant ?? 'underline', size: size ?? 'md' }), [variant, size]);
    const row = useTabRow(tabsRowVariant[value.variant]);
    return (
        <LinkTabsContext.Provider value={value}>
            <nav
                ref={row.list}
                data-slot="link-tabs"
                data-variant={value.variant}
                className={cn(tabsListVariants({ variant: value.variant, size: value.size }), className)}
                {...props}
            >
                {row.before}
                {children}
                {row.after}
            </nav>
        </LinkTabsContext.Provider>
    );
}

type LinkTabProps = React.ComponentProps<'a'> & {
    /** This tab is the current page. Sets `aria-current="page"`. */
    active?: boolean;
    /** Style another element instead of the link of `LinkProvider`. */
    asChild?: boolean;
};

/** One link in a {@link LinkTabs} row. Pass `active` for the current page. */
function LinkTab({ className, active = false, asChild = false, ...props }: LinkTabProps) {
    const { variant, size } = React.useContext(LinkTabsContext);
    const Comp = asChild ? Slot.Root : AppLink;
    return (
        <Comp
            data-slot="link-tab"
            data-state={active ? 'active' : 'inactive'}
            aria-current={active ? 'page' : undefined}
            className={cn(tabsTriggerVariants({ variant, size }), className)}
            {...props}
        />
    );
}

export { LinkTabs, LinkTab };
export type { LinkTabProps };

export type LinkTabsProps = React.ComponentProps<typeof LinkTabs>;
