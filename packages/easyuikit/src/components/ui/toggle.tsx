'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Toggle as TogglePrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Toggle}, shared with toggle group items. */
const toggleVariants = cva(
    "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-control text-body font-medium whitespace-nowrap text-ink-2 transition-[color,background-color,border-color,box-shadow] duration-fast ease-standard outline-none select-none hover:bg-hover hover:text-ink focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 aria-invalid:shadow-focus-danger data-[state=on]:bg-pressed data-[state=on]:text-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                default: 'bg-transparent',
                outline:
                    'border border-line bg-surface shadow-2xs hover:bg-surface-sunken data-[state=on]:border-line-strong data-[state=on]:bg-canvas-sunken',
            },
            size: {
                sm: "h-7 min-w-7 px-1.5 text-description [&_svg:not([class*='size-'])]:size-3.5",
                md: 'h-8 min-w-8 px-2',
                lg: 'h-9 min-w-9 px-2.5',
            },
        },
        defaultVariants: { variant: 'default', size: 'md' },
    },
);

/** A two-state button, such as bold or "show archived". Use a switch for settings instead. */
function Toggle({
    className,
    variant = 'default',
    size = 'md',
    ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> & VariantProps<typeof toggleVariants>) {
    return (
        <TogglePrimitive.Root
            data-slot="toggle"
            data-variant={variant}
            data-size={size}
            className={cn(toggleVariants({ variant, size }), className)}
            {...props}
        />
    );
}

export { Toggle, toggleVariants };

export type ToggleProps = React.ComponentProps<typeof Toggle>;
