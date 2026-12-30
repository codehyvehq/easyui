'use client';

import * as React from 'react';
import { RadioGroup as RadioGroupPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** A set of mutually exclusive options. Arrow keys move between them. */
function RadioGroup({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
    return <RadioGroupPrimitive.Root data-slot="radio-group" className={cn('grid gap-2.5', className)} {...props} />;
}

/** One round radio. Pair it with a `Label` through `id` / `htmlFor`. */
function RadioGroupItem({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
    return (
        <RadioGroupPrimitive.Item
            data-slot="radio-group-item"
            className={cn(
                "peer relative touch-target inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface shadow-2xs transition-[background-color,border-color,box-shadow] duration-fast ease-standard outline-none before:absolute before:-inset-x-1 pointer-coarse:before:-inset-x-3.5 md:before:-inset-y-1 before:content-[''] focus-visible:border-ring focus-visible:shadow-focus-field disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger aria-invalid:shadow-focus-danger data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=unchecked]:hover:border-ink-4",
                className,
            )}
            {...props}
        >
            <RadioGroupPrimitive.Indicator
                data-slot="radio-group-indicator"
                className="size-1.5 rounded-full bg-primary-foreground"
            />
        </RadioGroupPrimitive.Item>
    );
}

type RadioGroupCardProps = Omit<React.ComponentProps<typeof RadioGroupPrimitive.Item>, 'title'> & {
    /** The option's name. */
    title: React.ReactNode;
    /** One line under the title. */
    description?: React.ReactNode;
    /** Before the title, an icon that tells the options apart. */
    icon?: React.ReactNode;
    /** Trailing content, e.g. a price or a badge. */
    aside?: React.ReactNode;
};

/**
 * A radio drawn as a selectable card with a title and an optional description. Use it for a few
 * weighty choices, such as a plan or a region. Lay several out with `RadioGroup className="grid-cols-2"`.
 */
function RadioGroupCard({ className, title, description, icon, aside, ...props }: RadioGroupCardProps) {
    return (
        <RadioGroupPrimitive.Item
            data-slot="radio-group-card"
            className={cn(
                'group relative flex w-full items-start gap-3 rounded-card border border-line-strong bg-surface p-4 text-left shadow-2xs transition-[background-color,border-color,box-shadow] duration-fast ease-standard outline-none not-disabled:hover:border-ink-4 focus-visible:shadow-focus-field disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-danger data-[state=checked]:border-brand data-[state=checked]:inset-ring data-[state=checked]:inset-ring-brand',
                className,
            )}
            {...props}
        >
            <span
                aria-hidden
                className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface transition-colors duration-fast ease-standard group-data-[state=checked]:border-brand group-data-[state=checked]:bg-brand"
            >
                <span className="size-1.5 rounded-full bg-brand-foreground opacity-0 group-data-[state=checked]:opacity-100" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <span className="flex items-center gap-2 text-body font-medium text-ink [&_svg]:size-4 [&_svg]:text-ink-3">
                    {icon}
                    {title}
                </span>
                {description ? <span className="text-description text-ink-3">{description}</span> : null}
            </span>
            {aside ? <span className="shrink-0 text-description text-ink-2 tabular-nums">{aside}</span> : null}
        </RadioGroupPrimitive.Item>
    );
}

export { RadioGroup, RadioGroupItem, RadioGroupCard };
export type { RadioGroupCardProps };

export type RadioGroupProps = React.ComponentProps<typeof RadioGroup>;
export type RadioGroupItemProps = React.ComponentProps<typeof RadioGroupItem>;
