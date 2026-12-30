'use client';

import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { CheckIcon, ChevronDownIcon, PlusIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { useControllableState } from '../../hooks/use-controllable-state.js';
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
import { Popover, PopoverContent, PopoverTrigger } from './popover.js';
import { selectTriggerVariants } from './select.js';

/** One choice in a {@link Combobox} or multi-select. */
type ComboboxOption = {
    value: string;
    label: string;
    /** A second, quieter line or trailing hint. */
    description?: string;
    /** A leading icon or avatar. */
    icon?: React.ReactNode;
    /** Extra words that should match the search, e.g. an email for a person. */
    keywords?: Array<string>;
    disabled?: boolean;
};

type ComboboxProps = VariantProps<typeof selectTriggerVariants> &
    AsyncOptionsProps & {
        options: Array<ComboboxOption>;
        /** The chosen option's value, `""` for none. */
        value?: string;
        defaultValue?: string;
        onValueChange?: (value: string) => void;
        /** Trigger text when nothing is chosen. */
        placeholder?: string;
        searchPlaceholder?: string;
        /** Shown when nothing matches. */
        emptyText?: string;
        /**
         * Offers a "Create" row for a query that matches no option. Called with the query; add the
         * option and choose it there.
         */
        onCreate?: (query: string) => void;
        /** Label for the create row. Defaults to `Create "query"`. */
        createLabel?: (query: string) => React.ReactNode;
        /** Called on every keystroke, for options fetched from a server. Pair with `shouldFilter={false}`. */
        onSearchChange?: (query: string) => void;
        /** Set `false` when the parent filters the options itself. */
        shouldFilter?: boolean;
        /** Shows a loading row in place of the options, or a spinner in the search box over stale ones. */
        loading?: boolean;
        /**
         * The chosen option, when `options` may not contain it (a saved value before the first fetch,
         * or after a search that no longer matches it). Keeps the trigger's label.
         */
        selectedOption?: ComboboxOption;
        /** Clicking the chosen option again clears it. Defaults to `false`. */
        clearable?: boolean;
        disabled?: boolean;
        id?: string;
        /** Submits the chosen value with a surrounding `<form>` under this name, through a hidden input. */
        name?: string;
        className?: string;
        /** Class names for the popover panel, e.g. a wider `w-80`. */
        contentClassName?: string;
        'aria-invalid'?: React.AriaAttributes['aria-invalid'];
        'aria-label'?: string;
        'aria-labelledby'?: string;
        'aria-describedby'?: string;
    };

/**
 * A select with a search box: a field-shaped trigger that opens a filterable list. Arrow keys
 * move, Enter chooses, Escape closes. Use it over {@link Select} past roughly ten options, for
 * entity pickers (members, workspaces) and when the user may create a new option.
 *
 * For options from an API: `shouldFilter={false}`, `onSearchChange` to search the server,
 * `loading`, and `onLoadMore` / `hasMore` / `loadingMore` for infinite scroll in the list.
 * `useAsyncList` provides all of them.
 */
function Combobox({
    options,
    value: valueProp,
    defaultValue = '',
    onValueChange,
    placeholder = 'Select…',
    searchPlaceholder = 'Search…',
    emptyText = 'No results',
    onCreate,
    createLabel = (query) => `Create “${query}”`,
    onSearchChange,
    shouldFilter = true,
    loading = false,
    selectedOption,
    onLoadMore,
    hasMore,
    loadingMore,
    error,
    onRetry,
    onOpenChange,
    clearable = false,
    disabled,
    size = 'md',
    id,
    name,
    className,
    contentClassName,
    ...aria
}: ComboboxProps) {
    const [open, setOpen] = React.useState(false);
    const [search, setSearch] = React.useState('');
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const known = useKnownOptions(options, [selectedOption]);
    const selected = value ? known.get(value) : undefined;

    const query = search.trim();
    const canCreate =
        !!onCreate && !!query && !options.some((option) => option.label.toLowerCase() === query.toLowerCase());

    const handleOpenChange = (next: boolean) => {
        setOpen(next);
        onOpenChange?.(next);
        if (!next) {
            setSearch('');
            onSearchChange?.('');
        }
    };

    const choose = (next: string) => {
        setValue(clearable && next === value ? '' : next);
        handleOpenChange(false);
    };

    return (
        // Modal, as a select is, so its list also scrolls over a dialog.
        <Popover modal open={open} onOpenChange={handleOpenChange}>
            {name ? <input type="hidden" name={name} value={value} disabled={disabled} /> : null}
            <PopoverTrigger asChild disabled={disabled}>
                <button
                    type="button"
                    id={id}
                    role="combobox"
                    aria-expanded={open}
                    aria-haspopup="listbox"
                    data-slot="combobox-trigger"
                    data-placeholder={selected ? undefined : ''}
                    className={cn(selectTriggerVariants({ size }), className)}
                    {...aria}
                >
                    <span className="flex min-w-0 items-center gap-2 truncate">
                        {selected?.icon}
                        <span className="truncate">{selected ? selected.label : placeholder}</span>
                    </span>
                    <ChevronDownIcon strokeWidth={1.75} />
                </button>
            </PopoverTrigger>
            <PopoverContent
                align="start"
                className={cn('w-(--radix-popover-trigger-width) min-w-56 p-0', contentClassName)}
            >
                <Command
                    data-slot="combobox"
                    search={search}
                    onSearchChange={(next) => {
                        setSearch(next);
                        onSearchChange?.(next);
                    }}
                    shouldFilter={shouldFilter}
                >
                    <CommandInput placeholder={searchPlaceholder} loading={loading && options.length > 0} />
                    <CommandList>
                        {error && options.length === 0 ? (
                            <OptionsError error={error} onRetry={onRetry ?? onLoadMore} />
                        ) : loading && options.length === 0 ? (
                            <CommandLoading />
                        ) : (
                            <>
                                {canCreate ? null : <CommandEmpty>{emptyText}</CommandEmpty>}
                                <CommandGroup>
                                    {options.map((option) => (
                                        <CommandItem
                                            key={option.value}
                                            value={option.label}
                                            keywords={[option.value, ...(option.keywords ?? [])]}
                                            disabled={option.disabled}
                                            onSelect={() => choose(option.value)}
                                            aria-checked={option.value === value}
                                        >
                                            {option.icon}
                                            <span className="min-w-0 flex-1 truncate">{option.label}</span>
                                            {option.description ? (
                                                <span className="truncate text-meta text-ink-3">
                                                    {option.description}
                                                </span>
                                            ) : null}
                                            <CheckIcon
                                                strokeWidth={2}
                                                className={cn(
                                                    'text-ink',
                                                    option.value === value ? 'opacity-100' : 'opacity-0',
                                                )}
                                            />
                                        </CommandItem>
                                    ))}
                                    {canCreate ? (
                                        <CommandItem
                                            forceMount
                                            value={`create:${query}`}
                                            onSelect={() => {
                                                onCreate?.(query);
                                                handleOpenChange(false);
                                            }}
                                        >
                                            <PlusIcon strokeWidth={1.75} />
                                            <span className="truncate">{createLabel(query)}</span>
                                        </CommandItem>
                                    ) : null}
                                </CommandGroup>
                                <OptionsLoadMore
                                    onLoadMore={onLoadMore}
                                    hasMore={hasMore}
                                    loadingMore={loadingMore}
                                    error={error}
                                    onRetry={onRetry}
                                />
                            </>
                        )}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}

export { Combobox };
export type { ComboboxOption, ComboboxProps };
