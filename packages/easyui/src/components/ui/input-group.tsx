'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';
import { controlFrame, controlHeights } from './control.js';
import { Button } from './button.js';

/** Class variants for {@link InputGroup}. */
const inputGroupVariants = cva(
    [
        controlFrame,
        'group/input-group relative flex w-full min-w-0 items-center not-has-[[data-slot=input-group-control]:disabled]:hover:border-ink-4',
        // Focus, invalid and disabled follow the control inside.
        'has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:shadow-focus-field',
        'has-[[data-slot=input-group-control][aria-invalid=true]]:border-danger has-[[data-slot=input-group-control][aria-invalid=true]:focus-visible]:border-danger has-[[data-slot=input-group-control][aria-invalid=true]:focus-visible]:shadow-focus-danger',
        'has-[[data-slot=input-group-control]:disabled]:cursor-not-allowed has-[[data-slot=input-group-control]:disabled]:bg-surface-sunken has-[[data-slot=input-group-control]:disabled]:border-line has-[[data-slot=input-group-control]:disabled]:shadow-none',
        'has-[[data-slot=input-group-control]:read-only:not(:disabled)]:bg-surface-sunken has-[[data-slot=input-group-control]:read-only:not(:disabled)]:shadow-none',
        // Tighten the control's padding on the side an addon sits.
        'has-[>[data-align=inline-start]]:[&>[data-slot=input-group-control]]:pl-1.5',
        'has-[>[data-align=inline-end]]:[&>[data-slot=input-group-control]]:pr-1.5',
    ],
    {
        variants: {
            size: controlHeights,
        },
        defaultVariants: { size: 'md' },
    },
);

type InputGroupProps = React.ComponentProps<'div'> & VariantProps<typeof inputGroupVariants>;

/**
 * A field with addons inside its border: icons, text such as `https://`, or small buttons. Put
 * one {@link InputGroupInput} in it and any number of {@link InputGroupAddon}s.
 */
function InputGroup({ className, size = 'md', ...props }: InputGroupProps) {
    return (
        <div
            role="group"
            data-slot="input-group"
            data-size={size}
            className={cn(inputGroupVariants({ size }), className)}
            {...props}
        />
    );
}

/** Class variants for {@link InputGroupAddon}. */
const inputGroupAddonVariants = cva(
    "flex h-full shrink-0 cursor-text items-center gap-1.5 text-ink-3 select-none group-has-[[data-slot=input-group-control]:disabled]/input-group:cursor-not-allowed [&>svg:not([class*='size-'])]:size-4",
    {
        variants: {
            align: {
                'inline-start':
                    'order-first pl-2.5 group-data-[size=lg]/input-group:pl-3 group-data-[size=sm]/input-group:pl-2 group-data-[size=xl]/input-group:pl-3 has-[>button]:pl-1! has-[>kbd]:pl-1.5!',
                'inline-end':
                    'order-last pr-2.5 group-data-[size=lg]/input-group:pr-3 group-data-[size=sm]/input-group:pr-2 group-data-[size=xl]/input-group:pr-3 has-[>button]:pr-1! has-[>kbd]:pr-1.5!',
            },
        },
        defaultVariants: { align: 'inline-start' },
    },
);

/** Content at the start or end of an {@link InputGroup}. Clicking it focuses the input. */
function InputGroupAddon({
    className,
    align = 'inline-start',
    onMouseDown,
    ...props
}: React.ComponentProps<'div'> & VariantProps<typeof inputGroupAddonVariants>) {
    return (
        <div
            data-slot="input-group-addon"
            data-align={align}
            className={cn(inputGroupAddonVariants({ align }), className)}
            onMouseDown={(event) => {
                onMouseDown?.(event);
                if (event.defaultPrevented) return;
                if ((event.target as HTMLElement).closest('button, a, input')) return;
                const control = event.currentTarget.parentElement?.querySelector<HTMLElement>(
                    '[data-slot=input-group-control]',
                );
                if (control) {
                    event.preventDefault();
                    control.focus();
                }
            }}
            {...props}
        />
    );
}

/** Plain text inside an addon, such as a unit, currency or URL prefix. */
function InputGroupText({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            data-slot="input-group-text"
            className={cn("text-ink-3 [&_svg:not([class*='size-'])]:size-4", className)}
            {...props}
        />
    );
}

/** A small button inside an addon. Defaults to a ghost `icon-xs` button. */
function InputGroupButton({
    variant = 'ghost',
    size = 'icon-xs',
    type = 'button',
    className,
    ...props
}: React.ComponentProps<typeof Button>) {
    return (
        <Button
            data-slot="input-group-button"
            variant={variant}
            size={size}
            type={type}
            className={cn('text-ink-3', className)}
            {...props}
        />
    );
}

/** The text input of an {@link InputGroup}. The group draws the border and focus ring. */
function InputGroupInput({ className, type = 'text', ...props }: Omit<React.ComponentProps<'input'>, 'size'>) {
    return (
        <input
            type={type}
            data-slot="input-group-control"
            className={cn(
                'h-full w-full min-w-0 flex-1 rounded-control bg-transparent px-2.5 text-[length:inherit] text-ink outline-none group-data-[size=lg]/input-group:px-3 group-data-[size=xl]/input-group:px-3 group-data-[size=sm]/input-group:px-2 selection:bg-selection placeholder:text-ink-3 disabled:cursor-not-allowed disabled:text-ink-3',
                className,
            )}
            {...props}
        />
    );
}

export { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText, inputGroupVariants };
export type { InputGroupProps };

export type InputGroupAddonProps = React.ComponentProps<typeof InputGroupAddon>;
export type InputGroupButtonProps = React.ComponentProps<typeof InputGroupButton>;
export type InputGroupInputProps = React.ComponentProps<typeof InputGroupInput>;
export type InputGroupTextProps = React.ComponentProps<typeof InputGroupText>;
