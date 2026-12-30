'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { LoadMore } from './load-more.js';
import type { LoadMoreProps } from './load-more.js';

type ListVariant = 'grouped' | 'separate';
type ListSize = 'xs' | 'sm' | 'md' | 'lg';

const ListContext = React.createContext<{
    variant: ListVariant;
    size: ListSize;
}>({
    variant: 'grouped',
    size: 'md',
});

/** Class variants for {@link List}. Separate cards space out with the row size. */
const listVariants = cva('flex flex-col', {
    variants: {
        variant: {
            grouped: 'divide-y divide-line-2',
            separate: '',
        },
        size: { xs: '', sm: '', md: '', lg: '' },
    },
    compoundVariants: [
        { variant: 'separate', size: 'xs', className: 'gap-1' },
        { variant: 'separate', size: 'sm', className: 'gap-1.5' },
        { variant: 'separate', size: 'md', className: 'gap-2' },
        { variant: 'separate', size: 'lg', className: 'gap-3' },
    ],
    defaultVariants: { variant: 'grouped', size: 'md' },
});

type ListProps = React.ComponentProps<'ul'> & {
    /**
     * `grouped` (default): rows share one container, divided by a subtle line. Place it inside a
     * card. `separate`: every row is its own card, spaced apart. Place it on the page.
     */
    variant?: ListVariant;
    /** Row density for every item: `xs`, `sm`, `md` (default) or `lg`. An item's own `size` wins. */
    size?: ListSize;
};

/** Rows of items, grouped in one card or as separate cards. */
function List({ className, variant = 'grouped', size = 'md', ...props }: ListProps) {
    const value = React.useMemo(() => ({ variant, size }), [variant, size]);
    return (
        <ListContext.Provider value={value}>
            <ul
                data-slot="list"
                data-variant={variant}
                data-size={size}
                role="list"
                className={cn(listVariants({ variant, size }), className)}
                {...props}
            />
        </ListContext.Provider>
    );
}

/** Class variants for {@link ListItem}'s row. */
const listItemVariants = cva('group/list-item flex w-full min-w-0 items-center text-left text-body outline-none', {
    variants: {
        size: {
            xs: 'min-h-9 gap-2 px-4 py-1.5',
            sm: 'min-h-11 gap-3 px-4 py-2',
            md: 'min-h-15 gap-3 px-4 py-2.5',
            lg: 'min-h-18 gap-4 px-4 py-3.5',
        },
        variant: {
            grouped: '',
            separate: 'rounded-card border border-line bg-surface shadow-2xs',
        },
        interactive: {
            true: 'cursor-pointer transition-colors duration-fast ease-standard hover:bg-hover-subtle focus-visible:bg-hover-subtle focus-visible:shadow-[inset_0_0_0_2px_var(--color-ring)] aria-[current=page]:bg-selected data-[state=open]:bg-hover-subtle',
            false: '',
        },
    },
    compoundVariants: [
        {
            variant: 'separate',
            interactive: true,
            className: 'hover:border-line-strong',
        },
    ],
    defaultVariants: {
        size: 'md',
        variant: 'grouped',
        interactive: false,
    },
});

type ListItemProps = React.ComponentProps<'li'> &
    Pick<VariantProps<typeof listItemVariants>, 'size'> & {
        /**
         * Render the child (a link or button) as the row, keeping the `<li>` around it.
         * The row then gets hover and focus states.
         */
        asChild?: boolean;
    };

/** One row with leading, content and trailing slots. With `asChild` the child element is the row. */
function ListItem({ className, size, asChild = false, children, ...props }: ListItemProps) {
    const list = React.useContext(ListContext);
    const variant = list.variant;
    const resolved = size ?? list.size;
    if (asChild) {
        return (
            <li data-slot="list-item" className="flex" {...props}>
                <Slot.Root
                    data-slot="list-item-row"
                    data-size={resolved}
                    className={cn(listItemVariants({ size: resolved, variant, interactive: true }), className)}
                >
                    {children}
                </Slot.Root>
            </li>
        );
    }
    return (
        <li
            data-slot="list-item"
            data-size={resolved}
            className={cn(listItemVariants({ size: resolved, variant, interactive: false }), className)}
            {...props}
        >
            {children}
        </li>
    );
}

/** The leading slot: an icon, avatar or logo. Icons sit in tertiary ink. */
function ListItemLeading({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="list-item-leading"
            className={cn("flex shrink-0 items-center text-ink-3 [&_svg:not([class*='size-'])]:size-4", className)}
            {...props}
        />
    );
}

/** Title and description, stacked. Truncates instead of wrapping. */
function ListItemContent({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="list-item-content" className={cn('flex min-w-0 flex-1 flex-col', className)} {...props} />;
}

/** The row's name. */
function ListItemTitle({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="list-item-title"
            className={cn(
                'truncate text-body font-medium text-ink group-data-[size=lg]/list-item:text-body-lg group-data-[size=xs]/list-item:text-description',
                className,
            )}
            {...props}
        />
    );
}

/** One line of secondary detail. */
function ListItemDescription({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="list-item-description"
            className={cn('truncate text-description text-ink-3 group-data-[size=xs]/list-item:text-meta', className)}
            {...props}
        />
    );
}

/** The trailing slot: meta text, a badge, a switch or a row menu. */
function ListItemTrailing({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="list-item-trailing"
            className={cn(
                'ml-auto flex shrink-0 items-center gap-2 text-description text-ink-3 group-data-[size=xs]/list-item:text-meta',
                className,
            )}
            {...props}
        />
    );
}

type ListLoadMoreProps = Omit<LoadMoreProps, keyof React.ComponentProps<'div'>> & {
    className?: string;
};

/**
 * The last row of a list that loads in batches: {@link LoadMore} as a list row. It takes the
 * grouped divider, or sits bare under separate cards. Render it after the last
 * {@link ListItem}. For infinite scroll in a fixed area, cap a wrapper around the list
 * (`max-h-96 overflow-y-auto`).
 */
function ListLoadMore({ className, ...props }: ListLoadMoreProps) {
    if (!props.hasMore && !props.end) return null;
    return (
        <li data-slot="list-load-more" role="none" className={className}>
            <LoadMore {...props} />
        </li>
    );
}

export {
    List,
    ListItem,
    ListItemLeading,
    ListItemContent,
    ListItemTitle,
    ListItemDescription,
    ListItemTrailing,
    ListLoadMore,
    listItemVariants,
    listVariants,
};
export type { ListItemProps, ListLoadMoreProps, ListProps, ListSize, ListVariant };

export type ListItemLeadingProps = React.ComponentProps<typeof ListItemLeading>;
export type ListItemContentProps = React.ComponentProps<typeof ListItemContent>;
export type ListItemTitleProps = React.ComponentProps<typeof ListItemTitle>;
export type ListItemDescriptionProps = React.ComponentProps<typeof ListItemDescription>;
export type ListItemTrailingProps = React.ComponentProps<typeof ListItemTrailing>;
