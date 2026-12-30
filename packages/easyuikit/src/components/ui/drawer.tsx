'use client';

import * as React from 'react';
import { Dialog as DrawerPrimitive } from 'radix-ui';

import { useReturnFocus } from '../../hooks/use-return-focus.js';
import { cn } from '../../lib/utils.js';

/** Distance in px a drag must travel down before release closes the drawer. */
const CLOSE_DISTANCE = 120;
/** Downward speed in px/ms that closes the drawer regardless of distance. */
const CLOSE_VELOCITY = 0.5;

/** Root of a bottom sheet: a modal panel that rises from the bottom edge. Built on Dialog. */
function Drawer({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Root>) {
    return <DrawerPrimitive.Root data-slot="drawer" {...props} />;
}

/** The element that opens the drawer. */
function DrawerTrigger({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Trigger>) {
    return <DrawerPrimitive.Trigger data-slot="drawer-trigger" {...props} />;
}

/** Portals drawer parts to the body. {@link DrawerContent} already uses it. */
function DrawerPortal({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Portal>) {
    return <DrawerPrimitive.Portal data-slot="drawer-portal" {...props} />;
}

/** Closes the drawer. Use `asChild` for a Cancel button. */
function DrawerClose({ ...props }: React.ComponentProps<typeof DrawerPrimitive.Close>) {
    return <DrawerPrimitive.Close data-slot="drawer-close" {...props} />;
}

/** The scrim behind the drawer. */
function DrawerOverlay({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Overlay>) {
    return (
        <DrawerPrimitive.Overlay
            data-slot="drawer-overlay"
            className={cn(
                'fixed inset-0 z-(--z-overlay) bg-scrim data-[state=closed]:animate-out data-[state=closed]:duration-overlay-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:duration-overlay-in data-[state=open]:fade-in-0',
                className,
            )}
            {...props}
        />
    );
}

/**
 * The rising panel with a grab handle. Drag the handle or header down to dismiss;
 * Escape, the scrim and {@link DrawerClose} also close it.
 */
function DrawerContent({
    className,
    children,
    style,
    onOpenAutoFocus,
    onCloseAutoFocus,
    ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>) {
    // Focus goes back to whatever opened the drawer, trigger or not, as in Dialog and Sheet.
    const focus = useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus });
    const closeRef = React.useRef<HTMLButtonElement>(null);
    const drag = React.useRef<{ y: number; t: number; id: number } | null>(null);
    const [offset, setOffset] = React.useState(0);
    const [dragging, setDragging] = React.useState(false);

    function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
        const target = event.target as HTMLElement;
        if (event.button !== 0) return;
        if (!target.closest('[data-slot=drawer-handle],[data-slot=drawer-header]')) return;
        if (target.closest('button,a,input,textarea,select,[role=button]')) return;
        drag.current = {
            y: event.clientY,
            t: event.timeStamp,
            id: event.pointerId,
        };
        event.currentTarget.setPointerCapture(event.pointerId);
        setDragging(true);
    }

    function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
        if (!drag.current || drag.current.id !== event.pointerId) return;
        setOffset(Math.max(0, event.clientY - drag.current.y));
    }

    function onPointerUp(event: React.PointerEvent<HTMLDivElement>) {
        if (!drag.current || drag.current.id !== event.pointerId) return;
        const distance = Math.max(0, event.clientY - drag.current.y);
        const velocity = distance / Math.max(1, event.timeStamp - drag.current.t);
        drag.current = null;
        setDragging(false);
        if (distance > CLOSE_DISTANCE || velocity > CLOSE_VELOCITY) closeRef.current?.click();
        else setOffset(0);
    }

    return (
        <DrawerPortal>
            <DrawerOverlay />
            <DrawerPrimitive.Content
                data-slot="drawer-content"
                data-dragging={dragging || undefined}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                onAnimationEnd={(event) => {
                    if (event.target === event.currentTarget && !drag.current) setOffset(0);
                }}
                style={{ translate: offset ? `0 ${offset}px` : undefined, ...style }}
                className={cn(
                    'fixed inset-x-0 bottom-0 z-(--z-modal) mx-auto flex max-h-[85dvh] w-full max-w-2xl flex-col rounded-t-panel border border-b-0 border-line bg-surface text-body text-ink shadow-overlay ease-emphasized outline-none data-[state=closed]:animate-out data-[state=closed]:duration-overlay-out data-[state=closed]:slide-out-to-bottom data-[state=open]:animate-in data-[state=open]:duration-overlay-in data-[state=open]:slide-in-from-bottom [&:not([data-dragging])]:transition-[translate] [&:not([data-dragging])]:duration-base',
                    className,
                )}
                {...props}
                {...focus}
            >
                <div
                    data-slot="drawer-handle"
                    aria-hidden
                    className="flex shrink-0 cursor-grab touch-none justify-center pt-2.5 pb-1 active:cursor-grabbing"
                >
                    <span className="h-1 w-10 rounded-full bg-line-strong" />
                </div>
                {children}
                <DrawerPrimitive.Close ref={closeRef} tabIndex={-1} aria-hidden className="hidden" />
            </DrawerPrimitive.Content>
        </DrawerPortal>
    );
}

/** Title and description; also a drag area. */
function DrawerHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="drawer-header"
            className={cn('flex touch-none flex-col gap-1 px-5 pt-2 pb-4 select-none', className)}
            {...props}
        />
    );
}

/** The scrolling middle of the drawer. */
function DrawerBody({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="drawer-body" className={cn('min-h-0 flex-1 overflow-y-auto px-5', className)} {...props} />;
}

/** Action row at the bottom. Buttons stack full-width, which suits thumbs. */
function DrawerFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="drawer-footer"
            className={cn(
                'mt-auto flex flex-col gap-2 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))]',
                className,
            )}
            {...props}
        />
    );
}

/** The drawer's accessible name. */
function DrawerTitle({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Title>) {
    return (
        <DrawerPrimitive.Title
            data-slot="drawer-title"
            className={cn('text-section-title text-ink', className)}
            {...props}
        />
    );
}

/** Supporting copy under the title. */
function DrawerDescription({ className, ...props }: React.ComponentProps<typeof DrawerPrimitive.Description>) {
    return (
        <DrawerPrimitive.Description
            data-slot="drawer-description"
            className={cn('text-description text-ink-2', className)}
            {...props}
        />
    );
}

export {
    Drawer,
    DrawerTrigger,
    DrawerPortal,
    DrawerOverlay,
    DrawerClose,
    DrawerContent,
    DrawerHeader,
    DrawerBody,
    DrawerFooter,
    DrawerTitle,
    DrawerDescription,
};

export type DrawerProps = React.ComponentProps<typeof Drawer>;
export type DrawerTriggerProps = React.ComponentProps<typeof DrawerTrigger>;
export type DrawerPortalProps = React.ComponentProps<typeof DrawerPortal>;
export type DrawerOverlayProps = React.ComponentProps<typeof DrawerOverlay>;
export type DrawerCloseProps = React.ComponentProps<typeof DrawerClose>;
export type DrawerContentProps = React.ComponentProps<typeof DrawerContent>;
export type DrawerHeaderProps = React.ComponentProps<typeof DrawerHeader>;
export type DrawerBodyProps = React.ComponentProps<typeof DrawerBody>;
export type DrawerFooterProps = React.ComponentProps<typeof DrawerFooter>;
export type DrawerTitleProps = React.ComponentProps<typeof DrawerTitle>;
export type DrawerDescriptionProps = React.ComponentProps<typeof DrawerDescription>;
