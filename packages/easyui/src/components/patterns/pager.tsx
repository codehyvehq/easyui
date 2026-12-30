'use client';

import * as React from 'react';

import { useLocale } from '../../lib/locale.js';
import { ListFooter } from '../ui/list-footer.js';

type PagerProps = Omit<React.ComponentProps<'div'>, 'onChange'> & {
    /** The page shown, from 1. */
    page: number;
    /** Rows per page. */
    pageSize: number;
    /** Rows across all pages. */
    total: number;
    /** Called with the page to show. */
    onPageChange: (page: number) => void;
    /** What one row is, e.g. "invoice". Defaults to "result". */
    noun?: string;
    /** The plural, when adding "s" is wrong, e.g. "people". */
    nounPlural?: string;
    /** Page sizes to offer. Shows a "Rows per page" select with `onPageSizeChange`. */
    pageSizeOptions?: ReadonlyArray<number>;
    onPageSizeChange?: (pageSize: number) => void;
    /** A page is loading from the server: shows a spinner and holds the controls until it lands. */
    loading?: boolean;
};

/**
 * A list's footer: which rows are showing out of how many, an optional page-size select, and
 * previous / next buttons when there is more than one page. For numbered pages use `Pagination`.
 * For pages from an API, `useAsyncPages` provides `page`, `pageSize`, `total` and `loading`.
 */
function Pager({
    className,
    page,
    pageSize,
    total,
    onPageChange,
    noun = 'result',
    nounPlural,
    pageSizeOptions,
    onPageSizeChange,
    loading = false,
    ...props
}: PagerProps) {
    const locale = useLocale();
    const pageCount = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(Math.max(1, page), pageCount);
    const from = total === 0 ? 0 : (current - 1) * pageSize + 1;
    const to = Math.min(total, current * pageSize);
    const plural = nounPlural ?? `${noun}s`;

    return (
        <ListFooter
            data-slot="pager"
            className={className}
            page={current}
            pageCount={pageCount}
            onPageChange={onPageChange}
            pageSize={pageSize}
            pageSizeOptions={pageSizeOptions}
            onPageSizeChange={onPageSizeChange}
            loading={loading}
            {...props}
        >
            <span className="font-medium text-ink">
                {from === to
                    ? to.toLocaleString(locale)
                    : `${from.toLocaleString(locale)}–${to.toLocaleString(locale)}`}
            </span>{' '}
            of {total.toLocaleString(locale)} {total === 1 ? noun : plural}
        </ListFooter>
    );
}

export { Pager };
export type { PagerProps };
