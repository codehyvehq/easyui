'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { ToggleGroup as ToggleGroupPrimitive } from 'radix-ui';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { useControllableState } from '../../hooks/use-controllable-state.js';
import { useTabRow } from './tab-indicators.js';

/** Class variants for {@link SegmentedControlItem}, keyed by the group's size. */
const segmentedControlItemVariants = cva(
    "relative z-raised inline-flex flex-none items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap text-ink-3 transition-[color,background-color,box-shadow] duration-fast ease-standard outline-none select-none hover:text-ink focus-visible:shadow-focus-inset disabled:pointer-events-none disabled:opacity-50 data-[state=on]:text-ink [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
    {
        variants: {
            size: {
                sm: 'h-6 px-2 text-meta',
                md: 'h-7 px-2.5 text-description',
            },
        },
        defaultVariants: { size: 'md' },
    },
);

type Size = NonNullable<VariantProps<typeof segmentedControlItemVariants>['size']>;

const SegmentedControlContext = React.createContext<Size>('md');

type SegmentedControlProps = Omit<
    React.ComponentProps<typeof ToggleGroupPrimitive.Root>,
    'type' | 'value' | 'defaultValue' | 'onValueChange'
> & {
    /** The chosen segment. */
    value?: string;
    /** The segment chosen at first, when uncontrolled. */
    defaultValue?: string;
    /** Called with the newly chosen segment. Clicking the chosen one again does nothing. */
    onValueChange?: (value: string) => void;
    /** `sm` (24px) for chart controls, `md` (28px) for a list's filter. */
    size?: Size;
};

/**
 * Two to five mutually exclusive views or filters as joined buttons, such as a period or a
 * status filter. Exactly one segment is always chosen; a raised pill slides to it, as on pill
 * tabs, and a row too narrow for every segment scrolls to show it. Built on Radix ToggleGroup.
 */
function SegmentedControl({
    className,
    value: valueProp,
    defaultValue = '',
    onValueChange,
    size = 'md',
    children,
    ref,
    ...props
}: SegmentedControlProps) {
    const row = useTabRow('pill');
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });

    return (
        <SegmentedControlContext.Provider value={size}>
            <ToggleGroupPrimitive.Root
                data-slot="segmented-control"
                data-size={size}
                ref={(node: HTMLDivElement | null) => {
                    row.list.current = node;
                    if (typeof ref === 'function') ref(node);
                    else if (ref) ref.current = node;
                }}
                type="single"
                value={value}
                onValueChange={(next) => {
                    if (next) setValue(next);
                }}
                className={cn(
                    'relative inline-flex max-w-full scroll-fade-x [scrollbar-width:none] items-center gap-0.5 overflow-x-auto rounded-lg bg-canvas-sunken p-0.5',
                    className,
                )}
                {...props}
            >
                {row.before}
                {children}
            </ToggleGroupPrimitive.Root>
        </SegmentedControlContext.Provider>
    );
}

type SegmentedControlItemProps = React.ComponentProps<typeof ToggleGroupPrimitive.Item> & {
    /** A number shown after the label, e.g. how many rows the filter holds. */
    count?: number;
};

/** One segment. Pass `count` to show a tally beside the label. */
function SegmentedControlItem({ className, count, children, ...props }: SegmentedControlItemProps) {
    const locale = useLocale();
    const size = React.useContext(SegmentedControlContext);
    return (
        <ToggleGroupPrimitive.Item
            data-slot="segmented-control-item"
            className={cn(segmentedControlItemVariants({ size }), className)}
            {...props}
        >
            {children}
            {count !== undefined ? (
                <span data-slot="segmented-control-count" className="text-meta font-normal text-ink-3 tabular-nums">
                    {count.toLocaleString(locale)}
                </span>
            ) : null}
        </ToggleGroupPrimitive.Item>
    );
}

export { SegmentedControl, SegmentedControlItem, segmentedControlItemVariants };
export type { SegmentedControlProps, SegmentedControlItemProps };
