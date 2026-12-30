import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Kbd}. */
const kbdVariants = cva(
    "pointer-events-none inline-flex h-5 min-w-5 shrink-0 items-center justify-center gap-0.5 rounded-sm px-1 font-sans text-caption font-medium select-none [&_svg:not([class*='size-'])]:size-3",
    {
        variants: {
            variant: {
                default: 'bg-surface text-ink-3 inset-shadow-key',
                inverse: 'bg-white/10 text-navy-foreground inset-shadow-key-on-dark',
            },
        },
        defaultVariants: { variant: 'default' },
    },
);

/**
 * A keyboard key, e.g. `⌘`, `K` or `Esc`. Use `inverse` on navy buttons and dark tooltips.
 */
function Kbd({
    className,
    variant = 'default',
    ...props
}: React.ComponentProps<'kbd'> & VariantProps<typeof kbdVariants>) {
    return (
        <kbd data-slot="kbd" data-variant={variant} className={cn(kbdVariants({ variant }), className)} {...props} />
    );
}

/** A key combination or sequence: keys side by side, with optional text such as "then". */
function KbdGroup({ className, ...props }: React.ComponentProps<'kbd'>) {
    return (
        <kbd
            data-slot="kbd-group"
            className={cn(
                'inline-flex items-center gap-0.5 font-sans text-caption text-ink-3 [&>span]:px-0.5',
                className,
            )}
            {...props}
        />
    );
}

export { Kbd, KbdGroup, kbdVariants };

export type KbdProps = React.ComponentProps<typeof Kbd>;
export type KbdGroupProps = React.ComponentProps<typeof KbdGroup>;
