'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Tabs as TabsPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { plateRowClass, plateTabClass, useTabRow } from './tab-indicators.js';

type TabsVariant = 'pill' | 'underline' | 'plate';
type TabsSize = 'sm' | 'md';

const TabsListContext = React.createContext<{
    variant: TabsVariant;
    size: TabsSize;
}>({
    variant: 'pill',
    size: 'md',
});

/** Root of a set of views that share one place on the page. */
function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
    return <TabsPrimitive.Root data-slot="tabs" className={cn('flex flex-col gap-4', className)} {...props} />;
}

/** Which sliding indicator each list variant uses. */
const rowVariant = { pill: 'pill', underline: 'line', plate: 'plate' } as const;

/** Class variants for {@link TabsList}. */
const tabsListVariants = cva('flex w-fit max-w-full items-center overflow-x-auto [scrollbar-width:none]', {
    variants: {
        variant: {
            pill: 'relative scroll-fade-x gap-0.5 rounded-control bg-canvas-sunken p-0.5',
            // Padded by the ring's overhang so a focused end tab is not clipped; the hairline stays
            // aligned with the tabs.
            underline:
                'relative -mx-1.5 w-auto max-w-none scroll-fade-x gap-5 bg-[linear-gradient(var(--color-line),var(--color-line))] bg-[length:calc(100%-0.75rem)_1px] bg-[position:center_bottom] bg-no-repeat px-1.5 shadow-none',
            plate: plateRowClass,
        },
        size: { sm: '', md: '' },
    },
    compoundVariants: [
        { variant: 'pill', size: 'sm', className: 'h-7 pointer-coarse:h-11' },
        { variant: 'pill', size: 'md', className: 'h-8 pointer-coarse:h-11' },
        { variant: 'underline', size: 'sm', className: 'h-9' },
        { variant: 'underline', size: 'md', className: 'h-10 pointer-coarse:h-11' },
    ],
    defaultVariants: { variant: 'pill', size: 'md' },
});

/** Class variants for {@link TabsTrigger}; also used by {@link LinkTab}. */
const tabsTriggerVariants = cva(
    "inline-flex shrink-0 items-center justify-center gap-1.5 pointer-coarse:min-w-11 font-medium whitespace-nowrap text-ink-3 transition-[color,background-color,border-color,box-shadow] duration-fast ease-standard outline-none select-none hover:text-ink focus-visible:shadow-focus-inset disabled:pointer-events-none disabled:opacity-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[pointer-focus]:focus-visible:shadow-none data-[pointer-focus]:focus-visible:before:shadow-none data-[state=active]:text-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                pill: 'relative touch-target z-raised h-full rounded-sm px-2.5',
                underline:
                    'relative h-full before:pointer-events-none before:absolute before:-inset-x-1.5 before:inset-y-2 before:rounded-sm focus-visible:shadow-none focus-visible:before:shadow-focus-inset',
                plate: plateTabClass,
            },
            size: {
                sm: "text-description [&_svg:not([class*='size-'])]:size-3.5",
                md: 'text-body',
            },
        },
        compoundVariants: [{ variant: 'pill', size: 'sm', className: 'px-2' }],
        defaultVariants: { variant: 'pill', size: 'md' },
    },
);

/**
 * The row of tab triggers. `variant`: `pill` (a segmented plate), `underline` (a page tab row)
 * or `plate` (a grey plate behind the active tab that slides with the
 * bar; for record pages and side panels).
 */
function TabsList({
    className,
    variant = 'pill',
    size = 'md',
    children,
    ...props
}: React.ComponentProps<typeof TabsPrimitive.List> & VariantProps<typeof tabsListVariants>) {
    const value = React.useMemo(() => ({ variant: variant ?? 'pill', size: size ?? 'md' }), [variant, size]);
    const row = useTabRow(rowVariant[value.variant]);
    return (
        <TabsListContext.Provider value={value}>
            <TabsPrimitive.List
                ref={row.list as React.Ref<HTMLDivElement>}
                data-slot="tabs-list"
                data-variant={value.variant}
                data-size={value.size}
                className={cn(tabsListVariants({ variant: value.variant, size: value.size }), className)}
                {...props}
            >
                {row.before}
                {children}
                {row.after}
            </TabsPrimitive.List>
        </TabsListContext.Provider>
    );
}

/** One tab. Styled by its list's variant and size. */
function TabsTrigger({
    className,
    onPointerDown,
    onKeyDown,
    onBlur,
    ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
    const { variant, size } = React.useContext(TabsListContext);
    return (
        <TabsPrimitive.Trigger
            data-slot="tabs-trigger"
            className={cn(tabsTriggerVariants({ variant, size }), className)}
            // Radix focuses the tab from code on mousedown, which browsers may treat as keyboard focus
            // and ring. Mark a pointer press so the ring stays off until a key is pressed.
            onPointerDown={(event) => {
                event.currentTarget.dataset.pointerFocus = '';
                onPointerDown?.(event);
            }}
            onKeyDown={(event) => {
                delete event.currentTarget.dataset.pointerFocus;
                onKeyDown?.(event);
            }}
            onBlur={(event) => {
                delete event.currentTarget.dataset.pointerFocus;
                onBlur?.(event);
            }}
            {...props}
        />
    );
}

/** The panel for one tab. */
function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
    return (
        <TabsPrimitive.Content data-slot="tabs-content" className={cn('flex-1 outline-none', className)} {...props} />
    );
}

export {
    Tabs,
    TabsList,
    TabsTrigger,
    TabsContent,
    tabsListVariants,
    rowVariant as tabsRowVariant,
    tabsTriggerVariants,
};
export type { TabsVariant, TabsSize };

export type TabsProps = React.ComponentProps<typeof Tabs>;
export type TabsListProps = React.ComponentProps<typeof TabsList>;
export type TabsTriggerProps = React.ComponentProps<typeof TabsTrigger>;
export type TabsContentProps = React.ComponentProps<typeof TabsContent>;
