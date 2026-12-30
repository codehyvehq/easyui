'use client';

import * as React from 'react';
import { Command, Search } from 'lucide-react';

import { Kbd } from '../ui/kbd.js';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
    useSidebar,
} from '../ui/sidebar.js';
import { AppLink } from '../../lib/link.js';
import { activeItem, navItems } from '../../lib/navigation.js';
import type { NavGroup, NavItem } from '../../lib/navigation.js';

type NavRailProps = {
    /** The top of the rail, e.g. a {@link SidebarOrganizationSwitcher} or {@link SidebarAccountMenu}. */
    header?: React.ReactNode;
    /** The menu, already filtered for the viewer. */
    groups: ReadonlyArray<NavGroup>;
    /** Rows pinned to the foot of the rail above `footer`, such as Settings. */
    footerGroups?: ReadonlyArray<NavGroup>;
    /** The current URL (a query string can pick a tab); picks the active row. */
    currentPath: string;
    /** Shows the Search field under the header, which calls this (open a command palette). */
    onSearch?: () => void;
    /** The foot of the rail, e.g. a {@link SidebarUserMenu}. */
    footer?: React.ReactNode;
};

/**
 * The app's rail: the inset sidebar at its standard 16rem, collapsible to icons, with the area's
 * menu under its header and an optional Search field. Every area draws its menu with it, so rows,
 * spacing and the active row match wherever the user is. Links go through `LinkProvider`.
 */
function NavRail({ header, groups, footerGroups = [], currentPath, onSearch, footer }: NavRailProps) {
    // One active row across the menu and the foot rows.
    const current = activeItem(currentPath, navItems([...groups, ...footerGroups]))?.href;

    return (
        <Sidebar variant="inset" collapsible="icon">
            {(header || onSearch) && (
                <SidebarHeader>
                    {header}
                    {onSearch && <NavRailSearch onSearch={onSearch} />}
                </SidebarHeader>
            )}
            <nav aria-label="Main" className="flex min-h-0 flex-1 flex-col">
                {/* The fade says that a long menu goes on. */}
                <SidebarContent className="scroll-fade-y">
                    <NavRailGroups groups={groups} currentPath={currentPath} current={current} />
                </SidebarContent>
                {footerGroups.length > 0 && (
                    <SidebarFooter>
                        <NavRailGroups
                            groups={footerGroups}
                            currentPath={currentPath}
                            current={current}
                            className="p-0"
                        />
                    </SidebarFooter>
                )}
            </nav>
            {footer && <SidebarFooter>{footer}</SidebarFooter>}
            <SidebarRail />
        </Sidebar>
    );
}

/**
 * The rail's menu groups, each under its label, with the current page's row active: the one whose
 * href, tabs or `match` prefixes fit `currentPath` best, or the given `current` href.
 */
function NavRailGroups({
    groups,
    currentPath,
    current = activeItem(currentPath, navItems(groups))?.href,
    className,
}: {
    groups: ReadonlyArray<NavGroup>;
    currentPath: string;
    current?: string;
    className?: string;
}) {
    return groups
        .filter((group) => group.items.length > 0)
        .map((group, index) => (
            <SidebarGroup key={group.label ?? index} className={className}>
                {group.label && <SidebarGroupLabel>{group.label}</SidebarGroupLabel>}
                <SidebarGroupContent>
                    <SidebarMenu>
                        {group.items.map((item) => (
                            <NavRailLink key={item.href} item={item} active={item.href === current} />
                        ))}
                    </SidebarMenu>
                </SidebarGroupContent>
            </SidebarGroup>
        ));
}

/** A field-like button under the rail's header that runs `onSearch`; ⌘K is shown as its hint. */
function NavRailSearch({ onSearch }: { onSearch: () => void }) {
    const { isMobile, setOpenMobile } = useSidebar();

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                    tooltip="Search (⌘K)"
                    aria-keyshortcuts="Meta+K Control+K"
                    onClick={() => {
                        if (isMobile) setOpenMobile(false);
                        onSearch();
                    }}
                    className="border border-line bg-surface text-ink-3 shadow-2xs group-data-[collapsible=icon]:border-0 group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:shadow-none hover:bg-surface hover:text-ink-2"
                >
                    <Search strokeWidth={1.75} />
                    <span className="flex-1">Search</span>
                    {/* The SVG command mark rather than the ⌘ glyph, which Inter lacks. The shortcut is
              announced through aria-keyshortcuts, so the hint is hidden from screen readers. */}
                    <Kbd aria-hidden="true" className="gap-0.5 group-data-[collapsible=icon]:hidden">
                        <Command className="size-2.5" strokeWidth={2} />K
                    </Kbd>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}

/**
 * One rail row: icon and label, its count when there is one, a tooltip when collapsed; closes the
 * sheet on phones.
 */
function NavRailLink({ item, active }: { item: NavItem; active: boolean }) {
    const { isMobile, setOpenMobile } = useSidebar();

    return (
        <SidebarMenuItem>
            <SidebarMenuButton asChild isActive={active} tooltip={item.label}>
                <AppLink
                    href={item.href}
                    onClick={() => isMobile && setOpenMobile(false)}
                    aria-label={
                        item.badge ? [`${item.label},`, item.badge, item.badgeLabel].join(' ').trim() : undefined
                    }
                >
                    {item.icon ? <item.icon strokeWidth={1.75} /> : null}
                    <span>{item.label}</span>
                </AppLink>
            </SidebarMenuButton>
            {item.badge ? <SidebarMenuBadge aria-hidden="true">{item.badge}</SidebarMenuBadge> : null}
        </SidebarMenuItem>
    );
}

export { NavRail, NavRailGroups, NavRailLink, NavRailSearch };
export type { NavRailProps };

export type NavRailGroupsProps = React.ComponentProps<typeof NavRailGroups>;
export type NavRailLinkProps = React.ComponentProps<typeof NavRailLink>;
export type NavRailSearchProps = React.ComponentProps<typeof NavRailSearch>;
