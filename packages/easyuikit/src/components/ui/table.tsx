'use client';

import * as React from 'react';
import { cva } from 'class-variance-authority';
import { ChevronRightIcon } from 'lucide-react';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { Button } from './button.js';
import { LoadMore } from './load-more.js';
import type { LoadMoreProps } from './load-more.js';

type TableProps = React.ComponentProps<'table'> & {
    /**
     * Caps the container's height and scrolls the rows inside it, e.g. `max-h-96`. Pair it with
     * `<TableHeader sticky>` so the column names stay in view.
     */
    containerClassName?: string;
    /**
     * `fixed` sizes columns from the header widths (`style={{ width }}` on `TableHead`) instead of
     * the content, so long values truncate rather than push columns around. Defaults to `auto`.
     */
    layout?: 'auto' | 'fixed';
    /** Row height: 44px, or 36px with `compact` for long lists that people scan. */
    density?: 'default' | 'compact';
};

/**
 * A data table inside a horizontally scrollable container. Place it inside a card.
 *
 * The container marks which sides have rows scrolled out of view (`data-overflow-left`,
 * `data-overflow-right`) so pinned columns show their edge shadow only when something is under
 * them, and exposes its visible width as `--table-viewport` for {@link TableExpandedRow}.
 */
function Table({ className, containerClassName, layout = 'auto', density = 'default', ...props }: TableProps) {
    const containerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const container = containerRef.current;
        if (!container) return;
        const update = () => {
            const max = container.scrollWidth - container.clientWidth;
            container.toggleAttribute('data-overflow-left', container.scrollLeft > 0);
            container.toggleAttribute('data-overflow-right', container.scrollLeft < max - 1);
            container.style.setProperty('--table-viewport', `${container.clientWidth}px`);
        };
        update();
        container.addEventListener('scroll', update, { passive: true });
        const observer = new ResizeObserver(update);
        observer.observe(container);
        if (container.firstElementChild) observer.observe(container.firstElementChild);
        return () => {
            container.removeEventListener('scroll', update);
            observer.disconnect();
        };
    }, []);

    return (
        <div
            ref={containerRef}
            data-slot="table-container"
            data-density={density}
            className={cn('group/table relative w-full overflow-x-auto overscroll-x-contain', containerClassName)}
        >
            <table
                data-slot="table"
                className={cn(
                    'w-full caption-bottom text-description text-ink-2',
                    layout === 'fixed' && 'table-fixed',
                    className,
                )}
                {...props}
            />
        </div>
    );
}

/** Which side a column sticks to while the table scrolls sideways. */
type TablePin = 'left' | 'right';

/**
 * A pinned (sticky) cell. Opaque so rows slide under it; the row's hover, selected and expanded
 * tint is layered on top through `--row-tint`. The edge cell draws a line and a soft shadow on
 * its inner side once rows are scrolled under it.
 */
const pinnedCellVariants = cva(
    'sticky bg-surface after:pointer-events-none after:absolute after:inset-y-0 after:w-3 after:opacity-0 after:transition-opacity after:duration-fast after:ease-standard',
    {
        variants: {
            pinned: {
                left: 'after:left-full after:border-l after:border-line-2 after:bg-linear-to-r after:from-(--elev-soft) after:to-transparent group-data-overflow-left/table:after:opacity-100',
                right: 'after:right-full after:border-r after:border-line-2 after:bg-linear-to-l after:from-(--elev-soft) after:to-transparent group-data-overflow-right/table:after:opacity-100',
            },
            edge: { true: '', false: 'after:hidden' },
            part: {
                head: 'z-[calc(var(--z-sticky)+1)] bg-surface-sunken',
                cell: 'z-raised [background-image:linear-gradient(var(--row-tint),var(--row-tint))] ',
            },
        },
    },
);

type TablePinProps = {
    /** Keeps the column in view while the table scrolls sideways. Give pinned columns a width. */
    pinned?: TablePin;
    /** Distance from the pinned side in px: the widths of the pinned columns before this one. */
    pinOffset?: number;
    /** Draws the edge shadow. Set `false` on all but the innermost pinned column. Defaults to `true`. */
    pinEdge?: boolean;
};

function pinStyle(
    pinned: TablePin | undefined,
    offset: number,
    style: React.CSSProperties | undefined,
): React.CSSProperties | undefined {
    if (!pinned) return style;
    return { [pinned]: offset, ...style };
}

/**
 * The table head: a quiet strip that sets the names of the columns apart from the rows. `sticky` pins it to
 * the top of a height-capped {@link Table} (`containerClassName`) while the rows scroll under it.
 */
function TableHeader({ className, sticky = false, ...props }: React.ComponentProps<'thead'> & { sticky?: boolean }) {
    return (
        <thead
            data-slot="table-header"
            data-sticky={sticky || undefined}
            className={cn(
                'bg-surface-sunken [&_tr]:border-b [&_tr]:border-line [&_tr]:hover:[--row-tint:transparent]',
                sticky &&
                    '[&_th]:sticky [&_th]:top-0 [&_th]:z-sticky [&_th]:bg-surface-sunken [&_th]:shadow-[inset_0_-1px_0_var(--color-line)] [&_th[data-pinned]]:z-[calc(var(--z-sticky)+1)] [&_tr]:border-b-0',
                className,
            )}
            {...props}
        />
    );
}

/** The table body. The last row drops its bottom line so the card edge closes it. */
function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
    return <tbody data-slot="table-body" className={cn('[&_tr:last-child]:border-0', className)} {...props} />;
}

/** Totals or summary rows under the body. */
function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
    return (
        <tfoot
            data-slot="table-footer"
            className={cn(
                'border-t border-line font-medium text-ink [&>tr]:last:border-b-0 [&>tr]:hover:[--row-tint:transparent]',
                className,
            )}
            {...props}
        />
    );
}

/**
 * A row. Hover is a quiet plate; `data-state="selected"` tints it with the brand; a row holding an
 * open control (`aria-expanded="true"`) keeps the hover plate. The tint lives in `--row-tint` so
 * pinned cells can paint it over their opaque background.
 */
function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
    return (
        <tr
            data-slot="table-row"
            className={cn(
                'group/row border-b border-line-2 bg-(--row-tint) transition-colors duration-fast ease-standard [--row-tint:transparent] hover:[--row-tint:var(--color-hover-subtle)] has-aria-expanded:[--row-tint:var(--color-hover-subtle)] data-[state=selected]:[--row-tint:var(--color-selected)]',
                className,
            )}
            {...props}
        />
    );
}

type TableHeadProps = React.ComponentProps<'th'> &
    TablePinProps & {
        /** Over a column of numbers: aligned with them, at the end. */
        numeric?: boolean;
    };

/** A header cell: meta-sized, tertiary ink, never wraps. `pinned` keeps it in view. */
function TableHead({
    className,
    style,
    pinned,
    pinOffset = 0,
    pinEdge = true,
    numeric = false,
    ...props
}: TableHeadProps) {
    return (
        <th
            data-slot="table-head"
            data-pinned={pinned}
            style={pinStyle(pinned, pinOffset, style)}
            className={cn(
                'h-9 px-3 text-left align-middle text-meta font-medium whitespace-nowrap text-ink-3 first:pl-4 last:pr-4 [&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-0.5',
                numeric && 'text-right',
                pinned && pinnedCellVariants({ pinned, edge: pinEdge, part: 'head' }),
                className,
            )}
            {...props}
        />
    );
}

type TableCellProps = React.ComponentProps<'td'> &
    TablePinProps & {
        /**
         * How much the value matters. `primary` names the row, once in each. `quiet` is for what
         * people rarely read, such as a date. The rest needs nothing.
         */
        tone?: 'primary' | 'default' | 'quiet';
        /** Numbers and amounts: at the end, with figures of one width. */
        numeric?: boolean;
    };

/** A body cell at the height of the table's `density`. `pinned` keeps it in view. */
function TableCell({
    className,
    style,
    pinned,
    pinOffset = 0,
    pinEdge = true,
    tone = 'default',
    numeric = false,
    ...props
}: TableCellProps) {
    return (
        <td
            data-slot="table-cell"
            data-pinned={pinned}
            style={pinStyle(pinned, pinOffset, style)}
            className={cn(
                'h-11 px-3 py-2 align-middle whitespace-nowrap first:pl-4 last:pr-4 in-data-[density=compact]:h-9 in-data-[density=compact]:py-1 [&:has([role=checkbox])]:w-10 [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-0.5',
                tone === 'primary' && 'text-body font-medium text-ink in-data-[density=compact]:text-description',
                tone === 'quiet' && 'text-ink-3',
                numeric && 'text-right tabular-nums',
                pinned && pinnedCellVariants({ pinned, edge: pinEdge, part: 'cell' }),
                className,
            )}
            {...props}
        />
    );
}

type TableGroupRowProps = Omit<React.ComponentProps<'tr'>, 'title'> & {
    /** Columns to span: the table's column count. */
    colSpan: number;
    /** What the rows under it share, such as a month or a status. */
    title: React.ReactNode;
    /** How many rows are under it. */
    count?: number;
    /** At the end of the row, such as the total of the group. */
    trailing?: React.ReactNode;
};

/** Names the rows under it, in a table that is split by month, status or owner. */
function TableGroupRow({ colSpan, title, count, trailing, className, ...props }: TableGroupRowProps) {
    const locale = useLocale();
    return (
        <tr
            data-slot="table-group-row"
            className={cn('border-b border-line-2 bg-surface-sunken [&:not(:first-child)]:border-t', className)}
            {...props}
        >
            <th
                colSpan={colSpan}
                scope="colgroup"
                className="h-9 px-4 text-left text-description font-normal text-ink-3"
            >
                <div className="flex items-center gap-2">
                    <span className="flex items-center gap-2 font-medium text-ink">{title}</span>
                    {count === undefined ? null : <span className="tabular-nums">{count.toLocaleString(locale)}</span>}
                    {trailing ? <span className="ml-auto text-ink-2 tabular-nums">{trailing}</span> : null}
                </div>
            </th>
        </tr>
    );
}

type TableExpandTriggerProps = Omit<React.ComponentProps<typeof Button>, 'children'> & {
    /** The row is open. */
    expanded: boolean;
    /** Names the row for screen readers, e.g. "INV-1042". */
    rowLabel?: string;
};

/**
 * The chevron that opens a row's detail. Put it in the first cell, point `aria-controls` at the
 * {@link TableExpandedRow}'s `id`, and render that row right after this one while `expanded`.
 */
function TableExpandTrigger({ expanded, rowLabel, className, ...props }: TableExpandTriggerProps) {
    const verb = expanded ? 'Collapse' : 'Expand';
    return (
        <Button
            data-slot="table-expand-trigger"
            variant="ghost"
            size="icon-xs"
            aria-expanded={expanded}
            aria-label={rowLabel ? `${verb} ${rowLabel}` : `${verb} row`}
            className={cn('text-ink-3', className)}
            {...props}
        >
            <ChevronRightIcon
                strokeWidth={1.75}
                className={cn('transition-transform duration-fast ease-standard', expanded && 'rotate-90')}
            />
        </Button>
    );
}

type TableExpandedRowProps = React.ComponentProps<'tr'> & {
    /** Columns to span: the table's column count. */
    colSpan: number;
};

/**
 * The detail under an expanded row, across every column on a sunken plate. Its content stays in
 * view when the table is scrolled sideways.
 */
function TableExpandedRow({ colSpan, className, children, ...props }: TableExpandedRowProps) {
    return (
        <tr
            data-slot="table-expanded-row"
            className={cn('border-b border-line-2 bg-surface-sunken last:border-0', className)}
            {...props}
        >
            <td colSpan={colSpan} className="p-0">
                <div className="sticky left-0 max-w-(--table-viewport) animate-in p-4 whitespace-normal duration-fast fade-in-0">
                    {children}
                </div>
            </td>
        </tr>
    );
}

/** A caption under the table. Prefer a heading outside the card when the table needs a title. */
function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
    return (
        <caption
            data-slot="table-caption"
            className={cn('mt-3 mb-3 text-description text-ink-3', className)}
            {...props}
        />
    );
}

type TableLoadMoreProps = Omit<LoadMoreProps, keyof React.ComponentProps<'div'>> & {
    /** Columns to span: the table's column count. */
    colSpan: number;
};

/**
 * The last row of a table that loads in batches: {@link LoadMore} in a full-width cell. Render
 * it after {@link TableBody}, inside {@link Table}.
 */
function TableLoadMore({ colSpan, ...props }: TableLoadMoreProps) {
    if (!props.hasMore && !props.end) return null;
    return (
        <tbody data-slot="table-load-more">
            <tr>
                <td colSpan={colSpan} className="border-t border-line-2 p-0">
                    <LoadMore {...props} />
                </td>
            </tr>
        </tbody>
    );
}

export {
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableHead,
    TableRow,
    TableCell,
    TableCaption,
    TableLoadMore,
    TableExpandTrigger,
    TableGroupRow,
    TableExpandedRow,
    pinnedCellVariants,
};
export type {
    TableCellProps,
    TableGroupRowProps,
    TableHeadProps,
    TableExpandTriggerProps,
    TableExpandedRowProps,
    TableLoadMoreProps,
    TablePin,
    TablePinProps,
    TableProps,
};

export type TableHeaderProps = React.ComponentProps<typeof TableHeader>;
export type TableBodyProps = React.ComponentProps<typeof TableBody>;
export type TableFooterProps = React.ComponentProps<typeof TableFooter>;
export type TableRowProps = React.ComponentProps<typeof TableRow>;
export type TableCaptionProps = React.ComponentProps<typeof TableCaption>;
