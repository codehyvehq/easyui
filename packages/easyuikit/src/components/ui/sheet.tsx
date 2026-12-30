'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { XIcon } from 'lucide-react';
import { Dialog as SheetPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { ignoreToasts } from '../../lib/focus.js';
import { useReturnFocus } from '../../hooks/use-return-focus.js';

/** Root of a panel that slides in from an edge of the viewport. */
function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
    return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

/** The element that opens the sheet. */
function SheetTrigger({ ...props }: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
    return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

/** Closes the sheet. Use `asChild` for a Cancel button. */
function SheetClose({ ...props }: React.ComponentProps<typeof SheetPrimitive.Close>) {
    return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

/** Portals sheet parts to the body. {@link SheetContent} already uses it. */
function SheetPortal({ ...props }: React.ComponentProps<typeof SheetPrimitive.Portal>) {
    return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

/** The scrim behind the sheet. */
function SheetOverlay({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
    return (
        <SheetPrimitive.Overlay
            data-slot="sheet-overlay"
            className={cn(
                'fixed inset-0 z-(--z-overlay) bg-scrim data-[state=closed]:animate-out data-[state=closed]:duration-overlay-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:duration-overlay-in data-[state=open]:fade-in-0',
                className,
            )}
            {...props}
        />
    );
}

/** Class variants for {@link SheetContent}: which edge it slides from. */
const sheetContentVariants = cva(
    'fixed z-(--z-modal) flex flex-col gap-4 bg-surface text-body text-ink shadow-overlay ease-emphasized outline-none data-[state=closed]:animate-out data-[state=closed]:duration-overlay-out data-[state=open]:animate-in data-[state=open]:duration-overlay-in',
    {
        variants: {
            side: {
                right: 'inset-y-0 right-0 h-full w-[calc(100%-3rem)] border-l border-line data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-md',
                left: 'inset-y-0 left-0 h-full w-[calc(100%-3rem)] border-r border-line data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-md',
                top: 'inset-x-0 top-0 max-h-[85dvh] border-b border-line data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top',
                bottom: 'inset-x-0 bottom-0 max-h-[85dvh] border-t border-line data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom',
            },
        },
        defaultVariants: { side: 'right' },
    },
);

type SheetContentProps = React.ComponentProps<typeof SheetPrimitive.Content> &
    VariantProps<typeof sheetContentVariants> & {
        /** Render the corner close button. Defaults to `true`. */
        showCloseButton?: boolean;
    };

/** The sliding panel. Compose {@link SheetHeader}, {@link SheetBody} and {@link SheetFooter}. */
function SheetContent({
    className,
    children,
    side = 'right',
    showCloseButton = true,
    onOpenAutoFocus,
    onCloseAutoFocus,
    onInteractOutside,
    ...props
}: SheetContentProps) {
    const focus = useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus });
    return (
        <SheetPortal>
            <SheetOverlay />
            <SheetPrimitive.Content
                data-slot="sheet-content"
                data-side={side}
                className={cn(
                    sheetContentVariants({ side }),
                    showCloseButton && '[&>[data-slot=sheet-header]]:pr-12',
                    className,
                )}
                {...props}
                onInteractOutside={ignoreToasts(onInteractOutside)}
                {...focus}
            >
                {children}
                {showCloseButton ? (
                    <SheetPrimitive.Close
                        data-slot="sheet-close"
                        className="absolute top-4 right-4 inline-flex size-7 items-center justify-center rounded-control text-ink-3 transition-colors duration-fast ease-standard outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus"
                    >
                        <XIcon className="size-4" strokeWidth={1.75} />
                        <span className="sr-only">Close</span>
                    </SheetPrimitive.Close>
                ) : null}
            </SheetPrimitive.Content>
        </SheetPortal>
    );
}

/** Title and description at the top of the sheet. */
function SheetHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="sheet-header" className={cn('flex flex-col gap-1 px-5 pt-5', className)} {...props} />;
}

/** The scrolling middle of the sheet. */
function SheetBody({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="sheet-body" className={cn('min-h-0 flex-1 overflow-y-auto px-5', className)} {...props} />;
}

/** Action row pinned to the bottom of the sheet. */
function SheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="sheet-footer"
            className={cn('mt-auto flex flex-col-reverse gap-2 px-5 pb-5 sm:flex-row sm:justify-end', className)}
            {...props}
        />
    );
}

/** The sheet's accessible name. */
function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
    return (
        <SheetPrimitive.Title
            data-slot="sheet-title"
            className={cn('text-section-title text-ink', className)}
            {...props}
        />
    );
}

/** Supporting copy under the title. */
function SheetDescription({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Description>) {
    return (
        <SheetPrimitive.Description
            data-slot="sheet-description"
            className={cn('text-description text-ink-2', className)}
            {...props}
        />
    );
}

export {
    Sheet,
    SheetTrigger,
    SheetClose,
    SheetPortal,
    SheetOverlay,
    SheetContent,
    SheetHeader,
    SheetBody,
    SheetFooter,
    SheetTitle,
    SheetDescription,
    sheetContentVariants,
};
export type { SheetContentProps };

export type SheetProps = React.ComponentProps<typeof Sheet>;
export type SheetTriggerProps = React.ComponentProps<typeof SheetTrigger>;
export type SheetCloseProps = React.ComponentProps<typeof SheetClose>;
export type SheetPortalProps = React.ComponentProps<typeof SheetPortal>;
export type SheetOverlayProps = React.ComponentProps<typeof SheetOverlay>;
export type SheetHeaderProps = React.ComponentProps<typeof SheetHeader>;
export type SheetBodyProps = React.ComponentProps<typeof SheetBody>;
export type SheetFooterProps = React.ComponentProps<typeof SheetFooter>;
export type SheetTitleProps = React.ComponentProps<typeof SheetTitle>;
export type SheetDescriptionProps = React.ComponentProps<typeof SheetDescription>;
