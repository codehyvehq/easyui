import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Badge}. Tone picks the colour family, variant the fill. */
const badgeVariants = cva(
    'inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent font-medium whitespace-nowrap transition-[color,background-color,box-shadow] duration-fast ease-standard outline-none focus-visible:shadow-focus [&>svg]:pointer-events-none [&>svg]:shrink-0',
    {
        variants: {
            tone: {
                neutral: '',
                brand: '',
                success: '',
                warning: '',
                danger: '',
                info: '',
                feature: '',
            },
            variant: {
                soft: '',
                solid: '',
                outline: 'bg-transparent',
            },
            size: {
                sm: 'h-5 px-1.5 text-caption [&>svg]:size-3',
                md: 'h-6 px-2 text-meta [&>svg]:size-3.5',
            },
        },
        compoundVariants: [
            {
                tone: 'neutral',
                variant: 'soft',
                className: 'bg-canvas-sunken text-ink-2',
            },
            {
                tone: 'neutral',
                variant: 'solid',
                className: 'bg-navy text-navy-foreground',
            },
            {
                tone: 'neutral',
                variant: 'outline',
                className: 'border-line-strong text-ink-2',
            },
            {
                tone: 'brand',
                variant: 'soft',
                className: 'bg-brand-bg text-brand-deep',
            },
            {
                tone: 'brand',
                variant: 'solid',
                className: 'bg-brand text-brand-foreground',
            },
            {
                tone: 'brand',
                variant: 'outline',
                className: 'border-brand-line text-brand-deep',
            },
            {
                tone: 'success',
                variant: 'soft',
                className: 'bg-success-bg text-success-ink',
            },
            {
                tone: 'success',
                variant: 'solid',
                className: 'bg-success text-success-foreground',
            },
            {
                tone: 'success',
                variant: 'outline',
                className: 'border-success-line text-success-ink',
            },
            {
                tone: 'warning',
                variant: 'soft',
                className: 'bg-warning-bg text-warning-ink',
            },
            {
                tone: 'warning',
                variant: 'solid',
                className: 'bg-warning text-warning-foreground',
            },
            {
                tone: 'warning',
                variant: 'outline',
                className: 'border-warning-line text-warning-ink',
            },
            {
                tone: 'danger',
                variant: 'soft',
                className: 'bg-danger-bg text-danger-ink',
            },
            {
                tone: 'danger',
                variant: 'solid',
                className: 'bg-danger text-danger-foreground',
            },
            {
                tone: 'danger',
                variant: 'outline',
                className: 'border-danger-line text-danger-ink',
            },
            { tone: 'info', variant: 'soft', className: 'bg-info-bg text-info-ink' },
            {
                tone: 'info',
                variant: 'solid',
                className: 'bg-info text-info-foreground',
            },
            {
                tone: 'info',
                variant: 'outline',
                className: 'border-info-line text-info-ink',
            },
            {
                tone: 'feature',
                variant: 'soft',
                className: 'bg-feature-bg text-feature-ink',
            },
            {
                tone: 'feature',
                variant: 'solid',
                className: 'bg-feature text-feature-foreground',
            },
            {
                tone: 'feature',
                variant: 'outline',
                className: 'border-feature-line text-feature-ink',
            },
        ],
        defaultVariants: {
            tone: 'neutral',
            variant: 'soft',
            size: 'md',
        },
    },
);

type BadgeProps = React.ComponentProps<'span'> &
    VariantProps<typeof badgeVariants> & {
        /** Render the child element with the badge's styles instead of a `<span>`. */
        asChild?: boolean;
        /** Show a leading status dot in the current text colour. */
        dot?: boolean;
    };

/** A small, non-interactive label for a status, plan or count. */
function Badge({
    className,
    tone = 'neutral',
    variant = 'soft',
    size = 'md',
    asChild = false,
    dot = false,
    children,
    ...props
}: BadgeProps) {
    const Comp = asChild ? Slot.Root : 'span';

    return (
        <Comp
            data-slot="badge"
            data-tone={tone}
            data-variant={variant}
            data-size={size}
            className={cn(badgeVariants({ tone, variant, size }), className)}
            {...props}
        >
            {asChild ? (
                children
            ) : (
                <>
                    {dot ? (
                        <span
                            data-slot="badge-dot"
                            aria-hidden="true"
                            className="size-1.5 shrink-0 rounded-full bg-current"
                        />
                    ) : null}
                    {children}
                </>
            )}
        </Comp>
    );
}

export { Badge, badgeVariants };
export type { BadgeProps };
