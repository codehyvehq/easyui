'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { XIcon } from 'lucide-react';
import { Dialog as DialogPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { handleDialogAutoFocus, ignoreToasts } from '../../lib/focus.js';
import { useReturnFocus } from '../../hooks/use-return-focus.js';
import { Button } from './button.js';
import { Kbd } from './kbd.js';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip.js';

/** Root of a modal dialog. Control it with `open` / `onOpenChange` or leave it uncontrolled. */
function Dialog({ ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
    return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

/** The element that opens the dialog. Use `asChild` with a {@link Button}. */
function DialogTrigger({ ...props }: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
    return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

/** Portals dialog parts to the body. {@link DialogContent} already uses it. */
function DialogPortal({ ...props }: React.ComponentProps<typeof DialogPrimitive.Portal>) {
    return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

/** Closes the dialog. Use `asChild` for a Cancel button in the footer. */
function DialogClose({ ...props }: React.ComponentProps<typeof DialogPrimitive.Close>) {
    return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

/**
 * The ghost × button with a "Close · Esc" tooltip. {@link DialogContent} renders it in the corner
 * and the Modal header renders it at the end of the row.
 */
function DialogCloseButton({ className, ...props }: React.ComponentProps<typeof Button>) {
    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <DialogPrimitive.Close asChild>
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Close"
                        data-slot="dialog-close-button"
                        className={cn('text-ink-3', className)}
                        {...props}
                    >
                        <XIcon strokeWidth={1.75} />
                    </Button>
                </DialogPrimitive.Close>
            </TooltipTrigger>
            <TooltipContent side="top">
                Close <Kbd variant="inverse">Esc</Kbd>
            </TooltipContent>
        </Tooltip>
    );
}

/** The scrim behind a dialog: a plain fade on the dialog's clock, no blur. */
function DialogOverlay({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
    return (
        <DialogPrimitive.Overlay
            data-slot="dialog-overlay"
            className={cn(
                'fixed inset-0 z-(--z-overlay) bg-scrim data-[state=closed]:animate-out data-[state=closed]:duration-overlay-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:duration-overlay-in data-[state=open]:fade-in-0',
                className,
            )}
            {...props}
        />
    );
}

/**
 * Class variants for {@link DialogContent} and the alert dialog panel: the max width. The panel
 * arrives by opacity and blur only (`animate-dialog-in` / `-out`), never by zoom.
 */
const dialogContentVariants = cva(
    'fixed top-1/2 left-1/2 z-(--z-modal) flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] -translate-1/2 flex-col gap-4 overflow-y-auto overscroll-contain rounded-card bg-surface p-5 text-body text-ink shadow-overlay outline-none has-[[data-slot$=dialog-footer]]:pb-0 data-[state=closed]:animate-dialog-out data-[state=open]:animate-dialog-in',
    {
        variants: {
            size: {
                xs: 'max-w-xs',
                sm: 'max-w-sm',
                md: 'max-w-[440px]',
                lg: 'max-w-[600px]',
                xl: 'max-w-[760px]',
                full: 'inset-0 h-dvh max-h-none w-full max-w-none translate-none rounded-none [&>[data-slot$=dialog-footer]]:mt-auto',
            },
        },
        defaultVariants: { size: 'md' },
    },
);

type DialogContentProps = React.ComponentProps<typeof DialogPrimitive.Content> &
    VariantProps<typeof dialogContentVariants> & {
        /** Render the corner close button. Defaults to `true`. */
        showCloseButton?: boolean;
    };

/** The dialog panel, centred over a scrim, with an optional corner close button. */
function DialogContent({
    className,
    children,
    size = 'md',
    showCloseButton = true,
    onOpenAutoFocus,
    onCloseAutoFocus,
    onInteractOutside,
    ...props
}: DialogContentProps) {
    const focus = useReturnFocus({
        onOpenAutoFocus: (event) => handleDialogAutoFocus(event, onOpenAutoFocus, '[data-slot=dialog-close-button]'),
        onCloseAutoFocus,
    });
    return (
        <DialogPortal>
            <DialogOverlay />
            <DialogPrimitive.Content
                data-slot="dialog-content"
                data-size={size}
                className={cn(
                    dialogContentVariants({ size }),
                    showCloseButton && '[&>[data-slot=dialog-header]]:pr-8',
                    className,
                )}
                {...props}
                onInteractOutside={ignoreToasts(onInteractOutside)}
                {...focus}
            >
                {children}
                {showCloseButton ? <DialogCloseButton className="absolute top-4 right-4" /> : null}
            </DialogPrimitive.Content>
        </DialogPortal>
    );
}

/** Title and description stack at the top of the panel. */
function DialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="dialog-header" className={cn('flex flex-col gap-1', className)} {...props} />;
}

/**
 * Action row on a tinted strip pinned to the panel's bottom edge. Buttons stack on phones and sit
 * right-aligned from `sm` up. Keep it the last child of the panel (or of a form that is).
 */
function DialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="dialog-footer"
            className={cn(
                'sticky bottom-0 z-(--z-raised) -mx-5 mt-1 flex flex-none flex-col-reverse gap-2 border-t border-line-2 bg-surface-sunken p-3 sm:flex-row sm:items-center sm:justify-end',
                className,
            )}
            {...props}
        />
    );
}

/** The dialog's accessible name. Always render one, `sr-only` if the design has no title. */
function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
    return (
        <DialogPrimitive.Title
            data-slot="dialog-title"
            className={cn('text-section-title text-ink', className)}
            {...props}
        />
    );
}

/** One or two lines of supporting copy under the title. */
function DialogDescription({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Description>) {
    return (
        <DialogPrimitive.Description
            data-slot="dialog-description"
            className={cn('text-description text-ink-2', className)}
            {...props}
        />
    );
}

export {
    Dialog,
    DialogTrigger,
    DialogPortal,
    DialogOverlay,
    DialogClose,
    DialogCloseButton,
    DialogContent,
    DialogHeader,
    DialogFooter,
    DialogTitle,
    DialogDescription,
    dialogContentVariants,
};
export type { DialogContentProps };

export type DialogProps = React.ComponentProps<typeof Dialog>;
export type DialogTriggerProps = React.ComponentProps<typeof DialogTrigger>;
export type DialogPortalProps = React.ComponentProps<typeof DialogPortal>;
export type DialogOverlayProps = React.ComponentProps<typeof DialogOverlay>;
export type DialogCloseProps = React.ComponentProps<typeof DialogClose>;
export type DialogCloseButtonProps = React.ComponentProps<typeof DialogCloseButton>;
export type DialogHeaderProps = React.ComponentProps<typeof DialogHeader>;
export type DialogFooterProps = React.ComponentProps<typeof DialogFooter>;
export type DialogTitleProps = React.ComponentProps<typeof DialogTitle>;
export type DialogDescriptionProps = React.ComponentProps<typeof DialogDescription>;
