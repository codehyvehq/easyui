'use client';

import * as React from 'react';
import { CheckIcon, CopyIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { useCopy } from '../../hooks/use-copy.js';
import { Button } from './button.js';

type CopyButtonProps = Omit<React.ComponentProps<typeof Button>, 'value' | 'onCopy'> & {
    /** The text written to the clipboard. A function is called at click time. */
    value: string | (() => string);
    /** Called after a successful copy. */
    onCopy?: (value: string) => void;
    /** Accessible name before copying. Defaults to "Copy". */
    label?: string;
    /** Accessible name and visible text after copying. Defaults to "Copied". */
    copiedLabel?: string;
    /** How long the check mark stays, in ms. */
    timeout?: number;
};

/**
 * Copies a value and swaps its icon for a check mark for a moment. Icon-only by default; pass
 * children for a labelled button, which then reads `copiedLabel` while confirmed.
 */
function CopyButton({
    value,
    onCopy,
    label = 'Copy',
    copiedLabel = 'Copied',
    timeout,
    variant = 'ghost',
    size,
    className,
    children,
    onClick,
    ...props
}: CopyButtonProps) {
    const { copied, copy } = useCopy({ timeout });
    const iconOnly = children == null;

    return (
        <Button
            type="button"
            data-slot="copy-button"
            data-copied={copied || undefined}
            variant={variant}
            size={size ?? (iconOnly ? 'icon-sm' : 'sm')}
            aria-label={iconOnly ? (copied ? copiedLabel : label) : undefined}
            className={cn(iconOnly && variant === 'ghost' && 'text-ink-3', className)}
            onClick={async (event) => {
                onClick?.(event);
                if (event.defaultPrevented) return;
                const text = typeof value === 'function' ? value() : value;
                if (await copy(text)) onCopy?.(text);
            }}
            {...props}
        >
            {copied ? (
                <CheckIcon key="check" strokeWidth={1.75} className="animate-pop-in text-success" />
            ) : (
                <CopyIcon key="copy" strokeWidth={1.75} />
            )}
            {iconOnly ? null : copied ? copiedLabel : children}
            <span aria-live="polite" className="visually-hidden">
                {copied ? copiedLabel : ''}
            </span>
        </Button>
    );
}

export { CopyButton };
export type { CopyButtonProps };
