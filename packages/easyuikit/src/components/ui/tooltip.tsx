'use client';

import * as React from 'react';
import { Tooltip as TooltipPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/**
 * Shares open delays across tooltips. Mount one near the app root so moving between
 * triggers skips the delay; {@link Tooltip} also works without it.
 */
function TooltipProvider({
    delayDuration = 300,
    skipDelayDuration = 300,
    ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
    return (
        <TooltipPrimitive.Provider
            data-slot="tooltip-provider"
            delayDuration={delayDuration}
            skipDelayDuration={skipDelayDuration}
            {...props}
        />
    );
}

/** Root of one tooltip. Wraps itself in a provider, so it works anywhere. */
function Tooltip({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Root>) {
    return (
        <TooltipProvider>
            <TooltipPrimitive.Root data-slot="tooltip" {...props} />
        </TooltipProvider>
    );
}

/** The element that shows the tooltip on hover and keyboard focus. Usually `asChild`. */
function TooltipTrigger({ ...props }: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
    return <TooltipPrimitive.Trigger data-slot="tooltip-trigger" {...props} />;
}

/** The bubble: a short, non-interactive label. Put anything clickable in a popover instead. */
function TooltipContent({
    className,
    sideOffset = 6,
    collisionPadding = 8,
    children,
    ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
    return (
        <TooltipPrimitive.Portal>
            <TooltipPrimitive.Content
                data-slot="tooltip-content"
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
                className={cn(
                    'z-(--z-tooltip) flex w-fit max-w-64 origin-(--radix-tooltip-content-transform-origin) animate-tooltip-in items-center gap-1.5 rounded-md bg-navy px-2 py-1 text-meta font-medium text-balance text-navy-foreground shadow-tooltip data-[state=closed]:animate-tooltip-out',
                    className,
                )}
                {...props}
            >
                {children}
            </TooltipPrimitive.Content>
        </TooltipPrimitive.Portal>
    );
}

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };

export type TooltipProps = React.ComponentProps<typeof Tooltip>;
export type TooltipTriggerProps = React.ComponentProps<typeof TooltipTrigger>;
export type TooltipContentProps = React.ComponentProps<typeof TooltipContent>;
export type TooltipProviderProps = React.ComponentProps<typeof TooltipProvider>;
