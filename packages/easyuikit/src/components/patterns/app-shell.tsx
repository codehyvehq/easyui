'use client';

import * as React from 'react';

import { SettingsLayout } from './settings-layout.js';
import { SidebarInset, SidebarProvider } from '../ui/sidebar.js';
import { Skeleton } from '../ui/skeleton.js';
import type { SidebarProviderProps } from '../ui/sidebar.js';
import { cn } from '../../lib/utils.js';

type AppShellProps = Omit<SidebarProviderProps, 'children'> & {
    /** The rail, usually a {@link NavRail}. */
    rail: React.ReactNode;
    /** The top bar, usually an {@link AppHeader}. */
    header: React.ReactNode;
    /** A strip of one line above the whole frame, e.g. an `ImpersonationBanner`. It stays while the page scrolls. */
    banner?: React.ReactNode;
    /**
     * A settings menu (e.g. {@link SettingsMenu}) when the page is a settings page: the page then
     * sits in `SettingsLayout` beside it and runs to the page width.
     */
    settingsNav?: React.ReactNode;
    /** The page fills the frame, without margins, and its parts scroll by themselves. */
    isFilled?: boolean;
    /** Props of the scrolling content, the page's `<main>`, such as a router's scroll marker. */
    contentProps?: React.ComponentProps<'main'>;
    children: React.ReactNode;
};

/**
 * The frame every signed-in screen sits in: a rail, a top bar and the content column. The content
 * is held to the viewport so the top bar stays put and only the page scrolls; it keeps a reading
 * width (`max-w-5xl`), or the page width in settings. Takes `SidebarProvider`'s props (`open`,
 * `onOpenChange`, `persist`, …) to control the rail.
 */
function AppShell({ rail, header, banner, settingsNav, isFilled, contentProps, children, ...provider }: AppShellProps) {
    const content = React.useRef<HTMLElement>(null);

    return (
        <SidebarProvider
            {...provider}
            style={
                banner ? ({ '--banner-height': '2.25rem', ...provider.style } as React.CSSProperties) : provider.style
            }
            className={cn('pt-(--banner-height,0px)', provider.className)}
        >
            {banner && (
                <div
                    data-slot="app-shell-banner"
                    className="fixed inset-x-0 top-0 z-(--z-header) h-(--banner-height) overflow-hidden"
                >
                    {banner}
                </div>
            )}
            <a
                href="#content"
                onClick={(event) => {
                    event.preventDefault();
                    content.current?.focus();
                }}
                className="fixed top-2 left-2 z-(--z-tooltip) -translate-y-20 rounded-md bg-navy px-3 py-2 text-body font-medium text-navy-foreground outline-none focus:translate-y-0 focus-visible:shadow-focus"
            >
                Skip to content
            </a>
            {rail}

            <SidebarInset className="h-[calc(100svh-var(--banner-height,0px))] min-w-0 overflow-hidden md:h-[calc(100svh-1rem-var(--banner-height,0px))]">
                {header}

                <main
                    ref={content}
                    id="content"
                    tabIndex={-1}
                    data-slot="app-shell-content"
                    className={cn(
                        'relative min-h-0 min-w-0 flex-1 outline-none',
                        isFilled
                            ? 'overflow-hidden'
                            : 'overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-6 sm:px-6',
                    )}
                    {...contentProps}
                >
                    {isFilled ? (
                        children
                    ) : (
                        <div
                            className={cn(
                                'mx-auto flex w-full flex-col gap-6',
                                settingsNav ? 'max-w-page' : 'max-w-5xl',
                            )}
                        >
                            {settingsNav ? <SettingsLayout nav={settingsNav}>{children}</SettingsLayout> : children}
                        </div>
                    )}
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
}

type AppShellSkeletonProps = Omit<React.ComponentProps<'div'>, 'children'> & {
    /** Draw the rail collapsed to icons, as the shell will open. */
    collapsed?: boolean;
    /** The loading status's accessible name. */
    label?: string;
};

/**
 * The shell's shape while the first screen loads: the rail (its header, Search and a few rows),
 * the inset panel with its top bar, and a page heading and block. It needs no provider, so a
 * router can show it before the shell's data is ready. On phones the rail is hidden, as in the
 * shell.
 */
function AppShellSkeleton({ collapsed = false, label = 'Loading', className, ...props }: AppShellSkeletonProps) {
    return (
        <div
            data-slot="app-shell-skeleton"
            role="status"
            aria-label={label}
            aria-busy="true"
            className={cn('flex min-h-svh w-full bg-sidebar', className)}
            {...props}
        >
            <div className={cn('hidden shrink-0 flex-col gap-2 p-2 md:flex', collapsed ? 'w-14' : 'w-64')}>
                <div className="flex h-12 items-center gap-2 px-2">
                    <Skeleton className="size-8 shrink-0 rounded-md" />
                    {!collapsed && (
                        <div className="flex flex-1 flex-col gap-1.5">
                            <Skeleton className="h-3.5 w-24" />
                            <Skeleton className="h-3 w-16" />
                        </div>
                    )}
                </div>
                <Skeleton className={collapsed ? 'mx-1.5 size-7' : 'h-8'} />
                {[0, 1, 2].map((row) => (
                    <Skeleton key={row} className={collapsed ? 'mx-1.5 size-7' : 'h-7'} />
                ))}
            </div>

            <div className="flex h-svh min-w-0 flex-1 flex-col bg-surface md:m-2 md:ml-0 md:h-[calc(100svh-1rem)] md:rounded-panel md:border md:border-line md:shadow-2xs">
                <div className="flex h-header shrink-0 items-center gap-3 border-b border-line-2 px-3 sm:px-4">
                    <Skeleton className="size-7" />
                    <Skeleton className="h-4 w-28" />
                </div>
                <div className="px-4 py-6 sm:px-6">
                    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
                        <Skeleton className="h-8 w-56" />
                        <Skeleton className="h-40 w-full rounded-card" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export { AppShell, AppShellSkeleton };
export type { AppShellProps, AppShellSkeletonProps };
