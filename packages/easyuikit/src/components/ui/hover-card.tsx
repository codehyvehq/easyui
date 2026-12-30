'use client';

import * as React from 'react';
import { HoverCard as HoverCardPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Root of a preview card that opens on hover, e.g. a member or account summary. */
function HoverCard({
    openDelay = 400,
    closeDelay = 150,
    ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
    return <HoverCardPrimitive.Root data-slot="hover-card" openDelay={openDelay} closeDelay={closeDelay} {...props} />;
}

/** The element that opens the card on hover. Usually a link, via `asChild`. */
function HoverCardTrigger({ ...props }: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
    return <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />;
}

/** The floating card. Mouse-only: keep anything essential reachable without it. */
function HoverCardContent({
    className,
    align = 'center',
    sideOffset = 6,
    collisionPadding = 8,
    ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>) {
    return (
        <HoverCardPrimitive.Portal data-slot="hover-card-portal">
            <HoverCardPrimitive.Content
                data-slot="hover-card-content"
                align={align}
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
                className={cn(
                    'z-(--z-popover) w-72 origin-(--radix-hover-card-content-transform-origin) rounded-lg bg-popover p-4 text-body text-popover-foreground shadow-popover outline-none data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    className,
                )}
                {...props}
            />
        </HoverCardPrimitive.Portal>
    );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };

export type HoverCardProps = React.ComponentProps<typeof HoverCard>;
export type HoverCardTriggerProps = React.ComponentProps<typeof HoverCardTrigger>;
export type HoverCardContentProps = React.ComponentProps<typeof HoverCardContent>;
