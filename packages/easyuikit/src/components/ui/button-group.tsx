import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link ButtonGroup}. */
const buttonGroupVariants = cva(
    'flex w-fit items-stretch [&>*]:focus-visible:relative [&>*]:focus-visible:z-(--z-raised) [&>[data-slot=input]]:flex-1',
    {
        variants: {
            orientation: {
                horizontal:
                    '[&>*:not(:first-child)]:rounded-l-none [&>*:not(:first-child)]:border-l-0 [&>*:not(:last-child)]:rounded-r-none',
                vertical:
                    'flex-col [&>*:not(:first-child)]:rounded-t-none [&>*:not(:first-child)]:border-t-0 [&>*:not(:last-child)]:rounded-b-none',
            },
        },
        defaultVariants: { orientation: 'horizontal' },
    },
);

/**
 * Joins related buttons (and inputs) into one control: shared edges, outer corners only. Best
 * with `outline` buttons; put a {@link ButtonGroupSeparator} between filled ones.
 */
function ButtonGroup({
    className,
    orientation = 'horizontal',
    ...props
}: React.ComponentProps<'div'> & VariantProps<typeof buttonGroupVariants>) {
    return (
        <div
            role="group"
            data-slot="button-group"
            data-orientation={orientation}
            className={cn(buttonGroupVariants({ orientation }), className)}
            {...props}
        />
    );
}

/** A thin divider between filled buttons in a {@link ButtonGroup}. */
function ButtonGroupSeparator({
    className,
    orientation = 'vertical',
    ...props
}: React.ComponentProps<'div'> & { orientation?: 'horizontal' | 'vertical' }) {
    return (
        <div
            role="separator"
            aria-orientation={orientation}
            data-slot="button-group-separator"
            className={cn('shrink-0 self-stretch bg-white/20', orientation === 'vertical' ? 'w-px' : 'h-px', className)}
            {...props}
        />
    );
}

/**
 * An action and the menu of its variants, built like a {@link ButtonGroup}: two buttons with one
 * outline, square inner corners and a thin line between them. Put the action `Button` in it, then
 * a `SplitButtonMenu` of the same `variant` and `size`. Each half has its own hover and focus.
 */
function SplitButton({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            role="group"
            data-slot="split-button"
            className={cn(
                buttonGroupVariants({ orientation: 'horizontal' }),
                // Filled halves have no border of their own, so the line is drawn on the second one.
                '[&>[data-variant=default]:not(:first-child)]:border-l [&>[data-variant=default]:not(:first-child)]:border-l-white/25',
                className,
            )}
            {...props}
        />
    );
}

/** A non-interactive label segment in a {@link ButtonGroup}, e.g. a prefix or a count. */
function ButtonGroupText({
    className,
    asChild = false,
    ...props
}: React.ComponentProps<'div'> & { asChild?: boolean }) {
    const Comp = asChild ? Slot.Root : 'div';
    return (
        <Comp
            data-slot="button-group-text"
            className={cn(
                "flex items-center gap-1.5 rounded-control border border-line bg-surface-sunken px-3 text-body text-ink-2 [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        />
    );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, SplitButton, buttonGroupVariants };

export type ButtonGroupProps = React.ComponentProps<typeof ButtonGroup>;
export type ButtonGroupSeparatorProps = React.ComponentProps<typeof ButtonGroupSeparator>;
export type ButtonGroupTextProps = React.ComponentProps<typeof ButtonGroupText>;
export type SplitButtonProps = React.ComponentProps<typeof SplitButton>;
