import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';
import { controlFrame, controlHeights, controlPadding, controlStates } from './control.js';

/**
 * Class variants for {@link Input}. The field look (border, focus halo, invalid, disabled) is
 * shared with textarea, number and tag inputs through this one definition.
 */
const inputVariants = cva(
    [
        controlFrame,
        controlStates,
        'w-full min-w-0 selection:bg-selection file:mr-2 file:inline-flex file:h-full file:border-0 file:bg-transparent file:text-description file:font-medium file:text-ink placeholder:text-ink-3 read-only:bg-surface-sunken read-only:shadow-none',
    ],
    {
        variants: {
            size: {
                sm: `${controlHeights.sm} ${controlPadding.sm}`,
                md: `${controlHeights.md} ${controlPadding.md}`,
                lg: `${controlHeights.lg} ${controlPadding.lg}`,
                xl: `${controlHeights.xl} ${controlPadding.xl}`,
            },
            variant: {
                default: '',
                quiet: 'bg-transparent shadow-none pointer-fine:not-hover:not-focus-visible:not-aria-invalid:not-placeholder-shown:border-transparent',
            },
        },
        defaultVariants: { size: 'md', variant: 'default' },
    },
);

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & VariantProps<typeof inputVariants>;

/**
 * A single-line text field. Set `aria-invalid` to show the error state. `quiet` is for a cell of a
 * table: it has a frame while it is pointed at, focused, invalid or shows its placeholder, and
 * always on a touch screen.
 */
function Input({ className, type = 'text', size = 'md', variant = 'default', ...props }: InputProps) {
    return (
        <input
            type={type}
            data-slot="input"
            data-size={size}
            data-variant={variant}
            className={cn(inputVariants({ size, variant }), className)}
            {...props}
        />
    );
}

export { Input, inputVariants };
export type { InputProps };
