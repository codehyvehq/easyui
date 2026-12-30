'use client';

import * as React from 'react';
import { Popover as PopoverPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Root of a non-modal floating panel anchored to a trigger. */
function Popover({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Root>) {
    return <PopoverPrimitive.Root data-slot="popover" {...props} />;
}

/** The element that toggles the popover. Use `asChild` to keep your own button. */
function PopoverTrigger({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Trigger>) {
    return <PopoverPrimitive.Trigger data-slot="popover-trigger" {...props} />;
}

/** Positions the popover against an element other than the trigger. */
function PopoverAnchor({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Anchor>) {
    return <PopoverPrimitive.Anchor data-slot="popover-anchor" {...props} />;
}

/** Closes the popover from inside its content. */
function PopoverClose({ ...props }: React.ComponentProps<typeof PopoverPrimitive.Close>) {
    return <PopoverPrimitive.Close data-slot="popover-close" {...props} />;
}

/** The floating panel, portalled to the body. Defaults to 288px wide with p-3. */
function PopoverContent({
    className,
    align = 'center',
    sideOffset = 6,
    collisionPadding = 8,
    ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>) {
    return (
        <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
                data-slot="popover-content"
                align={align}
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
                className={cn(
                    'z-(--z-popover) w-72 max-w-[calc(100vw-1rem)] origin-(--radix-popover-content-transform-origin) rounded-lg bg-popover p-3 text-body text-popover-foreground shadow-popover outline-none data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    className,
                )}
                {...props}
            />
        </PopoverPrimitive.Portal>
    );
}

export { Popover, PopoverTrigger, PopoverAnchor, PopoverClose, PopoverContent };

export type PopoverProps = React.ComponentProps<typeof Popover>;
export type PopoverTriggerProps = React.ComponentProps<typeof PopoverTrigger>;
export type PopoverAnchorProps = React.ComponentProps<typeof PopoverAnchor>;
export type PopoverCloseProps = React.ComponentProps<typeof PopoverClose>;
export type PopoverContentProps = React.ComponentProps<typeof PopoverContent>;
