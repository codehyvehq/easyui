'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';
import { CopyButton } from './copy-button.js';

/** Class variants for {@link CopyField}. */
const copyFieldVariants = cva(
    'flex w-full min-w-0 items-center gap-1 rounded-control border border-line-strong bg-surface-sunken text-ink transition-[border-color,box-shadow] duration-fast ease-standard has-[input:focus-visible]:border-ring has-[input:focus-visible]:shadow-focus',
    {
        variants: {
            size: {
                sm: 'h-7 pr-0.5 pl-2 text-meta',
                md: 'h-8 pr-1 pl-2.5 text-description',
            },
        },
        defaultVariants: {
            size: 'md',
        },
    },
);

/**
 * Masks a secret down to its last four characters.
 *
 * @param value - The secret.
 * @returns Bullets followed by the last four characters.
 */
function maskValue(value: string) {
    return `${'•'.repeat(Math.max(4, Math.min(16, value.length - 4)))}${value.slice(-4)}`;
}

type CopyFieldProps = Omit<React.ComponentProps<'div'>, 'onCopy'> &
    VariantProps<typeof copyFieldVariants> & {
        /** The value shown and copied. */
        value: string;
        /** Show only the last four characters. The full value is still what gets copied. */
        masked?: boolean;
        /** Accessible name for the field, e.g. "API key". */
        label?: string;
        /** Called after a successful copy, e.g. to fire a toast. */
        onCopy?: (value: string) => void;
        /** Render in a monospace face. Default true. */
        mono?: boolean;
    };

/**
 * A read-only value with a copy button: an API key, a webhook URL, an invite link. The text is
 * selectable, and the button confirms with a check mark.
 */
function CopyField({
    className,
    value,
    masked = false,
    label,
    onCopy,
    mono = true,
    size = 'md',
    ...props
}: CopyFieldProps) {
    return (
        <div data-slot="copy-field" data-size={size} className={cn(copyFieldVariants({ size }), className)} {...props}>
            <input
                data-slot="copy-field-input"
                readOnly
                aria-label={label}
                value={masked ? maskValue(value) : value}
                onFocus={(event) => event.currentTarget.select()}
                className={cn(
                    'h-full min-w-0 flex-1 truncate bg-transparent outline-none selection:bg-selection',
                    mono && 'font-mono',
                )}
            />
            <CopyButton
                value={value}
                onCopy={onCopy}
                label={label ? `Copy ${label.toLowerCase()}` : 'Copy'}
                size={size === 'sm' ? 'icon-xs' : 'icon-sm'}
            />
        </div>
    );
}

export { CopyField, copyFieldVariants };
export type { CopyFieldProps };
