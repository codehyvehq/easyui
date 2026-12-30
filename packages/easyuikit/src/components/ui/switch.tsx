'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Switch as SwitchPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Switch}'s track. */
const switchVariants = cva(
    "peer relative touch-target inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent transition-[background-color,box-shadow] duration-fast ease-standard outline-none before:absolute before:-inset-x-1 md:before:-inset-y-1 before:content-[''] focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:shadow-focus-danger data-[state=checked]:bg-primary data-[state=unchecked]:bg-line-strong",
    {
        variants: {
            size: {
                sm: 'h-4 w-7',
                md: 'h-5 w-9',
            },
        },
        defaultVariants: { size: 'md' },
    },
);

/** Class variants for {@link Switch}'s thumb. */
const switchThumbVariants = cva(
    'pointer-events-none block rounded-full bg-white shadow-xs transition-transform duration-fast ease-standard data-[state=unchecked]:translate-x-0.5',
    {
        variants: {
            size: {
                sm: 'size-3 data-[state=checked]:translate-x-3.5',
                md: 'size-4 data-[state=checked]:translate-x-4.5',
            },
        },
        defaultVariants: { size: 'md' },
    },
);

type SwitchProps = React.ComponentProps<typeof SwitchPrimitive.Root> & VariantProps<typeof switchVariants>;

/** An on/off control that applies immediately. `sm` fits dense rows and table cells. */
function Switch({ className, size = 'md', ...props }: SwitchProps) {
    return (
        <SwitchPrimitive.Root
            data-slot="switch"
            data-size={size}
            className={cn(switchVariants({ size }), className)}
            {...props}
        >
            <SwitchPrimitive.Thumb data-slot="switch-thumb" className={switchThumbVariants({ size })} />
        </SwitchPrimitive.Root>
    );
}

export { Switch, switchVariants };
export type { SwitchProps };
