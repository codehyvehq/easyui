'use client';

import * as React from 'react';
import { Collapsible as CollapsiblePrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Shows and hides one region. Unstyled; for a list of sections use Accordion. */
function Collapsible({ ...props }: React.ComponentProps<typeof CollapsiblePrimitive.Root>) {
    return <CollapsiblePrimitive.Root data-slot="collapsible" {...props} />;
}

/** The control that toggles the region. Use `asChild` to make a Button the trigger. */
function CollapsibleTrigger({ ...props }: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>) {
    return <CollapsiblePrimitive.CollapsibleTrigger data-slot="collapsible-trigger" {...props} />;
}

/** The region. Height animates open and closed; reduced motion skips it. */
function CollapsibleContent({
    className,
    ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>) {
    return (
        <CollapsiblePrimitive.CollapsibleContent
            data-slot="collapsible-content"
            className={cn(
                'overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down',
                className,
            )}
            {...props}
        />
    );
}

export { Collapsible, CollapsibleTrigger, CollapsibleContent };

export type CollapsibleProps = React.ComponentProps<typeof Collapsible>;
export type CollapsibleTriggerProps = React.ComponentProps<typeof CollapsibleTrigger>;
export type CollapsibleContentProps = React.ComponentProps<typeof CollapsibleContent>;
