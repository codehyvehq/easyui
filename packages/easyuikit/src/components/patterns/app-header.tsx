import * as React from 'react';

import { Badge } from '../ui/badge.js';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from '../ui/breadcrumb.js';
import { Button } from '../ui/button.js';
import { Separator } from '../ui/separator.js';
import { SidebarTrigger } from '../ui/sidebar.js';
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip.js';
import { AppLink } from '../../lib/link.js';
import type { Crumb, NavIcon } from '../../lib/navigation.js';

type AppHeaderProps = {
    /** The breadcrumb, e.g. from `breadcrumbTrail`; the last crumb is the current page. */
    trail: ReadonlyArray<Crumb>;
    /** The area's actions on the right, e.g. {@link TopBarIconLink}s. */
    actions?: React.ReactNode;
};

/**
 * The top bar inside an {@link AppShell}: the rail toggle and breadcrumb on the left, the area's
 * actions on the right. Search lives in the rail.
 */
function AppHeader({ trail, actions }: AppHeaderProps) {
    return (
        <header
            data-slot="app-header"
            className="flex h-header shrink-0 items-center justify-between gap-2 border-b border-line-2 px-3 sm:px-4"
        >
            <div className="flex min-w-0 items-center gap-2">
                <SidebarTrigger className="-ml-1" />
                <Separator orientation="vertical" className="mr-1 h-4!" />

                <Breadcrumb className="min-w-0">
                    <BreadcrumbList className="flex-nowrap">
                        {trail.map((crumb, index) => {
                            const last = index === trail.length - 1;

                            return (
                                <React.Fragment key={`${index}-${crumb.label}`}>
                                    {index > 0 && <BreadcrumbSeparator />}
                                    <BreadcrumbItem className={last || index > 0 ? 'min-w-0' : 'flex-none'}>
                                        {crumb.href ? (
                                            <BreadcrumbLink
                                                asChild
                                                className="pointer-coarse:-mx-1.5 pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center pointer-coarse:px-1.5"
                                            >
                                                <AppLink href={crumb.href}>
                                                    <span className="truncate">{crumb.label}</span>
                                                </AppLink>
                                            </BreadcrumbLink>
                                        ) : (
                                            <BreadcrumbPage className="truncate">{crumb.label}</BreadcrumbPage>
                                        )}
                                    </BreadcrumbItem>
                                </React.Fragment>
                            );
                        })}
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            {/* A long path is cut for them. */}
            <div data-slot="app-header-actions" className="flex shrink-0 items-center justify-end gap-1">
                {actions}
            </div>
        </header>
    );
}

type TopBarIconLinkProps = {
    href: string;
    label: string;
    icon: NavIcon;
    /** The current page. */
    active?: boolean;
    /** Unread items; a badge shows from 1, "9+" above 9. */
    count?: number;
};

/** A top-bar icon link to a screen outside the rail (Messages, Notifications), with a tooltip. */
function TopBarIconLink({ href, label, icon: Icon, active = false, count = 0 }: TopBarIconLinkProps) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="relative data-[current=true]:bg-hover data-[current=true]:text-ink"
                    data-current={active}
                >
                    <AppLink
                        href={href}
                        aria-label={count > 0 ? `${label}, ${count} unread` : label}
                        aria-current={active ? 'page' : undefined}
                    >
                        <Icon strokeWidth={1.75} />
                        {count > 0 && (
                            <Badge
                                tone="danger"
                                variant="solid"
                                size="sm"
                                className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-caption tabular-nums ring-2 ring-surface"
                            >
                                {count > 9 ? '9+' : count}
                            </Badge>
                        )}
                    </AppLink>
                </Button>
            </TooltipTrigger>
            <TooltipContent>{label}</TooltipContent>
        </Tooltip>
    );
}

export { AppHeader, TopBarIconLink };
export type { AppHeaderProps, TopBarIconLinkProps };
