'use client';

import * as React from 'react';
import { CheckIcon } from 'lucide-react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip.js';

/**
 * A row of colour swatches, one of which is chosen: an accent, a label colour, a calendar
 * colour. Built on Radix RadioGroup, so Tab enters the row and arrow keys move and choose.
 * Name the group with `aria-label` or `aria-labelledby`.
 */
function SwatchPicker({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
    return (
        <RadioGroupPrimitive.Root
            data-slot="swatch-picker"
            orientation="horizontal"
            className={cn('flex flex-wrap gap-2.5', className)}
            {...props}
        />
    );
}

type SwatchPickerItemProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, 'children' | 'color'> & {
    /** The colour's name: the swatch's accessible name and its tooltip. */
    label: string;
    /**
     * Any CSS colour for the fill. Leave it out to fill with `brand`, then set `data-accent` on the
     * item to show that accent's colour.
     */
    color?: string;
};

/**
 * One swatch: a filled circle that shows a check and a ring in its own colour once chosen. The
 * chosen style keys off `aria-checked`, since the tooltip trigger takes over `data-state`.
 */
function SwatchPickerItem({ className, label, color, style, ...props }: SwatchPickerItemProps) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <RadioGroupPrimitive.Item
                    data-slot="swatch-picker-item"
                    aria-label={label}
                    className={cn(
                        'group relative inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-brand-foreground outline-none transition-[box-shadow,scale] duration-fast ease-standard hover:scale-110 focus-visible:shadow-focus disabled:cursor-not-allowed disabled:opacity-50 aria-checked:shadow-[0_0_0_2px_var(--color-surface),0_0_0_4px_var(--color-brand)] aria-checked:focus-visible:shadow-[0_0_0_2px_var(--color-surface),0_0_0_4px_var(--color-ring)]',
                        className,
                    )}
                    // The fill and the ring both take it.
                    style={color ? ({ '--color-brand': color, ...style } as React.CSSProperties) : style}
                    {...props}
                >
                    <RadioGroupPrimitive.Indicator data-slot="swatch-picker-indicator">
                        <CheckIcon strokeWidth={2.5} className="size-3.5" />
                    </RadioGroupPrimitive.Indicator>
                </RadioGroupPrimitive.Item>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    );
}

export { SwatchPicker, SwatchPickerItem };
export type { SwatchPickerItemProps };

export type SwatchPickerProps = React.ComponentProps<typeof SwatchPicker>;
