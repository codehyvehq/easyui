'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { Select as SelectPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { controlFrame, controlHeights, controlPadding, controlStates } from './control.js';
import { LoadMore } from './load-more.js';
import type { LoadMoreProps } from './load-more.js';
import { Spinner } from './spinner.js';

/**
 * Field-shaped trigger classes shared by every closed picker: {@link SelectTrigger}, native
 * select, combobox, multi-select, date picker and time input.
 */
const selectTriggerVariants = cva(
    [
        controlFrame,
        controlStates,
        "flex w-full min-w-0 items-center justify-between gap-2 text-left whitespace-nowrap data-[placeholder]:text-ink-3 data-[state=open]:border-ring data-[state=open]:shadow-focus-field [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3",
    ],
    {
        variants: {
            size: {
                sm: `${controlHeights.sm} ${controlPadding.sm}`,
                md: `${controlHeights.md} ${controlPadding.md}`,
                lg: `${controlHeights.lg} ${controlPadding.lg}`,
                xl: `${controlHeights.xl} ${controlPadding.xl}`,
            },
        },
        defaultVariants: { size: 'md' },
    },
);

/** Root of a single-choice dropdown. Same API as Radix Select. */
function Select({ ...props }: React.ComponentProps<typeof SelectPrimitive.Root>) {
    return <SelectPrimitive.Root data-slot="select" {...props} />;
}

/** Groups items under a {@link SelectLabel}. */
function SelectGroup({ ...props }: React.ComponentProps<typeof SelectPrimitive.Group>) {
    return <SelectPrimitive.Group data-slot="select-group" {...props} />;
}

/** Shows the chosen item's text, or `placeholder` when nothing is chosen. */
function SelectValue({ ...props }: React.ComponentProps<typeof SelectPrimitive.Value>) {
    return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

type SelectTriggerProps = React.ComponentProps<typeof SelectPrimitive.Trigger> &
    VariantProps<typeof selectTriggerVariants>;

/** The closed, field-shaped button. Sizes `sm` (28px), `md` (32px), `lg` (36px), `xl` (40px). */
function SelectTrigger({ className, size = 'md', children, ...props }: SelectTriggerProps) {
    return (
        <SelectPrimitive.Trigger
            data-slot="select-trigger"
            data-size={size}
            className={cn(
                selectTriggerVariants({ size }),
                '*:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2',
                className,
            )}
            {...props}
        >
            {children}
            <SelectPrimitive.Icon asChild>
                <ChevronDownIcon strokeWidth={1.75} />
            </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
    );
}

/** The listbox panel. Defaults to `position="popper"`, matching the trigger's width. */
function SelectContent({
    className,
    children,
    position = 'popper',
    sideOffset = 6,
    ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
    return (
        <SelectPrimitive.Portal>
            <SelectPrimitive.Content
                data-slot="select-content"
                position={position}
                sideOffset={position === 'popper' ? sideOffset : undefined}
                className={cn(
                    'relative z-(--z-popover) max-h-(--radix-select-content-available-height) min-w-32 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover text-body text-popover-foreground shadow-popover data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    position === 'popper' && 'w-full min-w-(--radix-select-trigger-width)',
                    className,
                )}
                {...props}
            >
                <SelectScrollUpButton />
                <SelectPrimitive.Viewport
                    className={cn(
                        'p-1',
                        position === 'popper' &&
                            'h-(--radix-select-trigger-height) w-full min-w-(--radix-select-trigger-width) scroll-my-1',
                    )}
                >
                    {children}
                </SelectPrimitive.Viewport>
                <SelectScrollDownButton />
            </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
    );
}

/** A small heading above a {@link SelectGroup}'s items. */
function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
    return (
        <SelectPrimitive.Label
            data-slot="select-label"
            className={cn('px-2 pt-1.5 pb-1 text-meta font-medium text-ink-3', className)}
            {...props}
        />
    );
}

/** One option. The check shows on the chosen item. */
function SelectItem({ className, children, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
    return (
        <SelectPrimitive.Item
            data-slot="select-item"
            className={cn(
                "relative flex h-8 w-full cursor-pointer items-center gap-2 rounded-md pr-8 pl-2 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
                className,
            )}
            {...props}
        >
            <span className="absolute right-2 flex size-4 items-center justify-center">
                <SelectPrimitive.ItemIndicator>
                    <CheckIcon strokeWidth={2} className="text-ink" />
                </SelectPrimitive.ItemIndicator>
            </span>
            <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        </SelectPrimitive.Item>
    );
}

/** A hairline between groups. */
function SelectSeparator({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Separator>) {
    return (
        <SelectPrimitive.Separator
            data-slot="select-separator"
            className={cn('pointer-events-none -mx-1 my-1 h-px bg-line-2', className)}
            {...props}
        />
    );
}

/** Scroll affordance shown when the list overflows upwards. */
function SelectScrollUpButton({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
    return (
        <SelectPrimitive.ScrollUpButton
            data-slot="select-scroll-up-button"
            className={cn('flex cursor-default items-center justify-center py-1 text-ink-3', className)}
            {...props}
        >
            <ChevronUpIcon className="size-4" strokeWidth={1.75} />
        </SelectPrimitive.ScrollUpButton>
    );
}

/** Scroll affordance shown when the list overflows downwards. */
function SelectScrollDownButton({
    className,
    ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
    return (
        <SelectPrimitive.ScrollDownButton
            data-slot="select-scroll-down-button"
            className={cn('flex cursor-default items-center justify-center py-1 text-ink-3', className)}
            {...props}
        >
            <ChevronDownIcon className="size-4" strokeWidth={1.75} />
        </SelectPrimitive.ScrollDownButton>
    );
}

/**
 * A status row in place of the items while they load from an API, or when there are none:
 * a spinner and "Loading…" by default.
 */
function SelectLoading({ className, children, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="select-loading"
            role="status"
            className={cn('flex items-center justify-center gap-2 px-3 py-5 text-description text-ink-3', className)}
            {...props}
        >
            <Spinner className="size-3.5" label="" aria-hidden />
            {children ?? 'Loading…'}
        </div>
    );
}

/**
 * Infinite scroll at the end of the items: loads the next page as the list nears its end, with
 * a spinner while it runs and Retry on `error`. Takes {@link LoadMore}'s props.
 */
function SelectLoadMore(props: Omit<LoadMoreProps, 'mode' | 'size'>) {
    return <LoadMore size="sm" mode="auto" {...props} />;
}

export {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectLoadMore,
    SelectLoading,
    SelectScrollDownButton,
    SelectScrollUpButton,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
    selectTriggerVariants,
};
export type { SelectTriggerProps };

export type SelectProps = React.ComponentProps<typeof Select>;
export type SelectContentProps = React.ComponentProps<typeof SelectContent>;
export type SelectGroupProps = React.ComponentProps<typeof SelectGroup>;
export type SelectItemProps = React.ComponentProps<typeof SelectItem>;
export type SelectLabelProps = React.ComponentProps<typeof SelectLabel>;
export type SelectLoadMoreProps = React.ComponentProps<typeof SelectLoadMore>;
export type SelectLoadingProps = React.ComponentProps<typeof SelectLoading>;
export type SelectScrollDownButtonProps = React.ComponentProps<typeof SelectScrollDownButton>;
export type SelectScrollUpButtonProps = React.ComponentProps<typeof SelectScrollUpButton>;
export type SelectSeparatorProps = React.ComponentProps<typeof SelectSeparator>;
export type SelectValueProps = React.ComponentProps<typeof SelectValue>;
