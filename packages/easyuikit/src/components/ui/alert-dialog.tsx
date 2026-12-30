'use client';

import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { AlertDialog as AlertDialogPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { useReturnFocus } from '../../hooks/use-return-focus.js';
import { buttonVariants } from './button.js';
import { dialogContentVariants } from './dialog.js';

/**
 * Root of a confirmation that interrupts the flow and needs an explicit answer.
 * Unlike a dialog it does not close on outside click.
 */
function AlertDialog({ ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Root>) {
    return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />;
}

/** The element that opens the confirmation. Use `asChild` with a {@link Button}. */
function AlertDialogTrigger({ ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>) {
    return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />;
}

/** Portals alert dialog parts to the body. {@link AlertDialogContent} already uses it. */
function AlertDialogPortal({ ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Portal>) {
    return <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />;
}

/** The scrim behind the confirmation: the same plain fade as a dialog's. */
function AlertDialogOverlay({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>) {
    return (
        <AlertDialogPrimitive.Overlay
            data-slot="alert-dialog-overlay"
            className={cn(
                'fixed inset-0 z-(--z-overlay) bg-scrim data-[state=closed]:animate-out data-[state=closed]:duration-overlay-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:duration-overlay-in data-[state=open]:fade-in-0',
                className,
            )}
            {...props}
        />
    );
}

/**
 * The confirmation panel: the dialog look and motion (opacity and blur, no zoom), narrower by
 * default (`size="sm"`).
 */
function AlertDialogContent({
    className,
    size = 'sm',
    onOpenAutoFocus,
    onCloseAutoFocus,
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content> & VariantProps<typeof dialogContentVariants>) {
    const focus = useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus });
    return (
        <AlertDialogPortal>
            <AlertDialogOverlay />
            <AlertDialogPrimitive.Content
                data-slot="alert-dialog-content"
                data-size={size}
                className={cn(dialogContentVariants({ size }), className)}
                {...props}
                {...focus}
            />
        </AlertDialogPortal>
    );
}

/** Title and description stack. */
function AlertDialogHeader({ className, ...props }: React.ComponentProps<'div'>) {
    return <div data-slot="alert-dialog-header" className={cn('flex flex-col gap-1', className)} {...props} />;
}

/**
 * Cancel and action row on the same tinted strip as a dialog footer, pinned to the bottom edge
 * and right-aligned from `sm` up.
 */
function AlertDialogFooter({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="alert-dialog-footer"
            className={cn(
                'sticky bottom-0 z-(--z-raised) -mx-5 mt-1 flex flex-none flex-col-reverse gap-2 border-t border-line-2 bg-surface-sunken p-3 sm:flex-row sm:items-center sm:justify-end',
                className,
            )}
            {...props}
        />
    );
}

/** States the question, e.g. "Revoke this API key?". */
function AlertDialogTitle({ className, ...props }: React.ComponentProps<typeof AlertDialogPrimitive.Title>) {
    return (
        <AlertDialogPrimitive.Title
            data-slot="alert-dialog-title"
            className={cn('text-section-title text-ink', className)}
            {...props}
        />
    );
}

/** The consequence, in one or two sentences. */
function AlertDialogDescription({
    className,
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>) {
    return (
        <AlertDialogPrimitive.Description
            data-slot="alert-dialog-description"
            className={cn('text-description text-ink-2', className)}
            {...props}
        />
    );
}

/** The confirming button. Pass `variant="destructive"` for irreversible actions. */
function AlertDialogAction({
    className,
    variant = 'default',
    size = 'md',
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action> &
    Pick<VariantProps<typeof buttonVariants>, 'variant' | 'size'>) {
    return (
        <AlertDialogPrimitive.Action
            data-slot="alert-dialog-action"
            className={cn(buttonVariants({ variant, size }), className)}
            {...props}
        />
    );
}

/** The dismissing button. Receives focus when the confirmation opens. */
function AlertDialogCancel({
    className,
    variant = 'outline',
    size = 'md',
    ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel> &
    Pick<VariantProps<typeof buttonVariants>, 'variant' | 'size'>) {
    return (
        <AlertDialogPrimitive.Cancel
            data-slot="alert-dialog-cancel"
            className={cn(buttonVariants({ variant, size }), className)}
            {...props}
        />
    );
}

export {
    AlertDialog,
    AlertDialogTrigger,
    AlertDialogPortal,
    AlertDialogOverlay,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogFooter,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogAction,
    AlertDialogCancel,
};

export type AlertDialogProps = React.ComponentProps<typeof AlertDialog>;
export type AlertDialogTriggerProps = React.ComponentProps<typeof AlertDialogTrigger>;
export type AlertDialogPortalProps = React.ComponentProps<typeof AlertDialogPortal>;
export type AlertDialogOverlayProps = React.ComponentProps<typeof AlertDialogOverlay>;
export type AlertDialogContentProps = React.ComponentProps<typeof AlertDialogContent>;
export type AlertDialogHeaderProps = React.ComponentProps<typeof AlertDialogHeader>;
export type AlertDialogFooterProps = React.ComponentProps<typeof AlertDialogFooter>;
export type AlertDialogTitleProps = React.ComponentProps<typeof AlertDialogTitle>;
export type AlertDialogDescriptionProps = React.ComponentProps<typeof AlertDialogDescription>;
export type AlertDialogActionProps = React.ComponentProps<typeof AlertDialogAction>;
export type AlertDialogCancelProps = React.ComponentProps<typeof AlertDialogCancel>;
