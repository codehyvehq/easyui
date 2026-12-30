'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { Button } from './button.js';
import { Tag } from './tag.js';

/** A filter that is on, and how to take it off. */
type TableFilter = { label: string; onRemove: () => void };

type TableFilterRowProps = Omit<React.ComponentProps<'tr'>, 'children'> & {
    /** Columns to span: the table's column count. */
    colSpan: number;
    filters: ReadonlyArray<TableFilter>;
    /** Takes them all off. */
    onClear: () => void;
    /** What the filters leave, such as "3 of 1,275 workspaces". */
    summary?: React.ReactNode;
};

/**
 * The filters that are on, between the column names and the first row, where they explain what the
 * rows below are. It stays when nothing matches, so the way back is always in view. It keeps to the
 * visible width when the table scrolls sideways, and draws nothing when no filter is on.
 */
function TableFilterRow({ colSpan, filters, onClear, summary, className, ...props }: TableFilterRowProps) {
    if (filters.length === 0) return null;
    return (
        <tr data-slot="table-filter-row" className={cn('border-b border-line-2', className)} {...props}>
            <td colSpan={colSpan} className="p-0">
                <div className="sticky left-0 flex min-h-11 w-(--table-viewport) max-w-full flex-wrap items-center gap-x-2 gap-y-1.5 px-4 py-2">
                    <ul aria-label="Filters" className="flex min-w-0 flex-wrap items-center gap-1.5">
                        {filters.map(({ label, onRemove }) => (
                            <li key={label} className="flex min-w-0">
                                <Tag removeLabel={`Take off ${label}`} onRemove={onRemove}>
                                    {label}
                                </Tag>
                            </li>
                        ))}
                    </ul>
                    <Button variant="ghost" size="xs" onClick={onClear}>
                        Clear all
                    </Button>
                    {summary ? (
                        <span className="ml-auto text-description text-ink-3 tabular-nums">{summary}</span>
                    ) : null}
                </div>
            </td>
        </tr>
    );
}

export { TableFilterRow };
export type { TableFilter, TableFilterRowProps };
