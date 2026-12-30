'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { XIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Tag}. */
const tagVariants = cva(
    'relative inline-flex w-fit max-w-full shrink-0 items-center gap-1 rounded-md border border-line bg-surface font-medium whitespace-nowrap text-ink-2 transition-[color,background-color,border-color,box-shadow] duration-fast ease-standard has-[[data-slot=tag-toggle]:focus-visible]:shadow-focus data-disabled:pointer-events-none data-disabled:opacity-50 data-selected:border-brand-line data-selected:bg-brand-bg data-selected:text-brand-deep [&_svg]:pointer-events-none [&_svg]:shrink-0',
    {
        variants: {
            size: {
                sm: "h-5 px-1.5 text-caption [&_svg:not([class*='size-'])]:size-3",
                md: "h-6 px-2 text-meta [&_svg:not([class*='size-'])]:size-3.5",
            },
            selectable: {
                true: 'hover:border-line-strong hover:bg-surface-sunken data-selected:hover:bg-brand-bg',
                false: '',
            },
        },
        defaultVariants: {
            size: 'md',
            selectable: false,
        },
    },
);

type TagProps = Omit<React.ComponentProps<'span'>, 'onChange'> &
    Omit<VariantProps<typeof tagVariants>, 'selectable'> & {
        /** Makes the tag a toggle. Pair with `onSelectedChange`. */
        selected?: boolean;
        /** Called when a selectable tag is toggled. Its presence makes the tag selectable. */
        onSelectedChange?: (selected: boolean) => void;
        /** Makes the label a button, for a tag that changes when it is pressed. */
        onPress?: () => void;
        /** Shows a remove button. */
        onRemove?: () => void;
        /** Accessible name for the remove button. Defaults to "Remove". */
        removeLabel?: string;
        disabled?: boolean;
    };

/**
 * A chip for a value someone applied: a label, a filter, a recipient. It can be removable,
 * selectable (a toggle) or pressable, or both.
 */
function Tag({
    className,
    size = 'md',
    selected,
    onSelectedChange,
    onPress,
    onRemove,
    removeLabel = 'Remove',
    disabled = false,
    children,
    ...props
}: TagProps) {
    const selectable = onSelectedChange !== undefined || selected !== undefined;

    return (
        <span
            data-slot="tag"
            data-size={size}
            data-selected={selected || undefined}
            data-disabled={disabled || undefined}
            className={cn(
                tagVariants({ size, selectable: selectable || onPress !== undefined }),
                onRemove && 'pr-0.5',
                className,
            )}
            {...props}
        >
            {selectable || onPress ? (
                <button
                    type="button"
                    data-slot="tag-toggle"
                    aria-pressed={selectable ? !!selected : undefined}
                    disabled={disabled}
                    onClick={onPress ?? (() => onSelectedChange?.(!selected))}
                    className="inline-flex min-w-0 items-center gap-1 outline-none after:absolute after:inset-0 after:rounded-[inherit]"
                >
                    {children}
                </button>
            ) : (
                <span className="inline-flex min-w-0 items-center gap-1 truncate">{children}</span>
            )}
            {onRemove ? (
                <button
                    type="button"
                    data-slot="tag-remove"
                    aria-label={removeLabel}
                    disabled={disabled}
                    onClick={onRemove}
                    className="relative z-10 grid size-4 place-items-center rounded-sm text-ink-4 transition-colors duration-fast outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus"
                >
                    <XIcon className="size-3" strokeWidth={1.75} />
                </button>
            ) : null}
        </span>
    );
}

export { Tag, tagVariants };
export type { TagProps };
