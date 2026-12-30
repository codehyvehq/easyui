import * as React from 'react';
import { ChevronLeftIcon, ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react';
import { Slot } from 'radix-ui';

import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { buttonVariants } from './button.js';

/** Page navigation for a long list. Give it an `aria-label` if there is more than one. */
function Pagination({ className, 'aria-label': label = 'Pagination', ...props }: React.ComponentProps<'nav'>) {
    return (
        <nav data-slot="pagination" aria-label={label} className={cn('flex justify-center', className)} {...props} />
    );
}

/** The row of page controls. */
function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
    return (
        <ul data-slot="pagination-content" className={cn('flex flex-row items-center gap-1', className)} {...props} />
    );
}

/** Wraps one control. */
function PaginationItem({ ...props }: React.ComponentProps<'li'>) {
    return <li data-slot="pagination-item" {...props} />;
}

type PaginationLinkProps = React.ComponentProps<'a'> & {
    /** The current page. Sets `aria-current="page"`. */
    isActive?: boolean;
    /** Matches Button sizes. Page numbers use `icon`, prev/next use `md`. */
    size?: 'icon' | 'icon-sm' | 'sm' | 'md';
    /** Disable the control (renders `aria-disabled` and drops pointer events). */
    disabled?: boolean;
    /** Style a `<button>` or another element instead of the link of `LinkProvider`. */
    asChild?: boolean;
};

/** A page number or prev/next control. */
function PaginationLink({ className, isActive, size = 'icon', disabled, asChild, ...props }: PaginationLinkProps) {
    const Comp = asChild ? Slot.Root : AppLink;
    return (
        <Comp
            data-slot="pagination-link"
            data-active={isActive || undefined}
            aria-current={isActive ? 'page' : undefined}
            aria-disabled={disabled || undefined}
            tabIndex={disabled ? -1 : undefined}
            className={cn(
                buttonVariants({ variant: isActive ? 'outline' : 'ghost', size }),
                'cursor-pointer tabular-nums aria-disabled:pointer-events-none aria-disabled:opacity-50',
                !isActive && 'text-ink-2',
                className,
            )}
            {...props}
        />
    );
}

/** "Previous" control. The label hides below `sm`. */
function PaginationPrevious({ className, children, ...props }: PaginationLinkProps) {
    return (
        <PaginationLink aria-label="Go to previous page" size="md" className={cn('gap-1 px-2', className)} {...props}>
            <ChevronLeftIcon strokeWidth={1.75} />
            <span className="hidden sm:block">{children ?? 'Previous'}</span>
        </PaginationLink>
    );
}

/** "Next" control. The label hides below `sm`. */
function PaginationNext({ className, children, ...props }: PaginationLinkProps) {
    return (
        <PaginationLink aria-label="Go to next page" size="md" className={cn('gap-1 px-2', className)} {...props}>
            <span className="hidden sm:block">{children ?? 'Next'}</span>
            <ChevronRightIcon strokeWidth={1.75} />
        </PaginationLink>
    );
}

/** Stands in for skipped page numbers. */
function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            data-slot="pagination-ellipsis"
            aria-hidden
            className={cn('flex size-8 items-center justify-center text-ink-3', className)}
            {...props}
        >
            <MoreHorizontalIcon className="size-4" strokeWidth={1.75} />
            <span className="sr-only">More pages</span>
        </span>
    );
}

/**
 * The page numbers to show, with `"ellipsis"` where pages are skipped. Always includes the
 * first and last page and `siblings` pages either side of the current one.
 *
 * @example getPaginationRange(6, 20) // [1, "ellipsis", 5, 6, 7, "ellipsis", 20]
 */
function getPaginationRange(page: number, pageCount: number, siblings = 1): Array<number | 'ellipsis'> {
    const total = siblings * 2 + 5;
    if (pageCount <= total) return Array.from({ length: pageCount }, (_, i) => i + 1);

    const start = Math.max(page - siblings, 2);
    const end = Math.min(page + siblings, pageCount - 1);
    const showLeft = start > 3;
    const showRight = end < pageCount - 2;

    if (!showLeft) {
        const count = siblings * 2 + 3;
        return [...Array.from({ length: count }, (_, i) => i + 1), 'ellipsis', pageCount];
    }
    if (!showRight) {
        const count = siblings * 2 + 3;
        return [1, 'ellipsis', ...Array.from({ length: count }, (_, i) => pageCount - count + i + 1)];
    }
    return [1, 'ellipsis', ...Array.from({ length: end - start + 1 }, (_, i) => start + i), 'ellipsis', pageCount];
}

export {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
    getPaginationRange,
};
export type { PaginationLinkProps };

export type PaginationProps = React.ComponentProps<typeof Pagination>;
export type PaginationContentProps = React.ComponentProps<typeof PaginationContent>;
export type PaginationItemProps = React.ComponentProps<typeof PaginationItem>;
export type PaginationPreviousProps = React.ComponentProps<typeof PaginationPrevious>;
export type PaginationNextProps = React.ComponentProps<typeof PaginationNext>;
export type PaginationEllipsisProps = React.ComponentProps<typeof PaginationEllipsis>;
