'use client';

import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { ToggleGroup as ToggleGroupPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { toggleVariants } from './toggle.js';

type ToggleGroupContextValue = VariantProps<typeof toggleVariants>;

const ToggleGroupContext = React.createContext<ToggleGroupContextValue>({
    variant: 'default',
    size: 'md',
});

/**
 * A set of toggles with one (`type="single"`) or many (`type="multiple"`) pressed. Arrow keys move
 * between items. `outline` items join into one bordered control; `default` items sit apart.
 */
function ToggleGroup({
    className,
    variant = 'default',
    size = 'md',
    children,
    ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> & VariantProps<typeof toggleVariants>) {
    const value = React.useMemo(() => ({ variant, size }), [variant, size]);
    return (
        <ToggleGroupPrimitive.Root
            data-slot="toggle-group"
            data-variant={variant}
            data-size={size}
            className={cn(
                'group/toggle-group flex w-fit items-center',
                variant === 'outline' ? 'rounded-control shadow-2xs' : 'gap-0.5',
                className,
            )}
            {...props}
        >
            <ToggleGroupContext.Provider value={value}>{children}</ToggleGroupContext.Provider>
        </ToggleGroupPrimitive.Root>
    );
}

/** One option of a {@link ToggleGroup}. Inherits the group's variant and size. */
function ToggleGroupItem({
    className,
    variant,
    size,
    ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> & VariantProps<typeof toggleVariants>) {
    const context = React.useContext(ToggleGroupContext);
    const resolvedVariant = variant ?? context.variant;
    const resolvedSize = size ?? context.size;

    return (
        <ToggleGroupPrimitive.Item
            data-slot="toggle-group-item"
            data-variant={resolvedVariant}
            data-size={resolvedSize}
            className={cn(
                toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
                resolvedVariant === 'outline' &&
                    'relative rounded-none shadow-none first:rounded-l-control last:rounded-r-control focus-visible:z-(--z-raised) [&:not(:first-child)]:border-l-0',
                className,
            )}
            {...props}
        />
    );
}

export { ToggleGroup, ToggleGroupItem };

export type ToggleGroupProps = React.ComponentProps<typeof ToggleGroup>;
export type ToggleGroupItemProps = React.ComponentProps<typeof ToggleGroupItem>;
