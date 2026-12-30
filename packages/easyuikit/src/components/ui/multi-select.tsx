'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { CheckIcon, ChevronDownIcon, XIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { controlFrame } from './control.js';
import { useControllableState } from '../../hooks/use-controllable-state.js';
import type { ComboboxOption } from './combobox.js';
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandLoading,
} from './command.js';
import { OptionsError, OptionsLoadMore, useKnownOptions } from './async-options.js';
import type { AsyncOptionsProps } from './async-options.js';
import { Popover, PopoverAnchor, PopoverContent } from './popover.js';

/** Class variants for the {@link MultiSelect} trigger. It grows to fit wrapped chips. */
const multiSelectTriggerVariants = cva(
    [
        controlFrame,
        'flex w-full min-w-0 cursor-pointer items-center gap-1.5 text-left text-body outline-none hover:border-ink-4 focus-visible:border-ring focus-visible:shadow-focus-field aria-disabled:pointer-events-none aria-disabled:border-line aria-disabled:bg-surface-sunken aria-disabled:text-ink-3 aria-disabled:shadow-none aria-invalid:border-danger data-[state=open]:border-ring data-[state=open]:shadow-focus-field',
    ],
    {
        variants: {
            size: {
                sm: 'min-h-7 py-0.5 pr-2 pl-0.75',
                md: 'min-h-8 py-0.75 pr-2.5 pl-0.75',
                lg: 'min-h-9 py-1 pr-3 pl-1.5',
                xl: 'min-h-10 py-1.5 pr-3 pl-1.5',
            },
        },
        defaultVariants: { size: 'md' },
    },
);

type MultiSelectProps = VariantProps<typeof multiSelectTriggerVariants> &
    AsyncOptionsProps & {
        options: Array<ComboboxOption>;
        /** The chosen values, in the order they were picked. */
        value?: Array<string>;
        defaultValue?: Array<string>;
        onValueChange?: (value: Array<string>) => void;
        placeholder?: string;
        searchPlaceholder?: string;
        emptyText?: string;
        /** Called on every keystroke, for options fetched from a server. Pair with `shouldFilter={false}`. */
        onSearchChange?: (query: string) => void;
        /** Set `false` when the parent filters the options itself. */
        shouldFilter?: boolean;
        /** Shows a loading row in place of the options, or a spinner in the search box over stale ones. */
        loading?: boolean;
        /** The chosen options, when `options` may not contain them. Keeps the chips' labels. */
        selectedOptions?: Array<ComboboxOption>;
        /** Chips shown before collapsing the rest into "+N". Defaults to 3. */
        maxVisible?: number;
        /** The most values that may be chosen. Further options disable once it is reached. */
        max?: number;
        disabled?: boolean;
        id?: string;
        className?: string;
        contentClassName?: string;
        'aria-invalid'?: React.AriaAttributes['aria-invalid'];
        'aria-label'?: string;
        'aria-labelledby'?: string;
        'aria-describedby'?: string;
    };

/**
 * Picks several options from a searchable list and shows them as removable chips in the
 * trigger. The list stays open while choosing. Backspace in the empty search removes the last
 * chip.
 *
 * For options from an API, use the same async props as {@link Combobox}
 * (`shouldFilter={false}`, `onSearchChange`, `loading`, `onLoadMore`, `hasMore`, `loadingMore`)
 * and pass `selectedOptions` so chips keep their labels across searches.
 */
function MultiSelect({
    options,
    value: valueProp,
    defaultValue = [],
    onValueChange,
    placeholder = 'Select…',
    searchPlaceholder = 'Search…',
    emptyText = 'No results',
    onSearchChange,
    shouldFilter = true,
    loading = false,
    selectedOptions,
    onLoadMore,
    hasMore,
    loadingMore,
    error,
    onRetry,
    onOpenChange,
    maxVisible = 3,
    max,
    disabled = false,
    size = 'md',
    id,
    className,
    contentClassName,
    ...aria
}: MultiSelectProps) {
    const triggerRef = React.useRef<HTMLDivElement>(null);
    const [open, setOpen] = React.useState(false);
    const [search, setSearch] = React.useState('');
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });

    const byValue = useKnownOptions(options, selectedOptions ?? []);
    const chosen = value.map((v) => byValue.get(v)).filter((o): o is ComboboxOption => !!o);
    const shown = chosen.slice(0, maxVisible);
    const overflow = chosen.length - shown.length;
    const atMax = max !== undefined && value.length >= max;

    const toggle = (next: string) =>
        setValue((prev) => (prev.includes(next) ? prev.filter((v) => v !== next) : [...prev, next]));
    const remove = (next: string) => setValue((prev) => prev.filter((v) => v !== next));

    const handleOpenChange = (next: boolean) => {
        if (disabled) return;
        setOpen(next);
        onOpenChange?.(next);
        if (!next) {
            setSearch('');
            onSearchChange?.('');
        }
    };

    return (
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverAnchor asChild>
                <div
                    ref={triggerRef}
                    id={id}
                    role="combobox"
                    tabIndex={disabled ? -1 : 0}
                    aria-expanded={open}
                    aria-haspopup="listbox"
                    aria-disabled={disabled || undefined}
                    data-slot="multi-select-trigger"
                    data-state={open ? 'open' : 'closed'}
                    onClick={() => handleOpenChange(!open)}
                    onKeyDown={(event) => {
                        if (['Enter', ' ', 'ArrowDown'].includes(event.key)) {
                            event.preventDefault();
                            handleOpenChange(true);
                        }
                    }}
                    className={cn(multiSelectTriggerVariants({ size }), className)}
                    {...aria}
                >
                    <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1">
                        {chosen.length === 0 ? <span className="truncate px-1.5 text-ink-3">{placeholder}</span> : null}
                        {shown.map((option) => (
                            <span
                                key={option.value}
                                data-slot="multi-select-chip"
                                className="inline-flex h-6 max-w-40 items-center gap-1 rounded-sm bg-canvas-sunken pr-0.5 pl-1.5 text-description text-ink"
                            >
                                {option.icon}
                                <span className="truncate">{option.label}</span>
                                <button
                                    type="button"
                                    tabIndex={-1}
                                    aria-label={`Remove ${option.label}`}
                                    disabled={disabled}
                                    onClick={(event) => {
                                        event.stopPropagation();
                                        remove(option.value);
                                    }}
                                    className="inline-flex size-5 items-center justify-center rounded-xs text-ink-3 transition-colors duration-fast ease-standard hover:bg-hover hover:text-ink"
                                >
                                    <XIcon className="size-3" strokeWidth={2} />
                                </button>
                            </span>
                        ))}
                        {overflow > 0 ? (
                            <span className="inline-flex h-6 items-center rounded-sm bg-canvas-sunken px-1.5 text-description text-ink-2 tabular-nums">
                                +{overflow}
                            </span>
                        ) : null}
                    </span>
                    <ChevronDownIcon aria-hidden className="size-4 shrink-0 text-ink-3" strokeWidth={1.75} />
                </div>
            </PopoverAnchor>
            <PopoverContent
                align="start"
                className={cn('w-(--radix-popover-trigger-width) min-w-56 p-0', contentClassName)}
                onInteractOutside={(event) => {
                    if (triggerRef.current?.contains(event.target as Node)) event.preventDefault();
                }}
                onCloseAutoFocus={(event) => {
                    event.preventDefault();
                    triggerRef.current?.focus();
                }}
            >
                <Command
                    data-slot="multi-select"
                    search={search}
                    onSearchChange={(next) => {
                        setSearch(next);
                        onSearchChange?.(next);
                    }}
                    shouldFilter={shouldFilter}
                >
                    <CommandInput
                        placeholder={searchPlaceholder}
                        loading={loading && options.length > 0}
                        onKeyDown={(event) => {
                            if (event.key === 'Backspace' && !search && value.length) {
                                remove(value[value.length - 1]!);
                            }
                        }}
                    />
                    <CommandList aria-multiselectable>
                        {error && options.length === 0 ? (
                            <OptionsError error={error} onRetry={onRetry ?? onLoadMore} />
                        ) : loading && options.length === 0 ? (
                            <CommandLoading />
                        ) : (
                            <CommandEmpty>{emptyText}</CommandEmpty>
                        )}
                        <CommandGroup>
                            {options.map((option) => {
                                const checked = value.includes(option.value);
                                return (
                                    <CommandItem
                                        key={option.value}
                                        value={option.label}
                                        keywords={[option.value, ...(option.keywords ?? [])]}
                                        disabled={option.disabled || (atMax && !checked)}
                                        aria-checked={checked}
                                        onSelect={() => toggle(option.value)}
                                    >
                                        <span
                                            aria-hidden
                                            data-checked={checked || undefined}
                                            className="inline-flex size-4 shrink-0 items-center justify-center rounded-sm border border-line-strong bg-surface text-primary-foreground data-[checked]:border-primary data-[checked]:bg-primary"
                                        >
                                            {checked ? (
                                                <CheckIcon className="size-3 text-current" strokeWidth={2.5} />
                                            ) : null}
                                        </span>
                                        {option.icon}
                                        <span className="min-w-0 flex-1 truncate">{option.label}</span>
                                        {option.description ? (
                                            <span className="truncate text-meta text-ink-3">{option.description}</span>
                                        ) : null}
                                    </CommandItem>
                                );
                            })}
                        </CommandGroup>
                        <OptionsLoadMore
                            onLoadMore={onLoadMore}
                            hasMore={hasMore}
                            loadingMore={loadingMore}
                            error={error}
                            onRetry={onRetry}
                        />
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}

export { MultiSelect, multiSelectTriggerVariants };
export type { MultiSelectProps };
