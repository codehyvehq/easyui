'use client';

import * as React from 'react';
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from 'lucide-react';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { Button } from './button.js';
import { Checkbox } from './checkbox.js';
import { ListFooter } from './list-footer.js';
import { Skeleton } from './skeleton.js';
import {
    Table,
    TableBody,
    TableCell,
    TableExpandTrigger,
    TableExpandedRow,
    TableHead,
    TableHeader,
    TableLoadMore,
    TableRow,
} from './table.js';
import type { TableCellProps, TablePin } from './table.js';
import { TableFilterRow } from './table-filter-row.js';
import type { TableFilter } from './table-filter-row.js';

/** A value a column sorts by. `null` and `undefined` always sort last. */
type DataTableSortValue = string | number | Date | boolean | null | undefined;

/** One column of a {@link DataTable}. */
type DataTableColumn<T> = {
    /** Stable key; also the sort id. */
    id: string;
    /** Header content. Keep it to one or two words. */
    header: React.ReactNode;
    /** Renders the cell for a row. */
    cell: (row: T) => React.ReactNode;
    /** Makes the column sortable: return the value to compare. */
    sortValue?: (row: T) => DataTableSortValue;
    /** Shows the sort button without a `sortValue`, for `manualSort` (server) sorting. */
    sortable?: boolean;
    /** Right-align numbers, money and dates. */
    align?: 'left' | 'right';
    /** `primary` for the column that names the row, `quiet` for what people rarely read. */
    tone?: TableCellProps['tone'];
    /** Classes for the body cells of this column. */
    className?: string;
    /** Classes for the header cell of this column. */
    headClassName?: string;
    /** Fixed width in px. Required for pinned columns, except the innermost one on each side. */
    width?: number;
    /**
     * Keeps the column in view while the table scrolls sideways. List left-pinned columns first
     * and right-pinned ones last; the checkbox and expand columns pin with a left-pinned column.
     */
    pin?: TablePin;
};

/** The active sort, or `null` for the data's own order. */
type DataTableSort = { id: string; direction: 'asc' | 'desc' } | null;

/**
 * How rows past the first batch are reached: `pages` (footer with page buttons), `load-more`
 * (a Load more button under the rows), `infinite` (loads as you scroll), or `none` (every row).
 */
type DataTablePagination = 'pages' | 'load-more' | 'infinite' | 'none';

type DataTableProps<T> = {
    columns: Array<DataTableColumn<T>>;
    data: ReadonlyArray<T>;
    /** Returns a stable id for a row, used for keys and selection. */
    getRowId: (row: T) => string;
    /** Adds a checkbox column. */
    selectable?: boolean;
    /** Controlled selection. */
    selectedIds?: ReadonlyArray<string>;
    /** Initial selection when uncontrolled. */
    defaultSelectedIds?: ReadonlyArray<string>;
    onSelectedIdsChange?: (ids: Array<string>) => void;
    /** Controlled sort. */
    sort?: DataTableSort;
    /** The server sorts: rows keep the order of `data`, headers only report `onSortChange`. */
    manualSort?: boolean;
    /** Initial sort when uncontrolled. */
    defaultSort?: DataTableSort;
    onSortChange?: (sort: DataTableSort) => void;
    /** Rows per page, or per batch with `load-more` and `infinite`. */
    defaultPageSize?: number;
    /** Page sizes offered in the footer. */
    pageSizeOptions?: ReadonlyArray<number>;
    /** How rows past the first batch are reached. Defaults to `pages`. */
    pagination?: DataTablePagination;
    /** `false` is the same as `pagination="none"`. */
    paginate?: boolean;
    /**
     * Server loading for `load-more` and `infinite`: fetch the next batch and append it to `data`.
     * Without it, the table reveals `data` it already has, one batch at a time.
     */
    onLoadMore?: () => void;
    /** With `onLoadMore`: more rows exist on the server. */
    hasMore?: boolean;
    /** With `onLoadMore`: a batch is loading. */
    loadingMore?: boolean;
    /** With `onLoadMore`: the server's total, for "20 of 120". */
    totalCount?: number;
    /** With `onLoadMore`: the last load failed. Shows the message and Retry. */
    loadMoreError?: React.ReactNode;
    /**
     * Server pages for `pagination="pages"`: `data` is the current page, `totalCount` the total,
     * and the footer reports `onPageChange` / `onPageSizeChange` instead of slicing. While
     * `loading`, the current rows dim instead of turning into skeletons.
     */
    manualPagination?: boolean;
    /** With `manualPagination`: the page shown, from 1. */
    page?: number;
    onPageChange?: (page: number) => void;
    /** With `manualPagination`: rows per page. */
    pageSize?: number;
    onPageSizeChange?: (pageSize: number) => void;
    /**
     * Detail shown under a row when it is expanded. Adds a chevron column; clicking the row also
     * toggles it unless `onRowClick` is set.
     */
    renderExpanded?: (row: T) => React.ReactNode;
    /** With `renderExpanded`: which rows can expand. Defaults to all. */
    getRowCanExpand?: (row: T) => boolean;
    /** Controlled expanded rows. */
    expandedIds?: ReadonlyArray<string>;
    /** Initially expanded rows when uncontrolled. */
    defaultExpandedIds?: ReadonlyArray<string>;
    onExpandedIdsChange?: (ids: Array<string>) => void;
    /** `fixed` sizes columns from their `width` instead of their content. Defaults to `auto`. */
    layout?: 'auto' | 'fixed';
    /** Classes for the scroll area, e.g. `max-h-[480px]`: rows scroll under a sticky header. */
    containerClassName?: string;
    /** Row height: 44px, or 36px with `compact` for long lists that people scan. */
    density?: 'default' | 'compact';
    /** The ids of columns that are not shown. Pair it with a `ColumnMenu`. */
    hiddenColumns?: ReadonlyArray<string>;
    /**
     * What can be done with the selected rows. While some are selected it takes the place of the
     * column names, so nothing on the page moves. Use buttons of size `xs`.
     */
    selectionActions?: (ids: ReadonlyArray<string>, clear: () => void) => React.ReactNode;
    /** The filters that are on. They stand between the column names and the first row. */
    filters?: ReadonlyArray<TableFilter>;
    onClearFilters?: () => void;
    /** Beside the filters, what they leave, such as "3 of 128 invoices". */
    filterSummary?: React.ReactNode;
    /** The menu or button at the end of each row, such as `RowActionsMenu`. */
    rowActions?: (row: T) => React.ReactNode;
    /** Replaces the body with skeleton rows. */
    loading?: boolean;
    /** How many skeleton rows to show while loading. */
    loadingRows?: number;
    /** Shown in the body when there are no rows. */
    empty?: React.ReactNode;
    /** What one row is, singular, for the footer count ("member" → "1–10 of 42 members"). */
    noun?: string;
    /** Makes rows clickable. Clicks on checkboxes, buttons and links inside a row are ignored. */
    onRowClick?: (row: T) => void;
    className?: string;
};

function compareValues(a: DataTableSortValue, b: DataTableSortValue, locale: string) {
    const aEmpty = a === null || a === undefined || a === '';
    const bEmpty = b === null || b === undefined || b === '';
    if (aEmpty || bEmpty) return aEmpty === bEmpty ? 0 : aEmpty ? 1 : -1;
    if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
    if (typeof a === 'string' && typeof b === 'string') {
        return a.localeCompare(b, locale, {
            numeric: true,
            sensitivity: 'base',
        });
    }
    return Number(a) - Number(b);
}

function useControlled<V>(controlled: V | undefined, initial: V, onChange?: (value: V) => void) {
    const [inner, setInner] = React.useState(initial);
    const isControlled = controlled !== undefined;
    const value = isControlled ? controlled : inner;
    const setValue = React.useCallback(
        (next: V) => {
            if (!isControlled) setInner(next);
            onChange?.(next);
        },
        [isControlled, onChange],
    );
    return [value, setValue] as const;
}

/** Width of the checkbox and expand columns, in px (`w-10`). */
const CONTROL_WIDTH = 40;

type PinLayout = { pinned?: TablePin; pinOffset?: number; pinEdge?: boolean };

/**
 * Works out each column's sticky offset from the widths of the pinned columns before it, and
 * which column on each side draws the edge shadow. Index 0.. are the leading control columns.
 */
function layoutPins(widths: Array<number | undefined>, pins: Array<TablePin | undefined>) {
    const result: Array<PinLayout> = pins.map(() => ({}));
    let left = 0;
    let lastLeft = -1;
    pins.forEach((pin, i) => {
        if (pin !== 'left') return;
        result[i] = { pinned: 'left', pinOffset: left, pinEdge: false };
        left += widths[i] ?? 0;
        lastLeft = i;
    });
    let right = 0;
    let firstRight = -1;
    for (let i = pins.length - 1; i >= 0; i--) {
        if (pins[i] !== 'right') continue;
        result[i] = { pinned: 'right', pinOffset: right, pinEdge: false };
        right += widths[i] ?? 0;
        firstRight = i;
    }
    if (lastLeft >= 0) result[lastLeft]!.pinEdge = true;
    if (firstRight >= 0) result[firstRight]!.pinEdge = true;
    return result;
}

/**
 * A client-side data table: sortable headers, row selection, pagination,
 * loading and empty states. Hand-built on {@link Table}; place it inside a card.
 */
function DataTable<T>({
    columns: allColumns,
    data,
    getRowId,
    selectable = false,
    selectedIds: selectedIdsProp,
    defaultSelectedIds = [],
    onSelectedIdsChange,
    sort: sortProp,
    manualSort = false,
    defaultSort = null,
    onSortChange,
    defaultPageSize = 10,
    pageSizeOptions = [10, 25, 50],
    pagination: paginationProp = 'pages',
    paginate = true,
    onLoadMore,
    hasMore: hasMoreProp = false,
    loadingMore = false,
    totalCount,
    loadMoreError,
    containerClassName,
    manualPagination = false,
    page: pageProp,
    onPageChange,
    pageSize: pageSizeProp,
    onPageSizeChange,
    loading = false,
    loadingRows = 5,
    empty = 'No results.',
    noun = 'row',
    onRowClick,
    renderExpanded,
    getRowCanExpand,
    expandedIds: expandedIdsProp,
    defaultExpandedIds = [],
    onExpandedIdsChange,
    layout = 'auto',
    density = 'default',
    hiddenColumns,
    selectionActions,
    rowActions,
    filters = [],
    onClearFilters = () => filters.forEach(({ onRemove }) => onRemove()),
    filterSummary,
    className,
}: DataTableProps<T>) {
    const locale = useLocale();
    const columns = React.useMemo(
        () => (hiddenColumns?.length ? allColumns.filter(({ id }) => !hiddenColumns.includes(id)) : allColumns),
        [allColumns, hiddenColumns],
    );
    const [sort, setSort] = useControlled<DataTableSort>(sortProp, defaultSort, onSortChange);
    const [selected, setSelected] = useControlled<ReadonlyArray<string>>(
        selectedIdsProp,
        defaultSelectedIds,
        onSelectedIdsChange as ((ids: ReadonlyArray<string>) => void) | undefined,
    );
    const [expanded, setExpanded] = useControlled<ReadonlyArray<string>>(
        expandedIdsProp,
        defaultExpandedIds,
        onExpandedIdsChange as ((ids: ReadonlyArray<string>) => void) | undefined,
    );
    const expandedSet = React.useMemo(() => new Set(expanded), [expanded]);
    const expandable = renderExpanded !== undefined;
    const tableId = React.useId();
    const [pageSizeState, setPageSizeState] = React.useState(defaultPageSize);
    const [pageState, setPageState] = React.useState(0);
    const pageSize = manualPagination ? (pageSizeProp ?? defaultPageSize) : pageSizeState;
    const page = manualPagination ? (pageProp ?? 1) - 1 : pageState;
    /** Goes to a zero-based page: reported with `manualPagination`, kept internally otherwise. */
    const setPage = (index: number) => (manualPagination ? onPageChange?.(index + 1) : setPageState(index));
    const setPageSize = (size: number) => (manualPagination ? onPageSizeChange?.(size) : setPageSizeState(size));
    const pagination: DataTablePagination = paginate ? paginationProp : 'none';
    const incremental = pagination === 'load-more' || pagination === 'infinite';
    const server = incremental && onLoadMore !== undefined;
    // Client batches: how many rows of `data` are revealed so far.
    const [revealed, setRevealed] = React.useState(defaultPageSize);

    const sorted = React.useMemo(() => {
        const column = sort ? allColumns.find((c) => c.id === sort.id) : undefined;
        if (manualSort || !sort || !column?.sortValue) return data;
        const get = column.sortValue;
        const factor = sort.direction === 'asc' ? 1 : -1;
        return [...data].sort((a, b) => {
            const av = get(a);
            const bv = get(b);
            const aEmpty = av === null || av === undefined || av === '';
            const bEmpty = bv === null || bv === undefined || bv === '';
            // Empty values stay last in both directions.
            if (aEmpty || bEmpty) return compareValues(av, bv, locale);
            return compareValues(av, bv, locale) * factor;
        });
    }, [data, allColumns, sort, manualSort, locale]);

    const total = server || manualPagination ? (totalCount ?? sorted.length) : sorted.length;
    const paged = pagination === 'pages';
    const pageCount = paged ? Math.max(1, Math.ceil(total / pageSize)) : 1;
    const current = Math.min(page, pageCount - 1);
    const rows = paged
        ? manualPagination
            ? sorted
            : sorted.slice(current * pageSize, current * pageSize + pageSize)
        : incremental && !server
          ? sorted.slice(0, revealed)
          : sorted;
    // Server pages keep the current rows on screen (dimmed) while the next page loads.
    const skeleton = loading && !(manualPagination && rows.length > 0);
    const refreshing = loading && !skeleton;
    const hasMore = server ? hasMoreProp : incremental && revealed < sorted.length;
    const loadMore = server ? onLoadMore : () => setRevealed((n) => n + pageSize);

    const selectedSet = React.useMemo(() => new Set(selected), [selected]);
    const pageIds = rows.map(getRowId);
    const pageSelected = pageIds.filter((id) => selectedSet.has(id)).length;
    const headerChecked: boolean | 'indeterminate' =
        pageIds.length > 0 && pageSelected === pageIds.length ? true : pageSelected > 0 ? 'indeterminate' : false;

    function toggleRow(id: string, checked: boolean) {
        const next = new Set(selectedSet);
        if (checked) next.add(id);
        else next.delete(id);
        setSelected([...next]);
    }

    function togglePage(checked: boolean) {
        const next = new Set(selectedSet);
        for (const id of pageIds) {
            if (checked) next.add(id);
            else next.delete(id);
        }
        setSelected([...next]);
    }

    function toggleExpanded(id: string) {
        const next = new Set(expandedSet);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setExpanded([...next]);
    }

    function cycleSort(id: string) {
        if (!sort || sort.id !== id) setSort({ id, direction: 'asc' });
        else if (sort.direction === 'asc') setSort({ id, direction: 'desc' });
        else setSort(null);
        setPage(0);
    }

    const controls = (selectable ? 1 : 0) + (expandable ? 1 : 0);
    const colSpan = columns.length + controls + (rowActions ? 1 : 0);
    const acting = selectable && selectionActions !== undefined && selected.length > 0;
    // The control columns pin with the first column when it is pinned left.
    const controlPin = columns[0]?.pin === 'left' ? 'left' : undefined;
    const pins = layoutPins(
        [...Array<number>(controls).fill(CONTROL_WIDTH), ...columns.map((c) => c.width)],
        [...Array<TablePin | undefined>(controls).fill(controlPin), ...columns.map((c) => c.pin)],
    );
    const selectPin = selectable ? pins[0] : undefined;
    const expandPin = expandable ? pins[selectable ? 1 : 0] : undefined;
    const columnPins = pins.slice(controls);
    const widthStyle = (width: number | undefined) => (width === undefined ? undefined : { width, minWidth: width });
    const plural = (n: number) => (n === 1 ? noun : `${noun}s`);
    const from = total === 0 ? 0 : current * pageSize + 1;
    const to = paged ? Math.min(total, (current + 1) * pageSize) : total;

    return (
        <div data-slot="data-table" className={cn('flex flex-col', className)}>
            <Table
                aria-busy={loading || undefined}
                containerClassName={containerClassName}
                layout={layout}
                density={density}
            >
                <TableHeader sticky={containerClassName !== undefined}>
                    <TableRow>
                        {selectable ? (
                            <TableHead
                                {...selectPin}
                                className={cn(!selectPin?.pinned && 'relative')}
                                style={widthStyle(CONTROL_WIDTH)}
                            >
                                <Checkbox
                                    aria-label={paged ? 'Select all rows on this page' : 'Select all loaded rows'}
                                    checked={headerChecked}
                                    disabled={loading || rows.length === 0}
                                    onCheckedChange={(value) => togglePage(value === true)}
                                />
                                {acting ? (
                                    <div
                                        data-slot="data-table-selection"
                                        role="group"
                                        aria-label="Selected rows"
                                        className="absolute inset-y-0 left-10 z-sticky flex w-[calc(var(--table-viewport)---spacing(10))] animate-in items-center gap-1.5 overflow-x-auto bg-surface-sunken [scrollbar-width:none] *:shrink-0 pr-4 pl-3 duration-fast fade-in-0"
                                    >
                                        <span className="mr-2 text-description text-ink tabular-nums">
                                            {selected.length.toLocaleString(locale)} selected
                                        </span>
                                        {selectionActions(selected, () => setSelected([]))}
                                        <Button
                                            variant="ghost"
                                            size="xs"
                                            className="ml-auto"
                                            onClick={() => setSelected([])}
                                        >
                                            Clear
                                        </Button>
                                    </div>
                                ) : null}
                            </TableHead>
                        ) : null}
                        {expandable ? (
                            <TableHead {...expandPin} style={widthStyle(CONTROL_WIDTH)} className="pr-0 pl-3">
                                <span className="sr-only">Details</span>
                            </TableHead>
                        ) : null}
                        {columns.map((column, index) => {
                            const active = sort?.id === column.id ? sort.direction : undefined;
                            return (
                                <TableHead
                                    key={column.id}
                                    {...columnPins[index]}
                                    style={widthStyle(column.width)}
                                    aria-sort={
                                        column.sortValue || column.sortable
                                            ? active === 'asc'
                                                ? 'ascending'
                                                : active === 'desc'
                                                  ? 'descending'
                                                  : 'none'
                                            : undefined
                                    }
                                    numeric={column.align === 'right'}
                                    className={column.headClassName}
                                >
                                    {column.sortValue || column.sortable ? (
                                        <button
                                            type="button"
                                            data-slot="data-table-sort"
                                            // Under the bar of a selection it cannot be seen, so it is not reached either.
                                            tabIndex={acting ? -1 : undefined}
                                            onClick={() => cycleSort(column.id)}
                                            className={cn(
                                                'group/sort -mx-1.5 inline-flex h-6 items-center gap-1 rounded-sm px-1.5 transition-colors duration-fast ease-standard outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus-inset',
                                                active && 'text-ink',
                                                column.align === 'right' && 'flex-row-reverse',
                                            )}
                                        >
                                            {column.header}
                                            {active === 'asc' ? (
                                                <ArrowUpIcon className="size-3.5" strokeWidth={1.75} />
                                            ) : active === 'desc' ? (
                                                <ArrowDownIcon className="size-3.5" strokeWidth={1.75} />
                                            ) : (
                                                <ChevronsUpDownIcon
                                                    className="size-3.5 text-ink-4 opacity-0 transition-opacity duration-fast ease-standard group-hover/sort:opacity-100 group-focus-visible/sort:opacity-100 pointer-coarse:opacity-100"
                                                    strokeWidth={1.75}
                                                />
                                            )}
                                        </button>
                                    ) : (
                                        column.header
                                    )}
                                </TableHead>
                            );
                        })}
                        {rowActions ? (
                            <TableHead style={widthStyle(CONTROL_WIDTH + 12)}>
                                <span className="sr-only">Actions</span>
                            </TableHead>
                        ) : null}
                    </TableRow>
                </TableHeader>
                <TableBody
                    className={cn(
                        'transition-opacity duration-fast ease-standard',
                        refreshing && 'pointer-events-none opacity-60',
                    )}
                >
                    <TableFilterRow
                        colSpan={colSpan}
                        filters={filters}
                        onClear={onClearFilters}
                        summary={filterSummary}
                    />
                    {skeleton ? (
                        Array.from({ length: loadingRows }, (_, i) => (
                            <TableRow key={`loading-${i}`} className="hover:bg-transparent">
                                {selectable ? (
                                    <TableCell {...selectPin}>
                                        <Skeleton className="size-4 rounded-sm" />
                                    </TableCell>
                                ) : null}
                                {expandable ? <TableCell {...expandPin} className="pr-0 pl-3" /> : null}
                                {columns.map((column, j) => (
                                    <TableCell key={column.id} {...columnPins[j]}>
                                        <Skeleton
                                            className={cn(
                                                'h-4 rounded-sm',
                                                j === 0 ? 'w-36' : 'w-20',
                                                column.align === 'right' && 'ml-auto',
                                            )}
                                        />
                                    </TableCell>
                                ))}
                                {rowActions ? <TableCell /> : null}
                            </TableRow>
                        ))
                    ) : rows.length === 0 ? (
                        <TableRow className="hover:bg-transparent">
                            <TableCell colSpan={colSpan} className="h-32 text-center whitespace-normal text-ink-3">
                                {empty}
                            </TableCell>
                        </TableRow>
                    ) : (
                        rows.map((row) => {
                            const id = getRowId(row);
                            const isSelected = selectedSet.has(id);
                            const canExpand = expandable && (getRowCanExpand?.(row) ?? true);
                            const isExpanded = canExpand && expandedSet.has(id);
                            const detailId = `${tableId}-${id}-detail`;
                            const onClick = onRowClick
                                ? () => onRowClick(row)
                                : canExpand
                                  ? () => toggleExpanded(id)
                                  : undefined;
                            return (
                                <React.Fragment key={id}>
                                    <TableRow
                                        data-state={isSelected ? 'selected' : undefined}
                                        onClick={
                                            onClick
                                                ? (event) => {
                                                      const target = event.target as HTMLElement;
                                                      if (
                                                          target.closest(
                                                              'button, a, input, [role=checkbox], [role=menuitem]',
                                                          )
                                                      )
                                                          return;
                                                      onClick();
                                                  }
                                                : undefined
                                        }
                                        className={cn(onClick && 'cursor-pointer')}
                                    >
                                        {selectable ? (
                                            <TableCell {...selectPin}>
                                                <Checkbox
                                                    aria-label="Select row"
                                                    checked={isSelected}
                                                    onCheckedChange={(value) => toggleRow(id, value === true)}
                                                />
                                            </TableCell>
                                        ) : null}
                                        {expandable ? (
                                            <TableCell {...expandPin} className="py-0 pr-0 pl-3">
                                                {canExpand ? (
                                                    <TableExpandTrigger
                                                        expanded={isExpanded}
                                                        aria-controls={isExpanded ? detailId : undefined}
                                                        onClick={() => toggleExpanded(id)}
                                                    />
                                                ) : null}
                                            </TableCell>
                                        ) : null}
                                        {columns.map((column, index) => (
                                            <TableCell
                                                key={column.id}
                                                {...columnPins[index]}
                                                tone={column.tone}
                                                numeric={column.align === 'right'}
                                                className={cn(layout === 'fixed' && 'truncate', column.className)}
                                            >
                                                {column.cell(row)}
                                            </TableCell>
                                        ))}
                                        {rowActions ? (
                                            <TableCell className="overflow-hidden py-0 pl-0 text-right">
                                                <div className="inline-flex text-ink-3">{rowActions(row)}</div>
                                            </TableCell>
                                        ) : null}
                                    </TableRow>
                                    {isExpanded && renderExpanded ? (
                                        <TableExpandedRow id={detailId} colSpan={colSpan}>
                                            {renderExpanded(row)}
                                        </TableExpandedRow>
                                    ) : null}
                                </React.Fragment>
                            );
                        })
                    )}
                </TableBody>
                {incremental && !loading && rows.length > 0 ? (
                    <TableLoadMore
                        colSpan={colSpan}
                        mode={pagination === 'infinite' ? 'auto' : 'button'}
                        hasMore={hasMore}
                        loading={server && loadingMore}
                        onLoadMore={loadMore}
                        error={server ? loadMoreError : undefined}
                        status={
                            selectable && selected.length > 0
                                ? `${selected.length} selected`
                                : `${rows.length.toLocaleString(locale)} of ${total.toLocaleString(locale)} ${plural(total)}`
                        }
                        end={
                            rows.length > defaultPageSize
                                ? `All ${total.toLocaleString(locale)} ${plural(total)} loaded`
                                : undefined
                        }
                    />
                ) : null}
            </Table>

            {paged && !skeleton && total > 0 ? (
                <ListFooter
                    data-slot="data-table-footer"
                    page={current + 1}
                    pageCount={pageCount}
                    onPageChange={(next) => setPage(next - 1)}
                    pageSize={pageSize}
                    pageSizeOptions={pageSizeOptions}
                    onPageSizeChange={(size) => {
                        setPageSize(size);
                        setPage(0);
                    }}
                    loading={refreshing}
                >
                    {selectable && selected.length > 0 && !acting ? (
                        <>
                            <span className="font-medium text-ink">{selected.length.toLocaleString(locale)}</span> of{' '}
                            {total.toLocaleString(locale)} selected
                        </>
                    ) : (
                        <>
                            <span className="font-medium text-ink">
                                {from === to
                                    ? to.toLocaleString(locale)
                                    : `${from.toLocaleString(locale)}–${to.toLocaleString(locale)}`}
                            </span>{' '}
                            of {total.toLocaleString(locale)} {plural(total)}
                        </>
                    )}
                </ListFooter>
            ) : null}
        </div>
    );
}

export { DataTable };
export type { DataTableColumn, DataTablePagination, DataTableProps, DataTableSort, DataTableSortValue };
