'use client';

import * as React from 'react';
import { Slot } from 'radix-ui';

import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';

type SettingsLayoutProps = React.ComponentProps<'div'> & {
    /** The settings menu: a `SettingsNav`. */
    nav: React.ReactNode;
};

/**
 * The frame for settings pages inside the content area: the settings menu in a column beside the
 * page from `lg` up, and a scrolling row of links above it on narrower screens. The app's main
 * sidebar stays as it is.
 */
function SettingsLayout({ className, nav, children, ...props }: SettingsLayoutProps) {
    return (
        <div
            data-slot="settings-layout"
            className={cn('flex flex-col gap-6 lg:flex-row lg:items-start', className)}
            {...props}
        >
            <aside data-slot="settings-layout-nav" className="-mx-1 shrink-0 lg:sticky lg:top-0 lg:mx-0 lg:w-52">
                {nav}
            </aside>
            <div data-slot="settings-layout-content" className="flex min-w-0 flex-1 flex-col gap-6">
                {children}
            </div>
        </div>
    );
}

/** The settings menu. Below `lg` its groups run together as one scrolling row. */
function SettingsNav({ className, ...props }: React.ComponentProps<'nav'>) {
    return (
        <nav
            data-slot="settings-nav"
            aria-label="Settings"
            className={cn(
                'flex scroll-fade-x gap-1 overflow-x-auto border-b border-line-2 px-1 pb-2 lg:flex-col lg:gap-5 lg:overflow-visible lg:[mask-image:none] lg:border-0 lg:px-0 lg:pb-0',
                className,
            )}
            {...props}
        />
    );
}

type SettingsNavGroupProps = Omit<React.ComponentProps<'div'>, 'title'> & {
    /** The group's caption; hidden below `lg`, where the groups share one row. */
    label?: React.ReactNode;
};

/** A labelled group of settings links. */
function SettingsNavGroup({ className, label, children, ...props }: SettingsNavGroupProps) {
    const id = React.useId();

    return (
        <div
            data-slot="settings-nav-group"
            role="group"
            aria-labelledby={label ? id : undefined}
            className={cn('flex shrink-0 gap-1 lg:flex-col lg:gap-0.5', className)}
            {...props}
        >
            {label ? (
                <div id={id} className="hidden px-2 pb-1 text-meta font-medium text-ink-3 lg:block">
                    {label}
                </div>
            ) : null}
            {children}
        </div>
    );
}

type SettingsNavItemProps = React.ComponentProps<'a'> & {
    /** Style another element instead of the link of `LinkProvider`. */
    asChild?: boolean;
    /** The current page. */
    isActive?: boolean;
};

/** One settings link: an optional icon and a label. Goes through `LinkProvider`. */
function SettingsNavItem({ className, asChild = false, isActive, ...props }: SettingsNavItemProps) {
    const Comp = asChild ? Slot.Root : AppLink;

    return (
        <Comp
            data-slot="settings-nav-item"
            data-active={isActive || undefined}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
                'flex h-8 pointer-coarse:h-11 shrink-0 items-center gap-2 rounded-md px-2 text-body whitespace-nowrap text-ink-2 transition-colors duration-fast ease-standard outline-none',
                'hover:bg-hover hover:text-ink focus-visible:shadow-focus active:bg-pressed',
                'data-[active]:bg-hover data-[active]:font-medium data-[active]:text-ink',
                "[&>svg]:size-4 [&>svg]:shrink-0 data-[active]:[&>svg]:text-ink [&>svg:not([class*='text-'])]:text-ink-3",
                className,
            )}
            {...props}
        />
    );
}

export { SettingsLayout, SettingsNav, SettingsNavGroup, SettingsNavItem };
export type { SettingsLayoutProps, SettingsNavGroupProps, SettingsNavItemProps };

export type SettingsNavProps = React.ComponentProps<typeof SettingsNav>;
