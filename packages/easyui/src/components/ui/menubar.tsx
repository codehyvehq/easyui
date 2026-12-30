'use client';

import * as React from 'react';
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react';
import { Menubar as MenubarPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** A horizontal bar of menus, as in a desktop app or an editor toolbar. */
function Menubar({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Root>) {
    return (
        <MenubarPrimitive.Root
            data-slot="menubar"
            className={cn(
                'flex h-9 w-fit items-center gap-0.5 rounded-control border border-line bg-surface p-0.5 shadow-2xs',
                className,
            )}
            {...props}
        />
    );
}

/** One menu in the bar: a trigger plus its content. */
function MenubarMenu({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Menu>) {
    return <MenubarPrimitive.Menu data-slot="menubar-menu" {...props} />;
}

/** Portals menu parts to the body. {@link MenubarContent} already uses it. */
function MenubarPortal({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Portal>) {
    return <MenubarPrimitive.Portal data-slot="menubar-portal" {...props} />;
}

/** The label in the bar that opens a menu. */
function MenubarTrigger({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Trigger>) {
    return (
        <MenubarPrimitive.Trigger
            data-slot="menubar-trigger"
            className={cn(
                'flex h-7 cursor-pointer items-center rounded-md px-2.5 text-body font-medium text-ink-2 transition-colors duration-fast ease-standard outline-none select-none hover:text-ink focus-visible:shadow-focus data-[highlighted]:bg-hover data-[highlighted]:text-ink data-[state=open]:bg-hover data-[state=open]:text-ink',
                className,
            )}
            {...props}
        />
    );
}

/** The floating menu surface under a trigger. */
function MenubarContent({
    className,
    align = 'start',
    alignOffset = -2,
    sideOffset = 6,
    collisionPadding = 8,
    ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>) {
    return (
        <MenubarPrimitive.Portal>
            <MenubarPrimitive.Content
                data-slot="menubar-content"
                align={align}
                alignOffset={alignOffset}
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
                className={cn(
                    'z-(--z-popover) min-w-48 origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-popover outline-none data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    className,
                )}
                {...props}
            />
        </MenubarPrimitive.Portal>
    );
}

/** Groups related items for assistive tech. */
function MenubarGroup({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Group>) {
    return <MenubarPrimitive.Group data-slot="menubar-group" {...props} />;
}

/** One action. `variant="destructive"` for delete-style actions; `inset` aligns with checked items. */
function MenubarItem({
    className,
    inset,
    variant = 'default',
    ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & {
    inset?: boolean;
    variant?: 'default' | 'destructive';
}) {
    return (
        <MenubarPrimitive.Item
            data-slot="menubar-item"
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
function MenubarCheckboxItem({
    className,
    children,
    checked,
    ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem>) {
    return (
        <MenubarPrimitive.CheckboxItem
            data-slot="menubar-checkbox-item"
            checked={checked}
            className={cn(
                "relative flex h-8 cursor-pointer items-center gap-2 rounded-md pr-2 pl-8 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        >
            <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
                <MenubarPrimitive.ItemIndicator>
                    <CheckIcon className="size-4 text-ink" strokeWidth={2} />
                </MenubarPrimitive.ItemIndicator>
            </span>
            {children}
        </MenubarPrimitive.CheckboxItem>
    );
}

/** Groups radio items so exactly one is chosen. */
function MenubarRadioGroup({ ...props }: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>) {
    return <MenubarPrimitive.RadioGroup data-slot="menubar-radio-group" {...props} />;
}

/** One choice in a radio group, with a dot when selected. */
function MenubarRadioItem({ className, children, ...props }: React.ComponentProps<typeof MenubarPrimitive.RadioItem>) {
    return (
        <MenubarPrimitive.RadioItem
            data-slot="menubar-radio-item"
            className={cn(
                "relative flex h-8 cursor-pointer items-center gap-2 rounded-md pr-2 pl-8 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        >
            <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
                <MenubarPrimitive.ItemIndicator>
                    <CircleIcon className="size-2 fill-current text-ink" />
                </MenubarPrimitive.ItemIndicator>
            </span>
            {children}
        </MenubarPrimitive.RadioItem>
    );
}

/** A quiet heading over a group of items. */
function MenubarLabel({
    className,
    inset,
    ...props
}: React.ComponentProps<typeof MenubarPrimitive.Label> & { inset?: boolean }) {
    return (
        <MenubarPrimitive.Label
            data-slot="menubar-label"
            data-inset={inset || undefined}
            className={cn('px-2 pt-1.5 pb-1 text-meta font-medium text-ink-3 data-[inset]:pl-8', className)}
            {...props}
        />
    );
}

/** A hairline between groups. */
function MenubarSeparator({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.Separator>) {
    return (
        <MenubarPrimitive.Separator
            data-slot="menubar-separator"
            className={cn('-mx-1 my-1 h-px bg-line-2', className)}
            {...props}
        />
    );
}

/** A keyboard shortcut hint, pushed to the item's end. */
function MenubarShortcut({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span data-slot="menubar-shortcut" className={cn('ml-auto pl-4 text-meta text-ink-3', className)} {...props} />
    );
}

/** Root of a nested submenu. */
function MenubarSub({ ...props }: React.ComponentProps<typeof MenubarPrimitive.Sub>) {
    return <MenubarPrimitive.Sub data-slot="menubar-sub" {...props} />;
}

/** The item that opens a submenu, with a trailing chevron. */
function MenubarSubTrigger({
    className,
    inset,
    children,
    ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
    inset?: boolean;
}) {
    return (
        <MenubarPrimitive.SubTrigger
            data-slot="menubar-sub-trigger"
            data-inset={inset || undefined}
            className={cn(
                "flex h-8 cursor-pointer items-center gap-2 rounded-md px-2 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover data-[inset]:pl-8 data-[state=open]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3",
                className,
            )}
            {...props}
        >
            {children}
            <ChevronRightIcon className="ml-auto size-4" strokeWidth={1.75} />
        </MenubarPrimitive.SubTrigger>
    );
}

/** The submenu surface. */
function MenubarSubContent({ className, ...props }: React.ComponentProps<typeof MenubarPrimitive.SubContent>) {
    return (
        <MenubarPrimitive.Portal>
            <MenubarPrimitive.SubContent
                data-slot="menubar-sub-content"
                className={cn(
                    'z-(--z-popover) min-w-40 origin-(--radix-menubar-content-transform-origin) overflow-hidden rounded-lg bg-popover p-1 text-popover-foreground shadow-popover outline-none data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    className,
                )}
                {...props}
            />
        </MenubarPrimitive.Portal>
    );
}

export {
    Menubar,
    MenubarMenu,
    MenubarPortal,
    MenubarTrigger,
    MenubarContent,
    MenubarGroup,
    MenubarLabel,
    MenubarItem,
    MenubarCheckboxItem,
    MenubarRadioGroup,
    MenubarRadioItem,
    MenubarSeparator,
    MenubarShortcut,
    MenubarSub,
    MenubarSubTrigger,
    MenubarSubContent,
};

export type MenubarProps = React.ComponentProps<typeof Menubar>;
export type MenubarMenuProps = React.ComponentProps<typeof MenubarMenu>;
export type MenubarPortalProps = React.ComponentProps<typeof MenubarPortal>;
export type MenubarTriggerProps = React.ComponentProps<typeof MenubarTrigger>;
export type MenubarContentProps = React.ComponentProps<typeof MenubarContent>;
export type MenubarGroupProps = React.ComponentProps<typeof MenubarGroup>;
export type MenubarLabelProps = React.ComponentProps<typeof MenubarLabel>;
export type MenubarItemProps = React.ComponentProps<typeof MenubarItem>;
export type MenubarCheckboxItemProps = React.ComponentProps<typeof MenubarCheckboxItem>;
export type MenubarRadioGroupProps = React.ComponentProps<typeof MenubarRadioGroup>;
export type MenubarRadioItemProps = React.ComponentProps<typeof MenubarRadioItem>;
export type MenubarSeparatorProps = React.ComponentProps<typeof MenubarSeparator>;
export type MenubarShortcutProps = React.ComponentProps<typeof MenubarShortcut>;
export type MenubarSubProps = React.ComponentProps<typeof MenubarSub>;
export type MenubarSubTriggerProps = React.ComponentProps<typeof MenubarSubTrigger>;
export type MenubarSubContentProps = React.ComponentProps<typeof MenubarSubContent>;
