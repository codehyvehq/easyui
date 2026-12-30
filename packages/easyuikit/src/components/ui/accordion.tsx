'use client';

import * as React from 'react';
import { ChevronDownIcon } from 'lucide-react';
import { Accordion as AccordionPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** A stack of disclosure sections. `type="single"` opens one at a time; `"multiple"` lets several stay open. */
function Accordion({ ...props }: React.ComponentProps<typeof AccordionPrimitive.Root>) {
    return <AccordionPrimitive.Root data-slot="accordion" {...props} />;
}

/** One section: a trigger and its content. Items are separated by a subtle line. */
function AccordionItem({ className, ...props }: React.ComponentProps<typeof AccordionPrimitive.Item>) {
    return (
        <AccordionPrimitive.Item
            data-slot="accordion-item"
            className={cn('border-b border-line-2 last:border-b-0', className)}
            {...props}
        />
    );
}

/** The heading button. The chevron turns when the section opens. */
function AccordionTrigger({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
    return (
        <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
                data-slot="accordion-trigger"
                className={cn(
                    'flex flex-1 items-start justify-between gap-4 rounded-md py-3 text-left text-body font-medium text-ink transition-[color,box-shadow] duration-fast ease-standard outline-none hover:text-ink-2 focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-180',
                    className,
                )}
                {...props}
            >
                {children}
                <ChevronDownIcon
                    aria-hidden
                    strokeWidth={1.75}
                    className="pointer-events-none mt-0.5 size-4 shrink-0 text-ink-4 transition-transform duration-base ease-standard"
                />
            </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
    );
}

/** The section body. Height animates open and closed; reduced motion skips it. */
function AccordionContent({ className, children, ...props }: React.ComponentProps<typeof AccordionPrimitive.Content>) {
    return (
        <AccordionPrimitive.Content
            data-slot="accordion-content"
            className="overflow-hidden text-description text-ink-2 data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down"
            {...props}
        >
            <div className={cn('pb-4', className)}>{children}</div>
        </AccordionPrimitive.Content>
    );
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };

export type AccordionProps = React.ComponentProps<typeof Accordion>;
export type AccordionItemProps = React.ComponentProps<typeof AccordionItem>;
export type AccordionTriggerProps = React.ComponentProps<typeof AccordionTrigger>;
export type AccordionContentProps = React.ComponentProps<typeof AccordionContent>;
