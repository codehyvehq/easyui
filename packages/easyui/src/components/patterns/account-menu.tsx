'use client';

import * as React from 'react';
import { Check, ChevronsUpDown, LogOut, Plus } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage, getInitials } from '../ui/avatar.js';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '../ui/dropdown-menu.js';
import { SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from '../ui/sidebar.js';
import { useMenuFocusFix } from '../../hooks/use-menu-focus-fix.js';
import { AppLink } from '../../lib/link.js';

/**
 * Runs a row's action once the menu has closed and focus is back on its trigger. A dialog or drawer
 * opened from a row then takes focus cleanly and returns it to the trigger when it closes.
 */
const AfterCloseContext = React.createContext<((action: () => void) => void) | null>(null);

/** The signed-in person, as the menu shows them. */
type AccountMenuUser = { name: string; email: string; avatar?: string | null };

type SidebarAccountMenuProps = {
    /** Names the area: the workspace's or the product's name. */
    title: string;
    /** A line under the title, e.g. the plan. */
    subtitle?: string;
    /** The area's mark, e.g. a {@link BrandMark} sized `size-8 rounded-md`. */
    mark: React.ReactNode;
    user: AccountMenuUser;
    onSignOut: () => void;
    /** Defaults to "Sign out". */
    signOutLabel?: string;
    /** Disables Sign out while signing out. */
    signingOut?: boolean;
    /**
     * What the trigger does, read by screen readers after its title and subtitle, e.g. "switch
     * workspace". The visible text stays the start of the name, as speech input expects.
     */
    triggerHint?: string;
    /** The area's own rows between the person and Sign out: {@link AccountMenuLink}s, submenus. */
    children?: React.ReactNode;
};

/**
 * The menu at the top of a rail: a trigger naming the area, then the person, the area's own rows,
 * and Sign out. It opens beside the rail when the rail is collapsed to icons.
 */
function SidebarAccountMenu({
    title,
    subtitle,
    mark,
    user,
    onSignOut,
    signOutLabel = 'Sign out',
    signingOut = false,
    triggerHint,
    children,
}: SidebarAccountMenuProps) {
    const { isMobile, state } = useSidebar();
    const focusFix = useMenuFocusFix();
    const trigger = React.useRef<HTMLButtonElement>(null);
    const afterClose = React.useRef<(() => void) | null>(null);
    const runAfterClose = React.useCallback((action: () => void) => {
        afterClose.current = action;
    }, []);

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <SidebarMenuButton
                            ref={trigger}
                            size="lg"
                            tooltip={title}
                            className="data-[state=open]:bg-hover"
                        >
                            {/* The title names the area; the mark only repeats it. */}
                            <span aria-hidden="true" className="contents">
                                {mark}
                            </span>
                            <span className="grid min-w-0 flex-1 text-left">
                                <span className="truncate font-medium text-ink">{title}</span>
                                {/* Keeps "Acme Workspace" two words in the accessible name; a grid ignores it. */}
                                {subtitle && ' '}
                                {subtitle && <span className="truncate text-meta text-ink-3">{subtitle}</span>}
                            </span>
                            {triggerHint && <span className="sr-only">, {triggerHint}</span>}
                            <ChevronsUpDown className="ml-auto" />
                        </SidebarMenuButton>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent
                        side={!isMobile && state === 'collapsed' ? 'right' : 'bottom'}
                        align="start"
                        sideOffset={4}
                        className="w-(--radix-dropdown-menu-trigger-width) min-w-60"
                        {...focusFix}
                        onCloseAutoFocus={(event) => {
                            focusFix.onCloseAutoFocus(event);
                            const action = afterClose.current;
                            if (!action) return;
                            afterClose.current = null;
                            // A dialog returns focus to whatever held it when it opened: make that the trigger.
                            event.preventDefault();
                            trigger.current?.focus({ preventScroll: true });
                            action();
                        }}
                    >
                        <DropdownMenuLabel className="flex items-center gap-2.5 px-2 py-1.5 font-normal">
                            <Avatar aria-hidden="true">
                                {user.avatar && <AvatarImage src={user.avatar} alt="" />}
                                <AvatarFallback>{getInitials(user.name || user.email)}</AvatarFallback>
                            </Avatar>
                            <span className="grid min-w-0 flex-1">
                                <span className="truncate text-body font-medium text-ink">{user.name}</span>
                                <span className="truncate text-meta text-ink-3">{user.email}</span>
                            </span>
                        </DropdownMenuLabel>

                        <DropdownMenuSeparator />

                        <AfterCloseContext.Provider value={runAfterClose}>{children}</AfterCloseContext.Provider>

                        {children && <DropdownMenuSeparator />}

                        <DropdownMenuItem disabled={signingOut} onSelect={onSignOut}>
                            <LogOut strokeWidth={1.75} />
                            {signOutLabel}
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}

/** One link row of an account menu, through `LinkProvider`. */
function AccountMenuLink({
    href,
    icon: Icon,
    children,
}: {
    href: string;
    icon: LucideIcon;
    children: React.ReactNode;
}) {
    return (
        <DropdownMenuItem asChild>
            <AppLink href={href}>
                <Icon strokeWidth={1.75} />
                {children}
            </AppLink>
        </DropdownMenuItem>
    );
}

/** A row that opens a submenu of links, such as Developer; nothing when it has no links. */
function AccountSubmenu({
    label,
    icon: Icon,
    items,
}: {
    label: string;
    icon: LucideIcon;
    items: ReadonlyArray<{ href: string; label: string; icon: LucideIcon }>;
}) {
    if (items.length === 0) return null;

    return (
        <DropdownMenuSub>
            <DropdownMenuSubTrigger>
                <Icon strokeWidth={1.75} />
                {label}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="min-w-48">
                {items.map((item) => (
                    <AccountMenuLink key={item.href} href={item.href} icon={item.icon}>
                        {item.label}
                    </AccountMenuLink>
                ))}
            </DropdownMenuSubContent>
        </DropdownMenuSub>
    );
}

type SwitcherSubmenuProps = {
    /** The row's label, e.g. "Switch workspace". */
    label: string;
    icon: LucideIcon;
    /** The places to switch to, each opened by its `href`, or by `onSwitch` when it has none. */
    items: ReadonlyArray<{ id: string; name: string; href?: string }>;
    /** Switches to a place that has no address of its own. */
    onSwitch?: (id: string) => void;
    /** The current one's `id`; it is ticked and not a link. */
    currentId?: string;
    /**
     * Adds the create row, e.g. "New workspace", which calls this. Inside a
     * {@link SidebarAccountMenu} it runs once the menu has closed, so it can open a drawer.
     */
    onCreate?: () => void;
    createLabel?: string;
};

/**
 * A submenu that switches between workspaces (or any set of places): each with its initials, the
 * current one ticked, then an optional create row.
 */
function SwitcherSubmenu({
    label,
    icon: Icon,
    items,
    onSwitch,
    currentId,
    onCreate,
    createLabel = 'New',
}: SwitcherSubmenuProps) {
    const runAfterClose = React.useContext(AfterCloseContext);

    return (
        <DropdownMenuSub>
            <DropdownMenuSubTrigger>
                <Icon strokeWidth={1.75} />
                {label}
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent className="min-w-56">
                {items.map((item) => {
                    const active = item.id === currentId;
                    const content = (
                        <>
                            <Avatar aria-hidden="true" size="xs" shape="square">
                                <AvatarFallback>{getInitials(item.name)}</AvatarFallback>
                            </Avatar>
                            <span className="truncate">{item.name}</span>
                            {active && <Check strokeWidth={1.75} className="ml-auto text-ink" />}
                        </>
                    );

                    return active ? (
                        <DropdownMenuItem
                            key={item.id}
                            aria-current="page"
                            onSelect={(event) => event.preventDefault()}
                        >
                            {content}
                        </DropdownMenuItem>
                    ) : item.href === undefined ? (
                        <DropdownMenuItem key={item.id} onSelect={() => onSwitch?.(item.id)}>
                            {content}
                        </DropdownMenuItem>
                    ) : (
                        <DropdownMenuItem key={item.id} asChild>
                            <AppLink href={item.href}>{content}</AppLink>
                        </DropdownMenuItem>
                    );
                })}

                {onCreate && items.length > 0 && <DropdownMenuSeparator />}

                {onCreate && (
                    <DropdownMenuItem onSelect={() => (runAfterClose ? runAfterClose(onCreate) : onCreate())}>
                        <Plus strokeWidth={1.75} />
                        {createLabel}
                    </DropdownMenuItem>
                )}
            </DropdownMenuSubContent>
        </DropdownMenuSub>
    );
}

export { AccountMenuLink, AccountSubmenu, SidebarAccountMenu, SwitcherSubmenu };
export type { AccountMenuUser, SidebarAccountMenuProps, SwitcherSubmenuProps };

export type AccountMenuLinkProps = React.ComponentProps<typeof AccountMenuLink>;
export type AccountSubmenuProps = React.ComponentProps<typeof AccountSubmenu>;
