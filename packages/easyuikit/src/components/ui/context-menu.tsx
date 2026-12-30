'use client';

import * as React from 'react';
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react';
import { ContextMenu as ContextMenuPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Root of a menu opened by right-click or long-press on an area. Mirror its items in a visible menu too. */
function ContextMenu({ ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Root>) {
    return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}

/** Portals menu parts to the body. {@link ContextMenuContent} already uses it. */
function ContextMenuPortal({ ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Portal>) {
    return <ContextMenuPrimitive.Portal data-slot="context-menu-portal" {...props} />;
}

/** The area that opens the menu on right-click. Use `asChild` to keep your own element. */
function ContextMenuTrigger({ ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>) {
    return <ContextMenuPrimitive.Trigger data-slot="context-menu-trigger" {...props} />;
}

/** The floating menu surface, placed at the pointer. */
function ContextMenuContent({
    className,
    collisionPadding = 8,
    ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Content>) {
    return (
        <ContextMenuPrimitive.Portal>
            <ContextMenuPrimitive.Content
                data-slot="context-menu-content"
                collisionPadding={collisionPadding}
                className={cn(
                    'z-(--z-popover) max-h-(--radix-context-menu-content-available-height) min-w-44 origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-popover outline-none data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    className,
                )}
                {...props}
            />
        </ContextMenuPrimitive.Portal>
    );
}

/** Groups related items for assistive tech. */
function ContextMenuGroup({ ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Group>) {
    return <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />;
}

/** One action. `variant="destructive"` for delete-style actions; `inset` aligns with checked items. */
function ContextMenuItem({
    className,
    inset,
    variant = 'default',
    ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
    inset?: boolean;
    variant?: 'default' | 'destructive';
}) {
    return (
        <ContextMenuPrimitive.Item
            data-slot="context-menu-item"
            data-inset={inset || undefined}
            data-variant={variant}
            className={cn(
                "relative flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover data-[inset]:pl-8 data-[variant=destructive]:text-danger-ink data-[variant=destructive]:data-[highlighted]:bg-danger-bg [&_svg]:pointer-events-none [&_svg]:shrink-0 data-[variant=destructive]:[&_svg]:text-danger-ink! [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3",
                className,
            )}
            {...props}
        />
    );
}

/** An item that toggles on and off, with a check mark. */
function ContextMenuCheckboxItem({
    className,
    children,
    checked,
    ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem>) {
    return (
        <ContextMenuPrimitive.CheckboxItem
            data-slot="context-menu-checkbox-item"
            checked={checked}
            className={cn(
                "relative flex h-8 cursor-pointer items-center gap-2 rounded-md pr-2 pl-8 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        >
            <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
                <ContextMenuPrimitive.ItemIndicator>
                    <CheckIcon className="size-4 text-ink" strokeWidth={2} />
                </ContextMenuPrimitive.ItemIndicator>
            </span>
            {children}
        </ContextMenuPrimitive.CheckboxItem>
    );
}

/** Groups radio items so exactly one is chosen. */
function ContextMenuRadioGroup({ ...props }: React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>) {
    return <ContextMenuPrimitive.RadioGroup data-slot="context-menu-radio-group" {...props} />;
}

/** One choice in a radio group, with a dot when selected. */
function ContextMenuRadioItem({
    className,
    children,
    ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem>) {
    return (
        <ContextMenuPrimitive.RadioItem
            data-slot="context-menu-radio-item"
            className={cn(
                "relative flex h-8 cursor-pointer items-center gap-2 rounded-md pr-2 pl-8 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        >
            <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
                <ContextMenuPrimitive.ItemIndicator>
                    <CircleIcon className="size-2 fill-current text-ink" />
                </ContextMenuPrimitive.ItemIndicator>
            </span>
            {children}
        </ContextMenuPrimitive.RadioItem>
    );
}

/** A quiet heading over a group of items. */
function ContextMenuLabel({
    className,
    inset,
    ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Label> & {
    inset?: boolean;
}) {
    return (
        <ContextMenuPrimitive.Label
            data-slot="context-menu-label"
            data-inset={inset || undefined}
            className={cn('px-2 pt-1.5 pb-1 text-meta font-medium text-ink-3 data-[inset]:pl-8', className)}
            {...props}
        />
    );
}

/** A hairline between groups. */
function ContextMenuSeparator({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Separator>) {
    return (
        <ContextMenuPrimitive.Separator
            data-slot="context-menu-separator"
            className={cn('-mx-1 my-1 h-px bg-line-2', className)}
            {...props}
        />
    );
}

/** A keyboard shortcut hint, pushed to the item's end. */
function ContextMenuShortcut({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            data-slot="context-menu-shortcut"
            className={cn('ml-auto pl-4 text-meta text-ink-3', className)}
            {...props}
        />
    );
}

/** Root of a nested submenu. */
function ContextMenuSub({ ...props }: React.ComponentProps<typeof ContextMenuPrimitive.Sub>) {
    return <ContextMenuPrimitive.Sub data-slot="context-menu-sub" {...props} />;
}

/** The item that opens a submenu, with a trailing chevron. */
function ContextMenuSubTrigger({
    className,
    inset,
    children,
    ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
    inset?: boolean;
}) {
    return (
        <ContextMenuPrimitive.SubTrigger
            data-slot="context-menu-sub-trigger"
            data-inset={inset || undefined}
            className={cn(
                "flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover data-[inset]:pl-8 data-[state=open]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3",
                className,
            )}
            {...props}
        >
            {children}
            <ChevronRightIcon className="ml-auto size-4" strokeWidth={1.75} />
        </ContextMenuPrimitive.SubTrigger>
    );
}

/** The submenu surface. */
function ContextMenuSubContent({ className, ...props }: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>) {
    return (
        <ContextMenuPrimitive.Portal>
            <ContextMenuPrimitive.SubContent
                data-slot="context-menu-sub-content"
                className={cn(
                    'z-(--z-popover) min-w-40 origin-(--radix-context-menu-content-transform-origin) overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-popover outline-none data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    className,
                )}
                {...props}
            />
        </ContextMenuPrimitive.Portal>
    );
}

export {
    ContextMenu,
    ContextMenuPortal,
    ContextMenuTrigger,
    ContextMenuContent,
    ContextMenuGroup,
    ContextMenuLabel,
    ContextMenuItem,
    ContextMenuCheckboxItem,
    ContextMenuRadioGroup,
    ContextMenuRadioItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuSub,
    ContextMenuSubTrigger,
    ContextMenuSubContent,
};

export type ContextMenuProps = React.ComponentProps<typeof ContextMenu>;
export type ContextMenuPortalProps = React.ComponentProps<typeof ContextMenuPortal>;
export type ContextMenuTriggerProps = React.ComponentProps<typeof ContextMenuTrigger>;
export type ContextMenuContentProps = React.ComponentProps<typeof ContextMenuContent>;
export type ContextMenuGroupProps = React.ComponentProps<typeof ContextMenuGroup>;
export type ContextMenuLabelProps = React.ComponentProps<typeof ContextMenuLabel>;
export type ContextMenuItemProps = React.ComponentProps<typeof ContextMenuItem>;
export type ContextMenuCheckboxItemProps = React.ComponentProps<typeof ContextMenuCheckboxItem>;
export type ContextMenuRadioGroupProps = React.ComponentProps<typeof ContextMenuRadioGroup>;
export type ContextMenuRadioItemProps = React.ComponentProps<typeof ContextMenuRadioItem>;
export type ContextMenuSeparatorProps = React.ComponentProps<typeof ContextMenuSeparator>;
export type ContextMenuShortcutProps = React.ComponentProps<typeof ContextMenuShortcut>;
export type ContextMenuSubProps = React.ComponentProps<typeof ContextMenuSub>;
export type ContextMenuSubTriggerProps = React.ComponentProps<typeof ContextMenuSubTrigger>;
export type ContextMenuSubContentProps = React.ComponentProps<typeof ContextMenuSubContent>;
