'use client';

import * as React from 'react';
import { ChevronDownIcon, EllipsisIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuShortcut,
    ContextMenuTrigger,
} from '../ui/context-menu.js';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu.js';

/**
 * One action in a row's menu. A label that opens a dialog ends in an ellipsis ("Rename…"); one
 * that acts at once does not.
 */
type RowMenuItem = {
    label: string;
    icon?: LucideIcon;
    onSelect: () => void;
    /** Delete-style action: shown in the danger tone. */
    destructive?: boolean;
    /** Draw a separator above this item, starting a new group. */
    separator?: boolean;
    disabled?: boolean;
    /** It moves the focus itself, so it runs once the menu has closed, as one that opens a dialog. */
    movesFocus?: boolean;
    /** Keyboard hint shown at the end, e.g. "⌘D". */
    shortcut?: string;
};

type MenuParts = {
    Item: typeof DropdownMenuItem | typeof ContextMenuItem;
    Separator: typeof DropdownMenuSeparator | typeof ContextMenuSeparator;
    Shortcut: typeof DropdownMenuShortcut | typeof ContextMenuShortcut;
};

/** Renders the items into whichever menu holds them, so both menus stay the same. */
function renderItems(items: ReadonlyArray<RowMenuItem>, parts: MenuParts, onPick: (item: RowMenuItem) => void) {
    const { Item, Separator, Shortcut } = parts;
    return items.map((item, index) => (
        <React.Fragment key={item.label}>
            {item.separator && index > 0 ? <Separator /> : null}
            <Item
                variant={item.destructive ? 'destructive' : 'default'}
                disabled={item.disabled}
                onSelect={() => onPick(item)}
            >
                {item.icon ? <item.icon strokeWidth={1.75} aria-hidden="true" /> : null}
                <span className="truncate">{item.label}</span>
                {item.shortcut ? <Shortcut>{item.shortcut}</Shortcut> : null}
            </Item>
        </React.Fragment>
    ));
}

/**
 * Runs an item that opens a dialog (its label ends in "…") once the menu has closed, and leaves
 * focus with that dialog. Run while the menu is still closing, the menu would take focus back from
 * the dialog's first field, blurring it and marking it touched. Other items run at once.
 */
function useDialogFocus() {
    const pending = React.useRef<(() => void) | null>(null);
    const onPick = (item: RowMenuItem) => {
        if (item.label.endsWith('…') || item.movesFocus) pending.current = item.onSelect;
        else item.onSelect();
    };
    const onCloseAutoFocus = (event: Event) => {
        const run = pending.current;
        pending.current = null;
        if (!run) return;
        event.preventDefault();
        // The dialog gives focus back to what has it now.
        const button = (event.target as HTMLElement).getAttribute('aria-labelledby');
        if (button) document.getElementById(button)?.focus({ preventScroll: true });
        run();
    };
    return { onPick, onCloseAutoFocus };
}

type RowActionsMenuProps = {
    /** Names the button, e.g. "Actions for Sam Rivera". */
    label: string;
    items: ReadonlyArray<RowMenuItem>;
    /** Which edge of the button the menu lines up with. Defaults to `end`. */
    align?: 'start' | 'end';
    className?: string;
    /** Called when the menu opens or closes, e.g. to keep the row highlighted. */
    onOpenChange?: (open: boolean) => void;
};

/**
 * A row's "More actions" button: an ellipsis that opens the actions. Inside a
 * {@link RowWithMenu} it shows while the row is hovered or focused, or the menu is open, unless
 * the row shows it always. Clicks
 * on it never reach the row.
 */
function RowActionsMenu({ label, items, align = 'end', className, onOpenChange }: RowActionsMenuProps) {
    const { onPick, onCloseAutoFocus } = useDialogFocus();
    if (items.length === 0) return null;
    const stop = (event: React.SyntheticEvent) => event.stopPropagation();

    return (
        <DropdownMenu modal={false} onOpenChange={onOpenChange}>
            <DropdownMenuTrigger asChild>
                <Button
                    data-slot="row-actions-trigger"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={label}
                    onClick={stop}
                    onPointerDown={stop}
                    onKeyDown={stop}
                    className={cn('text-ink-3 data-[state=open]:bg-hover data-[state=open]:text-ink', className)}
                >
                    <EllipsisIcon className="size-4" strokeWidth={1.75} />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={align} className="w-52" onClick={stop} onCloseAutoFocus={onCloseAutoFocus}>
                {renderItems(
                    items,
                    {
                        Item: DropdownMenuItem,
                        Separator: DropdownMenuSeparator,
                        Shortcut: DropdownMenuShortcut,
                    },
                    onPick,
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

type SplitButtonMenuProps = {
    /** Names the button, e.g. "More coupon actions". */
    label: string;
    items: ReadonlyArray<RowMenuItem>;
    /** Which edge of the button the menu lines up with. Defaults to `end`. */
    align?: 'start' | 'end';
    /** The same as the action beside it. */
    variant?: 'default' | 'outline';
    /** The same as the action beside it. */
    size?: 'sm' | 'md';
};

/**
 * The chevron of a `SplitButton`: it opens the same menu a row's {@link RowActionsMenu} does, with
 * the same items, width and dialog focus.
 */
function SplitButtonMenu({ label, items, align = 'end', variant = 'default', size = 'md' }: SplitButtonMenuProps) {
    const { onPick, onCloseAutoFocus } = useDialogFocus();
    if (items.length === 0) return null;

    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
                <Button variant={variant} size={size === 'sm' ? 'icon-sm' : 'icon'} aria-label={label}>
                    <ChevronDownIcon strokeWidth={1.75} />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={align} className="w-52" onCloseAutoFocus={onCloseAutoFocus}>
                {renderItems(
                    items,
                    {
                        Item: DropdownMenuItem,
                        Separator: DropdownMenuSeparator,
                        Shortcut: DropdownMenuShortcut,
                    },
                    onPick,
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

type MenuButtonProps = {
    /** What the button says, e.g. "New". */
    label: string;
    items: ReadonlyArray<RowMenuItem>;
    /** Which edge of the button the menu lines up with. Defaults to `end`. */
    align?: 'start' | 'end';
};

/** A primary button that opens a choice of actions, for a page that can add more than one thing. */
function MenuButton({ label, items, align = 'end' }: MenuButtonProps) {
    const { onPick, onCloseAutoFocus } = useDialogFocus();

    return (
        <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
                <Button>
                    {label}
                    <ChevronDownIcon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align={align} className="w-52" onCloseAutoFocus={onCloseAutoFocus}>
                {renderItems(
                    items,
                    {
                        Item: DropdownMenuItem,
                        Separator: DropdownMenuSeparator,
                        Shortcut: DropdownMenuShortcut,
                    },
                    onPick,
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

type RowContextMenuProps = {
    items: ReadonlyArray<RowMenuItem>;
    /** Called when the menu opens or closes. */
    onOpenChange?: (open: boolean) => void;
    /** The row. It must forward refs and props; a DOM element does. */
    children: React.ReactElement;
};

/** Opens the same actions on right-click, at the pointer. Without items the browser menu stays. */
function RowContextMenu({ items, onOpenChange, children }: RowContextMenuProps) {
    const { onPick, onCloseAutoFocus } = useDialogFocus();
    if (items.length === 0) return children;
    return (
        <ContextMenu modal={false} onOpenChange={onOpenChange}>
            <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
            <ContextMenuContent className="w-52" onCloseAutoFocus={onCloseAutoFocus}>
                {renderItems(
                    items,
                    {
                        Item: ContextMenuItem,
                        Separator: ContextMenuSeparator,
                        Shortcut: ContextMenuShortcut,
                    },
                    onPick,
                )}
            </ContextMenuContent>
        </ContextMenu>
    );
}

type RowWithMenuProps = React.ComponentProps<'div'> & {
    /** The row's actions, for both the ⋯ button and the right-click menu. */
    items: ReadonlyArray<RowMenuItem>;
    /** Names the ⋯ button, e.g. "Actions for Sam Rivera". */
    menuLabel: string;
    /**
     * When the ⋯ button shows: on `hover` or focus (the default), or `always`. With `always`, a
     * row without actions keeps the button's space so the columns stay lined up.
     */
    menuVisibility?: 'hover' | 'always';
};

/**
 * A list row with its actions behind a ⋯ button that appears on hover or focus (or always, with
 * `menuVisibility="always"`), and the same actions on right-click. Give it `onClick` to open the record; the menu never triggers it.
 */
function RowWithMenu({
    className,
    items,
    menuLabel,
    menuVisibility = 'hover',
    children,
    onClick,
    ...props
}: RowWithMenuProps) {
    const [open, setOpen] = React.useState(false);
    const [contextOpen, setContextOpen] = React.useState(false);
    const active = open || contextOpen;

    return (
        <RowContextMenu items={items} onOpenChange={setContextOpen}>
            <div
                data-slot="row-with-menu"
                data-active={active || undefined}
                onClick={onClick}
                className={cn(
                    'group/row flex min-h-12 items-center gap-3 px-4 py-3 transition-colors duration-fast ease-standard data-[active]:bg-hover-subtle',
                    onClick && 'cursor-pointer hover:bg-hover-subtle',
                    className,
                )}
                {...props}
            >
                <div className="flex min-w-0 flex-1 items-center gap-3">{children}</div>
                {menuVisibility === 'always' && items.length === 0 ? (
                    <span aria-hidden className="size-7 flex-none" />
                ) : (
                    <RowActionsMenu
                        label={menuLabel}
                        items={items}
                        onOpenChange={setOpen}
                        className={cn(
                            menuVisibility === 'hover' &&
                                'opacity-0 group-focus-within/row:opacity-100 group-hover/row:opacity-100 focus-visible:opacity-100 data-[state=open]:opacity-100 [@media(hover:none)]:opacity-100',
                            active && 'opacity-100',
                        )}
                    />
                )}
            </div>
        </RowContextMenu>
    );
}

export { RowWithMenu, RowActionsMenu, RowContextMenu, SplitButtonMenu, MenuButton };
export type {
    RowMenuItem,
    RowWithMenuProps,
    RowActionsMenuProps,
    RowContextMenuProps,
    SplitButtonMenuProps,
    MenuButtonProps,
};
