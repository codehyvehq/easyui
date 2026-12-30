'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { CheckIcon, MinusIcon } from 'lucide-react';
import { Checkbox as CheckboxPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Checkbox}. */
const checkboxVariants = cva(
    "peer relative touch-target inline-flex shrink-0 items-center justify-center rounded-sm border border-line-strong bg-surface text-primary-foreground shadow-2xs transition-[background-color,border-color,box-shadow] duration-fast ease-standard outline-none before:absolute before:-inset-x-1 pointer-coarse:before:-inset-x-3.5 md:before:-inset-y-1 before:content-[''] focus-visible:border-ring focus-visible:shadow-focus-field disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger aria-invalid:shadow-focus-danger data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=unchecked]:hover:border-ink-4",
    {
        variants: {
            size: {
                sm: 'size-3.5 [&_svg]:size-3',
                md: 'size-4 [&_svg]:size-3.5',
            },
        },
        defaultVariants: { size: 'md' },
    },
);

type CheckboxProps = React.ComponentProps<typeof CheckboxPrimitive.Root> & VariantProps<typeof checkboxVariants>;

/**
 * A two- or three-state check. Pass `checked="indeterminate"` for a partly selected parent,
 * e.g. a "select all" header over some selected rows.
 */
function Checkbox({ className, size = 'md', ...props }: CheckboxProps) {
    return (
        <CheckboxPrimitive.Root
            data-slot="checkbox"
            data-size={size}
            className={cn(checkboxVariants({ size }), className)}
            {...props}
        >
            <CheckboxPrimitive.Indicator
                data-slot="checkbox-indicator"
                className="group flex items-center justify-center text-current"
            >
                <CheckIcon strokeWidth={2.5} className="group-data-[state=indeterminate]:hidden" />
                <MinusIcon strokeWidth={2.5} className="hidden group-data-[state=indeterminate]:block" />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    );
}

export { Checkbox, checkboxVariants };
export type { CheckboxProps };
