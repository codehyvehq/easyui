'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { XIcon } from 'lucide-react';
import { Slot } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Banner}. */
const bannerVariants = cva(
    'relative flex min-h-9 w-full items-center justify-center gap-2 px-10 py-1.5 text-center text-description [&>svg]:size-4 [&>svg]:shrink-0',
    {
        variants: {
            tone: {
                neutral: 'bg-canvas-sunken text-ink-2 [&>svg]:text-ink-3',
                brand: 'bg-brand-bg text-brand-deep',
                info: 'bg-info-bg text-info-ink',
                success: 'bg-success-bg text-success-ink',
                warning: 'bg-warning-bg text-warning-ink',
                danger: 'bg-danger-bg text-danger-ink',
                inverse: 'bg-navy text-navy-foreground [&>svg]:opacity-80',
            },
        },
        defaultVariants: {
            tone: 'neutral',
        },
    },
);

type BannerProps = React.ComponentProps<'div'> &
    VariantProps<typeof bannerVariants> & {
        /** Show a close button. Without `onDismiss` the banner hides itself. */
        dismissible?: boolean;
        /** Called when the close button is pressed. Persist the choice here. */
        onDismiss?: () => void;
        /** Accessible name for the close button. Defaults to "Dismiss". */
        dismissLabel?: string;
    };

/**
 * A full-width strip above the app shell for page-wide news: a trial ending, an outage, being
 * signed in as someone else (`tone="inverse"`). One line; put a {@link BannerAction} after the copy.
 */
function Banner({
    className,
    tone = 'neutral',
    dismissible = false,
    onDismiss,
    dismissLabel = 'Dismiss',
    role = 'status',
    children,
    ...props
}: BannerProps) {
    const [open, setOpen] = React.useState(true);
    if (!open) return null;

    return (
        <div
            data-slot="banner"
            data-tone={tone}
            role={role}
            className={cn(bannerVariants({ tone }), !dismissible && 'px-4', className)}
            {...props}
        >
            {children}
            {dismissible ? (
                <button
                    type="button"
                    data-slot="banner-dismiss"
                    aria-label={dismissLabel}
                    onClick={() => {
                        if (onDismiss) onDismiss();
                        else setOpen(false);
                    }}
                    className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded-md opacity-70 transition-[opacity,background-color] duration-fast outline-none hover:bg-hover hover:opacity-100 focus-visible:shadow-focus"
                >
                    <XIcon className="size-3.5" strokeWidth={1.75} />
                </button>
            ) : null}
        </div>
    );
}

/**
 * The one link-styled action in a {@link Banner}, e.g. "Upgrade" or "Return to admin". Use
 * `asChild` to render a link.
 */
function BannerAction({
    className,
    type = 'button',
    asChild = false,
    ...props
}: React.ComponentProps<'button'> & { asChild?: boolean }) {
    const Comp = asChild ? Slot.Root : 'button';
    return (
        <Comp
            data-slot="banner-action"
            type={asChild ? undefined : type}
            className={cn(
                'shrink-0 rounded-sm font-medium underline underline-offset-2 outline-none hover:no-underline focus-visible:shadow-focus disabled:opacity-60',
                className,
            )}
            {...props}
        />
    );
}

export { Banner, BannerAction, bannerVariants };
export type { BannerProps };

export type BannerActionProps = React.ComponentProps<typeof BannerAction>;
