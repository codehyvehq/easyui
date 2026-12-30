'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import { ChevronDownIcon } from 'lucide-react';
import { NavigationMenu as NavigationMenuPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/**
 * A row of site links where some items open a panel of sub-links, as in a marketing
 * header. With `viewport` (default) panels share one animated surface; without it each
 * panel floats under its own trigger.
 */
function NavigationMenu({
    className,
    children,
    viewport = true,
    ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
    viewport?: boolean;
}) {
    return (
        <NavigationMenuPrimitive.Root
            data-slot="navigation-menu"
            data-viewport={viewport}
            className={cn(
                'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
                className,
            )}
            {...props}
        >
            {children}
            {viewport ? <NavigationMenuViewport /> : null}
        </NavigationMenuPrimitive.Root>
    );
}

/** The list of top-level items. */
function NavigationMenuList({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.List>) {
    return (
        <NavigationMenuPrimitive.List
            data-slot="navigation-menu-list"
            className={cn('group flex flex-1 list-none items-center justify-center gap-0.5', className)}
            {...props}
        />
    );
}

/** One top-level item: a link, or a trigger plus content. */
function NavigationMenuItem({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Item>) {
    return (
        <NavigationMenuPrimitive.Item
            data-slot="navigation-menu-item"
            className={cn('relative', className)}
            {...props}
        />
    );
}

/** Styles for a top-level trigger or link. Apply to a plain top-level {@link NavigationMenuLink}. */
const navigationMenuTriggerStyle = cva(
    'group inline-flex h-8 w-max items-center justify-center gap-1 rounded-control px-3 text-body font-medium text-ink-2 transition-colors duration-fast ease-standard outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 data-[active]:text-ink data-[state=open]:bg-hover data-[state=open]:text-ink',
);

/** A top-level item that opens a panel. Shows a chevron that turns when open. */
function NavigationMenuTrigger({
    className,
    children,
    ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>) {
    return (
        <NavigationMenuPrimitive.Trigger
            data-slot="navigation-menu-trigger"
            className={cn(navigationMenuTriggerStyle(), className)}
            {...props}
        >
            {children}
            <ChevronDownIcon
                aria-hidden
                strokeWidth={1.75}
                className="size-3.5 text-ink-3 transition-transform duration-base ease-standard group-data-[state=open]:rotate-180"
            />
        </NavigationMenuPrimitive.Trigger>
    );
}

/** The panel of sub-links under a trigger. */
function NavigationMenuContent({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Content>) {
    return (
        <NavigationMenuPrimitive.Content
            data-slot="navigation-menu-content"
            className={cn(
                'top-0 left-0 w-full p-2 md:absolute md:w-auto',
                // Inside the shared viewport, panels slide sideways as the pointer moves between triggers.
                'group-data-[viewport=true]/navigation-menu:data-[motion=from-end]:slide-in-from-right-12 group-data-[viewport=true]/navigation-menu:data-[motion=from-start]:slide-in-from-left-12 group-data-[viewport=true]/navigation-menu:data-[motion=to-end]:slide-out-to-right-12 group-data-[viewport=true]/navigation-menu:data-[motion=to-start]:slide-out-to-left-12 group-data-[viewport=true]/navigation-menu:data-[motion^=from-]:animate-in group-data-[viewport=true]/navigation-menu:data-[motion^=from-]:duration-base group-data-[viewport=true]/navigation-menu:data-[motion^=from-]:ease-emphasized group-data-[viewport=true]/navigation-menu:data-[motion^=from-]:fade-in group-data-[viewport=true]/navigation-menu:data-[motion^=to-]:animate-out group-data-[viewport=true]/navigation-menu:data-[motion^=to-]:duration-base group-data-[viewport=true]/navigation-menu:data-[motion^=to-]:ease-emphasized group-data-[viewport=true]/navigation-menu:data-[motion^=to-]:fade-out',
                // Without it, each panel is its own floating surface.
                'group-data-[viewport=false]/navigation-menu:top-full group-data-[viewport=false]/navigation-menu:mt-1.5 group-data-[viewport=false]/navigation-menu:origin-top group-data-[viewport=false]/navigation-menu:overflow-hidden group-data-[viewport=false]/navigation-menu:rounded-lg group-data-[viewport=false]/navigation-menu:bg-popover group-data-[viewport=false]/navigation-menu:text-popover-foreground group-data-[viewport=false]/navigation-menu:shadow-popover group-data-[viewport=false]/navigation-menu:data-[state=closed]:animate-popover-out group-data-[viewport=false]/navigation-menu:data-[state=open]:animate-popover-in',
                className,
            )}
            {...props}
        />
    );
}

/** The shared surface that panels render into and resize. */
function NavigationMenuViewport({
    className,
    ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>) {
    return (
        <div className="absolute top-full left-0 isolate z-(--z-popover) flex justify-center">
            <NavigationMenuPrimitive.Viewport
                data-slot="navigation-menu-viewport"
                className={cn(
                    'relative mt-1.5 h-(--radix-navigation-menu-viewport-height) w-full origin-top overflow-hidden rounded-lg bg-popover text-popover-foreground shadow-popover transition-[width,height] duration-base ease-emphasized data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in md:w-(--radix-navigation-menu-viewport-width)',
                    className,
                )}
                {...props}
            />
        </div>
    );
}

/** A link. Inside a panel it is a row with an optional icon and description. */
function NavigationMenuLink({ className, ...props }: React.ComponentProps<typeof NavigationMenuPrimitive.Link>) {
    return (
        <NavigationMenuPrimitive.Link
            data-slot="navigation-menu-link"
            className={cn(
                "flex flex-col gap-0.5 rounded-md px-2.5 py-2 text-body text-ink transition-colors duration-fast ease-standard outline-none hover:bg-hover focus-visible:shadow-focus data-[active]:bg-selected [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3",
                className,
            )}
            {...props}
        />
    );
}

/** A small caret under the open trigger. Optional. */
function NavigationMenuIndicator({
    className,
    ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>) {
    return (
        <NavigationMenuPrimitive.Indicator
            data-slot="navigation-menu-indicator"
            className={cn(
                'top-full z-(--z-raised) flex h-1.5 items-end justify-center overflow-hidden transition-[width,transform] duration-base ease-emphasized data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in',
                className,
            )}
            {...props}
        >
            <div className="relative top-[60%] size-2 rotate-45 rounded-tl-xs bg-line" />
        </NavigationMenuPrimitive.Indicator>
    );
}

export {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuContent,
    NavigationMenuTrigger,
    NavigationMenuLink,
    NavigationMenuIndicator,
    NavigationMenuViewport,
    navigationMenuTriggerStyle,
};

export type NavigationMenuProps = React.ComponentProps<typeof NavigationMenu>;
export type NavigationMenuListProps = React.ComponentProps<typeof NavigationMenuList>;
export type NavigationMenuItemProps = React.ComponentProps<typeof NavigationMenuItem>;
export type NavigationMenuContentProps = React.ComponentProps<typeof NavigationMenuContent>;
export type NavigationMenuTriggerProps = React.ComponentProps<typeof NavigationMenuTrigger>;
export type NavigationMenuLinkProps = React.ComponentProps<typeof NavigationMenuLink>;
export type NavigationMenuIndicatorProps = React.ComponentProps<typeof NavigationMenuIndicator>;
export type NavigationMenuViewportProps = React.ComponentProps<typeof NavigationMenuViewport>;
