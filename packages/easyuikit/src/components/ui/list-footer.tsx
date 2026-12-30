'use client';

import * as React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { Button } from './button.js';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select.js';
import { Spinner } from './spinner.js';

type ListFooterProps = Omit<React.ComponentProps<'div'>, 'onChange'> & {
    /** The page shown, from 1. */
    page: number;
    pageCount: number;
    onPageChange: (page: number) => void;
    pageSize: number;
    /** Page sizes to offer. Shown with `onPageSizeChange`. */
    pageSizeOptions?: ReadonlyArray<number>;
    onPageSizeChange?: (pageSize: number) => void;
    /** Holds the controls while a page loads. */
    loading?: boolean;
};

/**
 * The foot of every list and table: what is shown at the start, the page size and the page at the
 * end. `Pager` and `DataTable` both draw it, so that all lists end the same way.
 */
function ListFooter({
    className,
    children,
    page,
    pageCount,
    onPageChange,
    pageSize,
    pageSizeOptions,
    onPageSizeChange,
    loading = false,
    ...props
}: ListFooterProps) {
    const locale = useLocale();
    return (
        <div
            aria-busy={loading || undefined}
            className={cn(
                'flex min-h-12 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line px-4 py-2 text-description text-ink-3',
                className,
            )}
            {...props}
        >
            <span className="tabular-nums" aria-live="polite">
                {children}
            </span>
            <div className="flex items-center gap-x-5">
                {pageSizeOptions && pageSizeOptions.length > 1 && onPageSizeChange ? (
                    <div className="flex items-center gap-2">
                        <span aria-hidden className="hidden whitespace-nowrap sm:inline">
                            Rows per page
                        </span>
                        <Select
                            value={String(pageSize)}
                            disabled={loading}
                            onValueChange={(value) => onPageSizeChange(Number(value))}
                        >
                            <SelectTrigger size="sm" aria-label="Rows per page" className="w-16 text-description">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                {pageSizeOptions.map((size) => (
                                    <SelectItem key={size} value={String(size)}>
                                        {size}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                ) : null}
                {pageCount > 1 ? (
                    <nav aria-label="Pagination" className="flex items-center gap-1">
                        {loading ? <Spinner className="mr-1 size-3.5" label="Loading page" /> : null}
                        <span className="mr-2 whitespace-nowrap tabular-nums">
                            Page {page} of {pageCount.toLocaleString(locale)}
                        </span>
                        <Button
                            variant="outline"
                            size="icon-sm"
                            aria-label="Previous page"
                            disabled={loading || page <= 1}
                            onClick={() => onPageChange(page - 1)}
                        >
                            <ChevronLeftIcon strokeWidth={1.75} />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon-sm"
                            aria-label="Next page"
                            disabled={loading || page >= pageCount}
                            onClick={() => onPageChange(page + 1)}
                        >
                            <ChevronRightIcon strokeWidth={1.75} />
                        </Button>
                    </nav>
                ) : null}
            </div>
        </div>
    );
}

export { ListFooter };
export type { ListFooterProps };
