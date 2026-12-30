'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { SearchInput } from '../ui/search-input.js';
import { SegmentedControl, SegmentedControlItem } from '../ui/segmented-control.js';

/** One status in the bar's segmented filter. */
type FilterBarStatus = { value: string; label: string; count?: number };

type FilterBarProps = Omit<React.ComponentProps<'div'>, 'onChange'> & {
    /** The status filter's options, "All" first. Leave out for a search-only bar. */
    statuses?: ReadonlyArray<FilterBarStatus>;
    /** The status shown. */
    status?: string;
    onStatusChange?: (status: string) => void;
    /** Names the status filter for screen readers. Defaults to "Status". */
    statusLabel?: string;
    /** The search text, when controlled. */
    search?: string;
    /** Called on every keystroke. */
    onSearchChange?: (search: string) => void;
    /** Called once typing pauses for `debounce` ms; use it to reload the list. */
    onSearch?: (search: string) => void;
    /** Delay for `onSearch`, in ms. Defaults to 250. */
    debounce?: number;
    /** Says what the search matches, e.g. "Search members". */
    searchPlaceholder?: string;
    /** Controls at the end of the bar, such as a sort menu or an Export button. */
    actions?: React.ReactNode;
};

/**
 * The row above a list: a segmented status filter with counts, a search box, and room for an
 * action or two. It stacks on phones. Reset the list to page one when either filter changes.
 */
function FilterBar({
    className,
    statuses,
    status,
    onStatusChange,
    statusLabel = 'Status',
    search,
    onSearchChange,
    onSearch,
    debounce = 250,
    searchPlaceholder = 'Search',
    actions,
    children,
    ...props
}: FilterBarProps) {
    return (
        <div
            data-slot="filter-bar"
            role="search"
            className={cn('flex flex-col gap-2 sm:flex-row sm:items-center', className)}
            {...props}
        >
            {statuses && statuses.length > 0 ? (
                <SegmentedControl
                    aria-label={statusLabel}
                    value={status ?? statuses[0]!.value}
                    onValueChange={onStatusChange}
                    className="self-start sm:self-auto"
                >
                    {statuses.map((option) => (
                        <SegmentedControlItem key={option.value} value={option.value} count={option.count}>
                            {option.label}
                        </SegmentedControlItem>
                    ))}
                </SegmentedControl>
            ) : null}
            {children}
            <div className="flex items-center gap-2 sm:ml-auto">
                <SearchInput
                    value={search}
                    onValueChange={onSearchChange}
                    onSearch={onSearch}
                    debounce={debounce}
                    placeholder={searchPlaceholder}
                    aria-label={searchPlaceholder}
                    groupClassName="w-full sm:w-64"
                />
                {actions}
            </div>
        </div>
    );
}

export { FilterBar };
export type { FilterBarProps, FilterBarStatus };
