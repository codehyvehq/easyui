'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { PanelLeftIcon } from 'lucide-react';
import { Slot } from 'radix-ui';

import { AppLink } from '../../lib/link.js';
import { useHydrated } from '../../hooks/use-hydrated.js';
import { cn } from '../../lib/utils.js';
import { useIsMobile } from '../../hooks/use-mobile.js';
import { Button } from './button.js';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from './sheet.js';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip.js';

const STORAGE_KEY = 'sidebar:open';
const SIDEBAR_WIDTH = '16rem';
const SIDEBAR_WIDTH_MOBILE = '17rem';
const SIDEBAR_WIDTH_ICON = '3.5rem';
const KEYBOARD_SHORTCUT = 'b';

type SidebarContextValue = {
    /** Desktop state: `expanded` or `collapsed`. */
    state: 'expanded' | 'collapsed';
    open: boolean;
    setOpen: (open: boolean) => void;
    openMobile: boolean;
    setOpenMobile: (open: boolean) => void;
    isMobile: boolean;
    toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

/** Reads and controls the nearest {@link SidebarProvider}. */
function useSidebar() {
    const context = React.useContext(SidebarContext);
    if (!context) throw new Error('useSidebar must be used within a SidebarProvider.');
    return context;
}

/** 50 to 89%, different from row to row but the same on a server and in the browser. */
function skeletonWidth(id: string) {
    const sum = [...id].reduce((total, letter) => (total * 31 + letter.charCodeAt(0)) % 9973, 0);
    return `${(sum % 40) + 50}%`;
}

function readStoredOpen(): boolean | undefined {
    try {
        const value = window.localStorage.getItem(STORAGE_KEY);
        return value === null ? undefined : value === 'true';
    } catch {
        return undefined;
    }
}

type SidebarProviderProps = React.ComponentProps<'div'> & {
    /** Initial desktop state when uncontrolled. A stored preference wins when `persist` is on. */
    defaultOpen?: boolean;
    /** Controlled desktop state. */
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Remember the desktop state in localStorage. Defaults to `true`. */
    persist?: boolean;
};

/**
 * Owns the sidebar's open state and the app shell layout. Wrap the whole shell:
 * `<SidebarProvider><Sidebar /><SidebarInset /></SidebarProvider>`. ⌘B / Ctrl+B toggles it.
 */
function SidebarProvider({
    defaultOpen = true,
    open: openProp,
    onOpenChange,
    persist = true,
    className,
    style,
    children,
    ...props
}: SidebarProviderProps) {
    const isMobile = useIsMobile();
    const [openMobile, setOpenMobile] = React.useState(false);
    const [internalOpen, setInternalOpen] = React.useState<boolean>();
    const hydrated = useHydrated();
    const storedOpen = React.useMemo(() => (hydrated && persist ? readStoredOpen() : undefined), [hydrated, persist]);
    const open = openProp ?? internalOpen ?? storedOpen ?? defaultOpen;

    const setOpen = React.useCallback(
        (value: boolean) => {
            if (onOpenChange) onOpenChange(value);
            if (openProp === undefined) setInternalOpen(value);
            if (persist) {
                try {
                    window.localStorage.setItem(STORAGE_KEY, String(value));
                } catch {
                    // Storage can be unavailable (private mode); the state still works.
                }
            }
        },
        [onOpenChange, openProp, persist],
    );

    const toggleSidebar = React.useCallback(() => {
        if (isMobile) setOpenMobile((value) => !value);
        else setOpen(!open);
    }, [isMobile, open, setOpen]);

    React.useEffect(() => {
        function onKeyDown(event: KeyboardEvent) {
            // Such as a text field that makes text bold with it.
            if (event.defaultPrevented) return;
            if (event.key === KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey) && !event.altKey) {
                event.preventDefault();
                toggleSidebar();
            }
        }
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [toggleSidebar]);

    const state = open ? 'expanded' : 'collapsed';
    const context = React.useMemo<SidebarContextValue>(
        () => ({
            state,
            open,
            setOpen,
            isMobile,
            openMobile,
            setOpenMobile,
            toggleSidebar,
        }),
        [state, open, setOpen, isMobile, openMobile, toggleSidebar],
    );

    return (
        <SidebarContext.Provider value={context}>
            <div
                data-slot="sidebar-wrapper"
                style={
                    {
                        '--sidebar-width': SIDEBAR_WIDTH,
                        '--sidebar-width-icon': SIDEBAR_WIDTH_ICON,
                        ...style,
                    } as React.CSSProperties
                }
                className={cn('group/sidebar-wrapper flex min-h-svh w-full bg-sidebar', className)}
                {...props}
            >
                {children}
            </div>
        </SidebarContext.Provider>
    );
}

type SidebarProps = React.ComponentProps<'div'> & {
    side?: 'left' | 'right';
    /** `sidebar` sits flush with a border; `inset` puts content on a raised card; `floating` lifts the rail. */
    variant?: 'sidebar' | 'floating' | 'inset';
    /** `offcanvas` slides away, `icon` collapses to a rail of icons, `none` is fixed. */
    collapsible?: 'offcanvas' | 'icon' | 'none';
};

/** The navigation column. On phones it becomes a sheet opened by {@link SidebarTrigger}. */
function Sidebar({
    side = 'left',
    variant = 'sidebar',
    collapsible = 'icon',
    className,
    children,
    ...props
}: SidebarProps) {
    const { isMobile, state, openMobile, setOpenMobile } = useSidebar();

    if (collapsible === 'none') {
        return (
            <div
                data-slot="sidebar"
                className={cn('flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground', className)}
                {...props}
            >
                {children}
            </div>
        );
    }

    if (isMobile) {
        return (
            <Sheet open={openMobile} onOpenChange={setOpenMobile}>
                <SheetContent
                    data-sidebar="sidebar"
                    data-slot="sidebar"
                    data-mobile="true"
                    side={side}
                    showCloseButton={false}
                    className="w-(--sidebar-width) gap-0 bg-sidebar p-0 text-sidebar-foreground sm:max-w-none"
                    style={{ '--sidebar-width': SIDEBAR_WIDTH_MOBILE } as React.CSSProperties}
                >
                    <SheetHeader className="sr-only">
                        <SheetTitle>Navigation</SheetTitle>
                        <SheetDescription>The main navigation.</SheetDescription>
                    </SheetHeader>
                    <div className="flex h-full w-full flex-col">{children}</div>
                </SheetContent>
            </Sheet>
        );
    }

    return (
        <div
            className="group peer hidden text-sidebar-foreground md:block"
            data-state={state}
            data-collapsible={state === 'collapsed' ? collapsible : ''}
            data-variant={variant}
            data-side={side}
            data-slot="sidebar"
        >
            {/* Reserves the sidebar's width in the flow. */}
            <div
                data-slot="sidebar-gap"
                className={cn(
                    'relative w-(--sidebar-width) bg-transparent transition-[width] duration-base ease-emphasized',
                    'group-data-[collapsible=offcanvas]:w-0',
                    'group-data-[side=right]:rotate-180',
                    // Inset: the sections' own padding is the gutter, so the rail is exactly 256px open
                    // and 56px collapsed (32px icons centred), with the content panel against it.
                    variant === 'floating'
                        ? 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+--spacing(4))]'
                        : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)',
                )}
            />
            <div
                data-slot="sidebar-container"
                className={cn(
                    'fixed top-(--banner-height,0px) bottom-0 z-(--z-sticky) hidden w-(--sidebar-width) transition-[left,right,width] duration-base ease-emphasized md:flex',
                    side === 'left'
                        ? 'left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]'
                        : 'right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]',
                    variant === 'floating'
                        ? 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+--spacing(4)+2px)]'
                        : variant === 'inset'
                          ? 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)'
                          : 'group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=left]:border-sidebar-border group-data-[side=right]:border-l group-data-[side=right]:border-sidebar-border',
                    className,
                )}
                {...props}
            >
                <div
                    data-sidebar="sidebar"
                    data-slot="sidebar-inner"
                    className="flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-card group-data-[variant=floating]:bg-surface group-data-[variant=floating]:shadow-sm"
                >
                    {children}
                </div>
            </div>
        </div>
    );
}

/** The button that collapses and expands the sidebar (opens the sheet on phones). */
function SidebarTrigger({ className, onClick, ...props }: React.ComponentProps<typeof Button>) {
    const { toggleSidebar } = useSidebar();
    return (
        <Button
            data-sidebar="trigger"
            data-slot="sidebar-trigger"
            variant="ghost"
            size="icon-sm"
            className={cn('pointer-coarse:size-11', className)}
            onClick={(event) => {
                onClick?.(event);
                toggleSidebar();
            }}
            {...props}
        >
            <PanelLeftIcon strokeWidth={1.75} />
            <span className="sr-only">Toggle sidebar</span>
        </Button>
    );
}

/** A thin hit area on the sidebar's edge that toggles it. Mouse affordance only. */
function SidebarRail({ className, ...props }: React.ComponentProps<'button'>) {
    const { toggleSidebar } = useSidebar();
    return (
        <button
            data-sidebar="rail"
            data-slot="sidebar-rail"
            aria-label="Toggle sidebar"
            tabIndex={-1}
            onClick={toggleSidebar}
            title="Toggle sidebar"
            className={cn(
                'absolute inset-y-0 z-(--z-sticky) hidden w-4 -translate-x-1/2 transition-colors duration-fast ease-standard group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:left-1/2 after:w-0.5 hover:after:bg-line-strong sm:flex',
                'in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize',
                '[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize',
                'group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full',
                '[[data-side=left][data-collapsible=offcanvas]_&]:-right-2 [[data-side=right][data-collapsible=offcanvas]_&]:-left-2',
                className,
            )}
            {...props}
        />
    );
}

/** The page area beside the sidebar. With `variant="inset"` it becomes a raised card on the canvas. */
function SidebarInset({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sidebar-inset"
            className={cn(
                'relative flex w-full min-w-0 flex-1 flex-col bg-canvas',
                'md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-panel md:peer-data-[variant=inset]:border md:peer-data-[variant=inset]:border-line md:peer-data-[variant=inset]:shadow-2xs',
                className,
            )}
            {...props}
        />
    );
}

/** Top of the sidebar: workspace switcher, logo or search. */
function SidebarHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sidebar-header"
            data-sidebar="header"
            className={cn('flex flex-col gap-2 p-2 group-data-[collapsible=icon]:px-3', className)}
            {...props}
        />
    );
}

/** Bottom of the sidebar: account menu, help, plan usage. */
function SidebarFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sidebar-footer"
            data-sidebar="footer"
            className={cn('flex flex-col gap-2 p-2 group-data-[collapsible=icon]:px-3', className)}
            {...props}
        />
    );
}

/** A hairline between sidebar sections. Use sparingly. */
function SidebarSeparator({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sidebar-separator"
            data-sidebar="separator"
            role="separator"
            className={cn('mx-2 h-px shrink-0 bg-sidebar-border', className)}
            {...props}
        />
    );
}

/** The scrolling middle that holds the groups. */
function SidebarContent({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sidebar-content"
            data-sidebar="content"
            className={cn(
                'flex min-h-0 flex-1 flex-col gap-1 overflow-auto group-data-[collapsible=icon]:[scrollbar-width:none]',
                className,
            )}
            {...props}
        />
    );
}

/** A section of related links. */
function SidebarGroup({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sidebar-group"
            data-sidebar="group"
            className={cn(
                'relative flex w-full min-w-0 flex-col px-2 py-1.5 group-data-[collapsible=icon]:px-3',
                className,
            )}
            {...props}
        />
    );
}

/** The quiet heading of a group. Hidden in icon mode. */
function SidebarGroupLabel({
    className,
    asChild = false,
    ...props
}: React.ComponentProps<'div'> & { asChild?: boolean }) {
    const Comp = asChild ? Slot.Root : 'div';
    return (
        <Comp
            data-slot="sidebar-group-label"
            data-sidebar="group-label"
            className={cn(
                'flex h-6 shrink-0 items-center rounded-md px-2 text-meta font-medium text-ink-3 transition-[margin,opacity] duration-base ease-emphasized outline-none focus-visible:shadow-focus [&>svg]:size-4 [&>svg]:shrink-0',
                'group-data-[collapsible=icon]:-mt-6 group-data-[collapsible=icon]:opacity-0',
                className,
            )}
            {...props}
        />
    );
}

/** A small icon button beside a group label, e.g. "New project". */
function SidebarGroupAction({
    className,
    asChild = false,
    ...props
}: React.ComponentProps<'button'> & { asChild?: boolean }) {
    const Comp = asChild ? Slot.Root : 'button';
    return (
        <Comp
            data-slot="sidebar-group-action"
            data-sidebar="group-action"
            className={cn(
                'absolute top-2.5 right-3 flex size-6 items-center justify-center rounded-md text-ink-3 transition-colors duration-fast ease-standard outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus [&>svg]:size-4 [&>svg]:shrink-0',
                'after:absolute after:-inset-1 md:after:hidden',
                'group-data-[collapsible=icon]:hidden',
                className,
            )}
            {...props}
        />
    );
}

/** Wraps a group's menu. */
function SidebarGroupContent({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sidebar-group-content"
            data-sidebar="group-content"
            className={cn('w-full text-body', className)}
            {...props}
        />
    );
}

/** A list of navigation items. */
function SidebarMenu({ className, ...props }: React.ComponentProps<'ul'>) {
    return (
        <ul
            data-slot="sidebar-menu"
            data-sidebar="menu"
            className={cn('flex w-full min-w-0 flex-col gap-0.5', className)}
            {...props}
        />
    );
}

/** One item in a {@link SidebarMenu}. */
function SidebarMenuItem({ className, ...props }: React.ComponentProps<'li'>) {
    return (
        <li
            data-slot="sidebar-menu-item"
            data-sidebar="menu-item"
            className={cn('group/menu-item relative', className)}
            {...props}
        />
    );
}

/** Class variants for {@link SidebarMenuButton}. */
const sidebarMenuButtonVariants = cva(
    "peer/menu-button flex w-full cursor-pointer items-center gap-2 overflow-hidden rounded-control px-2 text-left text-body text-sidebar-foreground transition-[width,height,padding,color,background-color,box-shadow] duration-fast ease-standard outline-none group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-hover hover:text-ink focus-visible:shadow-focus active:bg-pressed disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-hover data-[active=true]:font-medium data-[active=true]:text-ink data-[state=open]:hover:bg-hover [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 data-[active=true]:[&>svg]:text-ink [&>svg:not([class*='text-'])]:text-ink-3",
    {
        variants: {
            size: {
                sm: 'h-7 text-description pointer-coarse:h-11',
                md: 'h-8 pointer-coarse:h-11',
                lg: 'h-11 group-data-[collapsible=icon]:p-0!',
            },
        },
        defaultVariants: { size: 'md' },
    },
);

type SidebarMenuButtonProps = React.ComponentProps<'button'> &
    VariantProps<typeof sidebarMenuButtonVariants> & {
        /** Render your router's link with these styles. */
        asChild?: boolean;
        /** The current page. */
        isActive?: boolean;
        /** Label shown as a tooltip when the sidebar is collapsed to icons. */
        tooltip?: string | React.ComponentProps<typeof TooltipContent>;
    };

/** A navigation link or button. Put a lucide icon first and the label in a `<span>`. */
function SidebarMenuButton({
    asChild = false,
    isActive = false,
    size = 'md',
    tooltip,
    className,
    ...props
}: SidebarMenuButtonProps) {
    const Comp = asChild ? Slot.Root : 'button';
    const { isMobile, state } = useSidebar();

    const button = (
        <Comp
            data-slot="sidebar-menu-button"
            data-sidebar="menu-button"
            data-size={size}
            data-active={isActive}
            aria-current={isActive ? 'page' : undefined}
            className={cn(sidebarMenuButtonVariants({ size }), className)}
            {...props}
        />
    );

    if (!tooltip) return button;
    const tooltipProps = typeof tooltip === 'string' ? { children: tooltip } : tooltip;

    // The label is on screen unless the rail is collapsed to icons. Held closed rather than only
    // hidden: an open tooltip, even hidden, takes the first Escape meant for the phone sheet.
    const shown = state === 'collapsed' && !isMobile;
    return (
        <Tooltip open={shown ? undefined : false}>
            <TooltipTrigger asChild>{button}</TooltipTrigger>
            <TooltipContent side="right" align="center" hidden={!shown} {...tooltipProps} />
        </Tooltip>
    );
}

/** A trailing icon button on a menu item, e.g. a ⋯ menu. `showOnHover` hides it until hover. */
function SidebarMenuAction({
    className,
    asChild = false,
    showOnHover = false,
    ...props
}: React.ComponentProps<'button'> & {
    asChild?: boolean;
    showOnHover?: boolean;
}) {
    const Comp = asChild ? Slot.Root : 'button';
    return (
        <Comp
            data-slot="sidebar-menu-action"
            data-sidebar="menu-action"
            className={cn(
                'absolute top-1 right-1 flex size-6 items-center justify-center rounded-md text-ink-3 transition-colors duration-fast ease-standard outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus [&>svg]:size-4 [&>svg]:shrink-0',
                'after:absolute after:-inset-1 md:after:hidden',
                'peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-0.5',
                'group-data-[collapsible=icon]:hidden',
                showOnHover &&
                    'group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 md:opacity-0',
                className,
            )}
            {...props}
        />
    );
}

/** A count at the end of a menu item, e.g. unread items. */
function SidebarMenuBadge({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sidebar-menu-badge"
            data-sidebar="menu-badge"
            className={cn(
                'pointer-events-none absolute top-1.5 right-1.5 pointer-coarse:top-3 flex h-5 min-w-5 items-center justify-center rounded-sm px-1 text-meta font-medium text-ink-3 tabular-nums select-none',
                'peer-data-[size=lg]/menu-button:top-3 peer-data-[size=sm]/menu-button:top-1',
                'group-data-[collapsible=icon]:hidden',
                className,
            )}
            {...props}
        />
    );
}

/** A placeholder row while menu items load. */
function SidebarMenuSkeleton({
    className,
    showIcon = false,
    ...props
}: React.ComponentProps<'div'> & { showIcon?: boolean }) {
    const width = skeletonWidth(React.useId());
    return (
        <div
            data-slot="sidebar-menu-skeleton"
            data-sidebar="menu-skeleton"
            aria-hidden
            className={cn('flex h-8 items-center gap-2 rounded-md px-2', className)}
            {...props}
        >
            {showIcon ? <span className="size-4 animate-shimmer rounded-sm bg-canvas-sunken skeleton-sweep" /> : null}
            <span
                className="h-3 max-w-(--skeleton-width) flex-1 animate-shimmer rounded-sm bg-canvas-sunken skeleton-sweep"
                style={{ '--skeleton-width': width } as React.CSSProperties}
            />
        </div>
    );
}

/** A nested list under a menu item. Hidden in icon mode. */
function SidebarMenuSub({ className, ...props }: React.ComponentProps<'ul'>) {
    return (
        <ul
            data-slot="sidebar-menu-sub"
            data-sidebar="menu-sub"
            className={cn(
                'ml-4 flex min-w-0 flex-col gap-0.5 border-l border-sidebar-border py-0.5 pl-2',
                'group-data-[collapsible=icon]:hidden',
                className,
            )}
            {...props}
        />
    );
}

/** One item in a {@link SidebarMenuSub}. */
function SidebarMenuSubItem({ className, ...props }: React.ComponentProps<'li'>) {
    return (
        <li
            data-slot="sidebar-menu-sub-item"
            data-sidebar="menu-sub-item"
            className={cn('group/menu-sub-item relative', className)}
            {...props}
        />
    );
}

/** A nested link. Goes through `LinkProvider`; `asChild` styles another element. */
function SidebarMenuSubButton({
    asChild = false,
    size = 'md',
    isActive = false,
    className,
    ...props
}: React.ComponentProps<'a'> & {
    asChild?: boolean;
    size?: 'sm' | 'md';
    isActive?: boolean;
}) {
    const Comp = asChild ? Slot.Root : AppLink;
    return (
        <Comp
            data-slot="sidebar-menu-sub-button"
            data-sidebar="menu-sub-button"
            data-size={size}
            data-active={isActive}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
                'flex h-7 min-w-0 cursor-pointer items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground transition-colors duration-fast ease-standard outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus active:bg-pressed aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-hover data-[active=true]:font-medium data-[active=true]:text-ink [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0',
                size === 'sm' ? 'text-meta' : 'text-description',
                className,
            )}
            {...props}
        />
    );
}

export {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuBadge,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSkeleton,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarRail,
    SidebarSeparator,
    SidebarTrigger,
    sidebarMenuButtonVariants,
    useSidebar,
};
export type { SidebarProps, SidebarProviderProps, SidebarMenuButtonProps };

export type SidebarContentProps = React.ComponentProps<typeof SidebarContent>;
export type SidebarFooterProps = React.ComponentProps<typeof SidebarFooter>;
export type SidebarGroupProps = React.ComponentProps<typeof SidebarGroup>;
export type SidebarGroupActionProps = React.ComponentProps<typeof SidebarGroupAction>;
export type SidebarGroupContentProps = React.ComponentProps<typeof SidebarGroupContent>;
export type SidebarGroupLabelProps = React.ComponentProps<typeof SidebarGroupLabel>;
export type SidebarHeaderProps = React.ComponentProps<typeof SidebarHeader>;
export type SidebarInsetProps = React.ComponentProps<typeof SidebarInset>;
export type SidebarMenuProps = React.ComponentProps<typeof SidebarMenu>;
export type SidebarMenuActionProps = React.ComponentProps<typeof SidebarMenuAction>;
export type SidebarMenuBadgeProps = React.ComponentProps<typeof SidebarMenuBadge>;
export type SidebarMenuItemProps = React.ComponentProps<typeof SidebarMenuItem>;
export type SidebarMenuSkeletonProps = React.ComponentProps<typeof SidebarMenuSkeleton>;
export type SidebarMenuSubProps = React.ComponentProps<typeof SidebarMenuSub>;
export type SidebarMenuSubButtonProps = React.ComponentProps<typeof SidebarMenuSubButton>;
export type SidebarMenuSubItemProps = React.ComponentProps<typeof SidebarMenuSubItem>;
export type SidebarRailProps = React.ComponentProps<typeof SidebarRail>;
export type SidebarSeparatorProps = React.ComponentProps<typeof SidebarSeparator>;
export type SidebarTriggerProps = React.ComponentProps<typeof SidebarTrigger>;
