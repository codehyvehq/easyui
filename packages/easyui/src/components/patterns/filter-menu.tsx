'use client';

import { ListFilterIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '../ui/button.js';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover.js';
import { Tag } from '../ui/tag.js';

export interface FilterMenuProps {
    /** How many filters are on. Shown in the button. */
    count: number;
    /** Each filter in a `FilterPart`. */
    children: ReactNode;
    /** Open at first, when the menu keeps its own state. */
    defaultOpen?: boolean;
}

/** The filters of a list that has several, behind one button. An icon alone in a narrow `@container`. */
export function FilterMenu({ count, children, defaultOpen }: FilterMenuProps) {
    return (
        <Popover defaultOpen={defaultOpen}>
            <PopoverTrigger asChild>
                <Button variant="outline" aria-label={count > 0 ? `Filter, ${count} on` : undefined}>
                    <ListFilterIcon aria-hidden strokeWidth={1.75} />
                    <span className="@max-[34rem]:sr-only">Filter</span>
                    {count > 0 && <span className="text-meta text-ink-3 tabular-nums">{count}</span>}
                </Button>
            </PopoverTrigger>
            <PopoverContent align="end" aria-label="Filter" className="flex flex-col gap-3">
                {children}
            </PopoverContent>
        </Popover>
    );
}

export interface FilterPartProps {
    /** What it narrows by. Give the control inside the same accessible name. */
    label: string;
    /** One control, such as a `Combobox`. */
    children: ReactNode;
}

/** One filter of a `FilterMenu`: its name over its control. */
export function FilterPart({ label, children }: FilterPartProps) {
    return (
        <div className="flex flex-col gap-1.5">
            <span aria-hidden className="text-meta font-medium text-ink-3">
                {label}
            </span>
            {children}
        </div>
    );
}

export interface FilterTagsProps {
    /** What is on, and how to take it off. */
    filters: Array<{ label: string; onRemove: () => void }>;
    /** Takes them all off. */
    onClear: () => void;
}

/** The filters that are on, for a list that is not a table, such as a grid of cards. A table shows its own. */
export function FilterTags({ filters, onClear }: FilterTagsProps) {
    if (filters.length === 0) return null;

    return (
        <div className="flex flex-wrap items-center gap-2">
            <ul aria-label="Filters" className="flex min-w-0 flex-wrap items-center gap-2">
                {filters.map(({ label, onRemove }) => (
                    <li key={label} className="flex min-w-0">
                        <Tag removeLabel={`Take off ${label}`} onRemove={onRemove}>
                            {label}
                        </Tag>
                    </li>
                ))}
            </ul>
            <Button variant="ghost" size="sm" onClick={onClear}>
                Clear filters
            </Button>
        </div>
    );
}
