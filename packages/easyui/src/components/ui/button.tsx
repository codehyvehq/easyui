import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '../../lib/utils.js';
import { Spinner } from './spinner.js';

/** Class variants for {@link Button}. */
const buttonVariants = cva(
    "relative touch-target inline-flex shrink-0 items-center justify-center gap-1.5 rounded-control text-body font-medium whitespace-nowrap transition-[color,background-color,border-color,box-shadow,opacity] duration-fast ease-standard outline-none select-none focus-visible:shadow-focus disabled:pointer-events-none disabled:opacity-50 aria-invalid:shadow-focus-danger [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
    {
        variants: {
            variant: {
                default: 'bg-primary text-primary-foreground shadow-xs hover:bg-primary-hover',
                brand: 'bg-brand text-brand-foreground shadow-xs hover:bg-brand-bright',
                secondary: 'bg-secondary text-secondary-foreground hover:bg-muted',
                outline:
                    'border border-line bg-surface text-ink shadow-2xs hover:border-line-strong hover:bg-surface-sunken',
                ghost: 'text-ink-2 hover:bg-muted hover:text-ink',
                link: 'h-auto px-0 text-brand-deep underline-offset-4 hover:underline',
                destructive: 'bg-danger text-danger-foreground shadow-xs hover:bg-danger/90',
                'destructive-outline': 'border border-danger-line bg-surface text-danger-ink hover:bg-danger-bg',
            },
            size: {
                xs: "h-6 gap-1 px-2 pointer-coarse:before:-inset-x-1 text-meta [&_svg:not([class*='size-'])]:size-3",
                sm: "h-7 gap-1 px-2.5 pointer-coarse:before:-inset-x-1 text-description [&_svg:not([class*='size-'])]:size-3.5",
                md: 'h-8 px-3',
                lg: 'h-9 px-4',
                xl: 'h-10 px-5',
                icon: 'size-8 pointer-coarse:before:-inset-x-1.5',
                'icon-sm': "size-7 pointer-coarse:before:-inset-x-2 [&_svg:not([class*='size-'])]:size-3.5",
                'icon-xs': "size-6 pointer-coarse:before:-inset-x-2.5 [&_svg:not([class*='size-'])]:size-3",
            },
        },
        compoundVariants: [{ variant: 'link', className: 'h-auto px-0' }],
        defaultVariants: {
            variant: 'default',
            size: 'md',
        },
    },
);

type ButtonProps = React.ComponentProps<'button'> &
    VariantProps<typeof buttonVariants> & {
        /** Render the child element with the button's styles instead of a `<button>`. */
        asChild?: boolean;
        /** Show a spinner over the label and block clicks. The width stays put. */
        loading?: boolean;
    };

/** The main action control. With `asChild` it styles its child, e.g. a link. */
function Button({
    className,
    variant = 'default',
    size = 'md',
    asChild = false,
    loading = false,
    disabled,
    children,
    ...props
}: ButtonProps) {
    const Comp = asChild ? Slot.Root : 'button';

    return (
        <Comp
            data-slot="button"
            data-variant={variant}
            data-size={size}
            data-loading={loading || undefined}
            aria-busy={loading || undefined}
            disabled={asChild ? undefined : disabled || loading}
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        >
            {asChild ? (
                children
            ) : (
                <>
                    {/* While loading the label stays in the accessibility tree (it names the button) but
              not on screen, and the spinner, hidden from assistive tech, takes its place;
              `aria-busy` says the button is working. */}
                    {loading ? (
                        <span className="contents text-transparent [&_svg]:opacity-0">{children}</span>
                    ) : (
                        children
                    )}
                    {loading ? (
                        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                            <Spinner role="presentation" />
                        </span>
                    ) : null}
                </>
            )}
        </Comp>
    );
}

export { Button, buttonVariants };
export type { ButtonProps };
