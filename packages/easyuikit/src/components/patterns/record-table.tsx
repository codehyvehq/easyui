'use client';

import type * as React from 'react';
import { type ComponentProps, Fragment, type ReactElement, type ReactNode } from 'react';
import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table.js';
import { type TableFilter, TableFilterRow } from '../ui/table-filter-row.js';

const inPanel = {};

export interface RecordTableColumn<T> {
    label: string;
    cell: (row: T) => ReactNode;
    /**
     * How much room the table needs to show it. `always` is also beside the name on a phone, and
     * `medium` on a tablet with the sidebar open. Without it, only a wide table has the column, and
     * `full` is for a column that needs the whole page.
     */
    shows?: 'always' | 'medium' | 'full';
    isEnd?: boolean;
    /** For what people rarely read, such as the day it was made. */
    isQuiet?: boolean;
}

export interface RecordTableProps<T> {
    label: string;
    rows: Array<T>;
    keyOf: (row: T) => string | number;
    /** The heading of the first column. */
    heading: string;
    name: (row: T) => string;
    /** Before the name. With it every row has the same height, and cuts what is longer. */
    tile?: (row: T) => ReactNode;
    /** Beside the name, such as an unusual status. */
    mark?: (row: T) => ReactNode;
    /** The second line, under the name. */
    about?: (row: T) => ReactNode;
    /** The page that the whole row opens, if it opens one. */
    href?: (row: T) => string | undefined;
    /** Its `target`, for a page that opens beside this one. */
    target?: (row: T) => string | undefined;
    /** More for its `tr`. */
    rowProps?: (row: T) => ComponentProps<'tr'>;
    /** What goes around its `tr` and draws nothing, such as a menu for a right click. */
    around?: (row: T, element: ReactElement) => ReactElement;
    /** The row opens in a panel over the list, not on a page of its own. */
    opensPanel?: boolean;
    columns: Array<RecordTableColumn<T>>;
    /** The filters that are on. They stand between the column names and the first row. */
    filters?: ReadonlyArray<TableFilter>;
    onClearFilters?: () => void;
    /** Beside the filters, what they leave, such as "3 of 1,275 workspaces". */
    filterSummary?: ReactNode;
    /** In place of the rows when there are none. */
    empty?: ReactNode;
}

const roomFor = {
    always: '',
    medium: '@max-[26rem]/table:hidden',
    wide: '@max-[42rem]/table:hidden',
    full: '@max-[52rem]/table:hidden',
};

/**
 * A list of records. With little room each takes two lines, without scrolling sideways. The width
 * of the table decides, not that of the window, because the sidebar takes a part of it.
 */
export function RecordTable<T>({
    label,
    rows,
    keyOf,
    heading,
    name,
    tile,
    mark,
    about,
    href,
    target,
    rowProps,
    around = (_, element) => element,
    opensPanel,
    columns,
    filters = [],
    onClearFilters = () => filters.forEach(({ onRemove }) => onRemove()),
    filterSummary,
    empty,
}: RecordTableProps<T>) {
    const place = ({ shows, isEnd }: RecordTableColumn<T>) => cn(roomFor[shows ?? 'wide'], isEnd && 'text-right');

    const cut = tile ? 'truncate' : 'wrap-anywhere';

    return (
        <div className="@container/table">
            <Table aria-label={label}>
                <TableHeader className="@max-[26rem]/table:sr-only">
                    <TableRow>
                        <TableHead scope="col">{heading}</TableHead>
                        {columns.map((column) => (
                            <TableHead key={column.label} scope="col" className={place(column)}>
                                {column.label}
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableFilterRow
                        colSpan={columns.length + 1}
                        filters={filters}
                        onClear={onClearFilters}
                        summary={filterSummary}
                    />
                    {rows.length === 0 && empty && (
                        <TableRow>
                            <TableCell colSpan={columns.length + 1} className="whitespace-normal">
                                {empty}
                            </TableCell>
                        </TableRow>
                    )}
                    {rows.map((row) => {
                        const page = href?.(row);
                        const more = rowProps?.(row);

                        const element = (
                            <TableRow {...more} className={cn('relative', more?.className)}>
                                <th
                                    scope="row"
                                    className={cn(
                                        'h-15 py-2 pr-3 pl-4 text-left align-middle font-normal',
                                        // It takes what the other columns leave, and no more.
                                        tile && 'w-full max-w-0',
                                    )}
                                >
                                    <div className={cn(tile && 'flex items-center gap-3')}>
                                        {tile?.(row)}
                                        <div className="min-w-0">
                                            <div
                                                className={cn(
                                                    'flex items-center gap-x-2',
                                                    tile ? 'h-5' : 'flex-wrap gap-y-1',
                                                )}
                                            >
                                                {page ? (
                                                    <AppLink
                                                        href={page}
                                                        target={target?.(row)}
                                                        draggable={false}
                                                        {...(opensPanel && inPanel)}
                                                        // Covers the row, so a click anywhere in it counts.
                                                        title={tile && name(row)}
                                                        className={cn(
                                                            'text-body font-medium text-ink outline-none after:absolute after:inset-0 focus-visible:after:shadow-focus-inset',
                                                            cut,
                                                        )}
                                                    >
                                                        {name(row)}
                                                    </AppLink>
                                                ) : (
                                                    <span
                                                        title={tile && name(row)}
                                                        className={cn('text-body font-medium text-ink', cut)}
                                                    >
                                                        {name(row)}
                                                    </span>
                                                )}
                                                {mark?.(row)}
                                            </div>
                                            {about && (
                                                <div className={cn('text-description text-ink-3', cut)}>
                                                    {about(row)}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </th>
                                {columns.map((column) => (
                                    <TableCell
                                        key={column.label}
                                        tone={column.isQuiet ? 'quiet' : 'default'}
                                        className={cn(
                                            '@max-[26rem]/table:pl-0',
                                            tile ? 'max-w-56 truncate' : '@max-[26rem]/table:whitespace-normal',
                                            // An amount or a day at the end is shown whole.
                                            tile && !column.isEnd && '@max-[26rem]/table:max-w-32',
                                            place(column),
                                        )}
                                    >
                                        {column.cell(row)}
                                    </TableCell>
                                ))}
                            </TableRow>
                        );

                        return <Fragment key={keyOf(row)}>{around(row, element)}</Fragment>;
                    })}
                </TableBody>
            </Table>
        </div>
    );
}

/** Lifts a button or link above the link that covers its row. */
export function InRow({ children }: { children: ReactNode }) {
    return <div className="relative z-raised inline-flex items-center gap-3">{children}</div>;
}

export type InRowProps = React.ComponentProps<typeof InRow>;
