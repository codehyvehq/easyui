'use client';

import * as React from 'react';
import { CheckIcon, ChevronRightIcon, CircleIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { DropdownMenu as DropdownMenuPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { useIsMobile } from '../../hooks/use-mobile.js';

/** Root of a menu of actions opened from a button. */
function DropdownMenu({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
    return <DropdownMenuPrimitive.Root data-slot="dropdown-menu" {...props} />;
}

/** Portals menu parts to the body. {@link DropdownMenuContent} already uses it. */
function DropdownMenuPortal({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>) {
    return <DropdownMenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />;
}

/** The button that opens the menu. Use `asChild` with a {@link Button}. */
function DropdownMenuTrigger({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
    return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />;
}

/** The floating menu surface. */
function DropdownMenuContent({
    className,
    sideOffset = 4,
    collisionPadding = 8,
    ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
    return (
        <DropdownMenuPrimitive.Portal>
            <DropdownMenuPrimitive.Content
                data-slot="dropdown-menu-content"
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
                className={cn(
                    'z-(--z-popover) max-h-(--radix-dropdown-menu-content-available-height) min-w-44 origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-popover outline-none data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    className,
                )}
                {...props}
            />
        </DropdownMenuPrimitive.Portal>
    );
}

/** Groups related items for assistive tech. */
function DropdownMenuGroup({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Group>) {
    return <DropdownMenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />;
}

/** One action. `variant="destructive"` for delete-style actions; `inset` aligns with checked items. */
function DropdownMenuItem({
    className,
    inset,
    variant = 'default',
    ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
    inset?: boolean;
    variant?: 'default' | 'destructive';
}) {
    return (
        <DropdownMenuPrimitive.Item
            data-slot="dropdown-menu-item"
            data-inset={inset || undefined}
            data-variant={variant}
            className={cn(
                "relative flex h-8 pointer-coarse:h-11 cursor-pointer items-center gap-2 rounded-md px-2 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover data-[inset]:pl-8 data-[variant=destructive]:text-danger-ink data-[variant=destructive]:data-[highlighted]:bg-danger-bg [&_svg]:pointer-events-none [&_svg]:shrink-0 data-[variant=destructive]:[&_svg]:text-danger-ink! [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3",
                className,
            )}
            {...props}
        />
    );
}

/** An item that toggles on and off, with a check mark. */
function DropdownMenuCheckboxItem({
    className,
    children,
    checked,
    ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem>) {
    return (
        <DropdownMenuPrimitive.CheckboxItem
            data-slot="dropdown-menu-checkbox-item"
            checked={checked}
            className={cn(
                "relative flex h-8 pointer-coarse:h-11 cursor-pointer items-center gap-2 rounded-md pr-2 pl-8 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        >
            <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
                <DropdownMenuPrimitive.ItemIndicator>
                    <CheckIcon className="size-4 text-ink" strokeWidth={2} />
                </DropdownMenuPrimitive.ItemIndicator>
            </span>
            {children}
        </DropdownMenuPrimitive.CheckboxItem>
    );
}

/** Groups radio items so exactly one is chosen. */
function DropdownMenuRadioGroup({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>) {
    return <DropdownMenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />;
}

/** One choice in a radio group, with a dot when selected. */
function DropdownMenuRadioItem({
    className,
    children,
    ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem>) {
    return (
        <DropdownMenuPrimitive.RadioItem
            data-slot="dropdown-menu-radio-item"
            className={cn(
                "relative flex h-8 pointer-coarse:h-11 cursor-pointer items-center gap-2 rounded-md pr-2 pl-8 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
                className,
            )}
            {...props}
        >
            <span className="pointer-events-none absolute left-2 flex size-4 items-center justify-center">
                <DropdownMenuPrimitive.ItemIndicator>
                    <CircleIcon className="size-2 fill-current text-ink" />
                </DropdownMenuPrimitive.ItemIndicator>
            </span>
            {children}
        </DropdownMenuPrimitive.RadioItem>
    );
}

/** A quiet heading over a group of items. */
function DropdownMenuLabel({
    className,
    inset,
    ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
    inset?: boolean;
}) {
    return (
        <DropdownMenuPrimitive.Label
            data-slot="dropdown-menu-label"
            data-inset={inset || undefined}
            className={cn('px-2 pt-1.5 pb-1 text-meta font-medium text-ink-3 data-[inset]:pl-8', className)}
            {...props}
        />
    );
}

/** A hairline between groups. */
function DropdownMenuSeparator({ className, ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>) {
    return (
        <DropdownMenuPrimitive.Separator
            data-slot="dropdown-menu-separator"
            className={cn('-mx-1 my-1 h-px bg-line-2', className)}
            {...props}
        />
    );
}

/** A keyboard shortcut hint, pushed to the item's end. */
function DropdownMenuShortcut({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            data-slot="dropdown-menu-shortcut"
            className={cn('ml-auto pl-4 text-meta text-ink-3', className)}
            {...props}
        />
    );
}

/** Root of a nested submenu. */
function DropdownMenuSub({ ...props }: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>) {
    return <DropdownMenuPrimitive.Sub data-slot="dropdown-menu-sub" {...props} />;
}

/** The item that opens a submenu, with a trailing chevron. */
function DropdownMenuSubTrigger({
    className,
    inset,
    children,
    ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
    inset?: boolean;
}) {
    return (
        <DropdownMenuPrimitive.SubTrigger
            data-slot="dropdown-menu-sub-trigger"
            data-inset={inset || undefined}
            className={cn(
                "flex h-8 pointer-coarse:h-11 cursor-pointer items-center gap-2 rounded-md px-2 text-body text-ink transition-colors duration-fast ease-standard outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[highlighted]:bg-hover data-[inset]:pl-8 data-[state=open]:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-ink-3",
                className,
            )}
            {...props}
        >
            {children}
            <ChevronRightIcon className="ml-auto size-4" strokeWidth={1.75} />
        </DropdownMenuPrimitive.SubTrigger>
    );
}

/**
 * The submenu surface. It opens beside its row, and on phones, where there is no room beside it,
 * over the menu and below the row.
 */
function DropdownMenuSubContent({
    className,
    ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>) {
    const isMobile = useIsMobile();
    return (
        <DropdownMenuPrimitive.Portal>
            <DropdownMenuPrimitive.SubContent
                data-slot="dropdown-menu-sub-content"
                collisionPadding={8}
                sideOffset={isMobile ? -200 : 0}
                // The height of its row, which is larger for a finger.
                alignOffset={isMobile ? (window.matchMedia('(pointer: coarse)').matches ? 44 : 32) : 0}
                className={cn(
                    'z-(--z-popover) max-h-(--radix-dropdown-menu-content-available-height) min-w-40 origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-popover p-1 text-popover-foreground shadow-popover outline-none data-[state=closed]:animate-popover-out data-[state=open]:animate-popover-in',
                    className,
                )}
                {...props}
            />
        </DropdownMenuPrimitive.Portal>
    );
}

type DropdownMenuSegmentsProps = {
    /** What is chosen, e.g. "Appearance". */
    label: string;
    value: string;
    onValueChange: (value: string) => void;
    items: ReadonlyArray<{ value: string; label: string; icon: LucideIcon }>;
};

/**
 * One row with a choice between a few icons, drawn as a small segmented control. Its segments are
 * items of the menu, so the arrow keys reach them, and choosing one leaves the menu open.
 */
function DropdownMenuSegments({ label, value, onValueChange, items }: DropdownMenuSegmentsProps) {
    return (
        <DropdownMenuPrimitive.RadioGroup
            data-slot="dropdown-menu-segments"
            aria-label={label}
            value={value}
            onValueChange={onValueChange}
            className="flex h-9 items-center justify-between gap-2 pr-1 pl-2 pointer-coarse:h-12"
        >
            <span aria-hidden="true" className="text-description text-ink-3">
                {label}
            </span>
            <span className="inline-flex items-center gap-0.5 rounded-lg bg-canvas-sunken p-0.5">
                {items.map(({ value: item, label: name, icon: Icon }) => (
                    <DropdownMenuPrimitive.RadioItem
                        key={item}
                        value={item}
                        aria-label={name}
                        title={name}
                        onSelect={(event) => event.preventDefault()}
                        className="inline-flex h-6 w-7.5 cursor-pointer items-center justify-center rounded-md text-ink-3 transition-colors duration-fast ease-standard outline-none select-none hover:text-ink focus-visible:shadow-focus-inset data-[state=checked]:bg-surface data-[state=checked]:text-ink data-[state=checked]:shadow-2xs pointer-coarse:h-10 pointer-coarse:w-11 dark:data-[state=checked]:bg-secondary"
                    >
                        <Icon aria-hidden="true" className="size-3.5" strokeWidth={1.75} />
                    </DropdownMenuPrimitive.RadioItem>
                ))}
            </span>
        </DropdownMenuPrimitive.RadioGroup>
    );
}

export {
    DropdownMenu,
    DropdownMenuPortal,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuLabel,
    DropdownMenuItem,
    DropdownMenuCheckboxItem,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubTrigger,
    DropdownMenuSubContent,
    DropdownMenuSegments,
};
export type { DropdownMenuSegmentsProps };

export type DropdownMenuProps = React.ComponentProps<typeof DropdownMenu>;
export type DropdownMenuPortalProps = React.ComponentProps<typeof DropdownMenuPortal>;
export type DropdownMenuTriggerProps = React.ComponentProps<typeof DropdownMenuTrigger>;
export type DropdownMenuContentProps = React.ComponentProps<typeof DropdownMenuContent>;
export type DropdownMenuGroupProps = React.ComponentProps<typeof DropdownMenuGroup>;
export type DropdownMenuLabelProps = React.ComponentProps<typeof DropdownMenuLabel>;
export type DropdownMenuItemProps = React.ComponentProps<typeof DropdownMenuItem>;
export type DropdownMenuCheckboxItemProps = React.ComponentProps<typeof DropdownMenuCheckboxItem>;
export type DropdownMenuRadioGroupProps = React.ComponentProps<typeof DropdownMenuRadioGroup>;
export type DropdownMenuRadioItemProps = React.ComponentProps<typeof DropdownMenuRadioItem>;
export type DropdownMenuSeparatorProps = React.ComponentProps<typeof DropdownMenuSeparator>;
export type DropdownMenuShortcutProps = React.ComponentProps<typeof DropdownMenuShortcut>;
export type DropdownMenuSubProps = React.ComponentProps<typeof DropdownMenuSub>;
export type DropdownMenuSubTriggerProps = React.ComponentProps<typeof DropdownMenuSubTrigger>;
export type DropdownMenuSubContentProps = React.ComponentProps<typeof DropdownMenuSubContent>;
