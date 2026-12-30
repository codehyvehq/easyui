import * as React from 'react';
import { ChevronRightIcon, MoreHorizontalIcon } from 'lucide-react';
import { Slot } from 'radix-ui';

import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';

/** The trail from the top of the app to the current page. */
function Breadcrumb({ 'aria-label': label = 'Breadcrumb', ...props }: React.ComponentProps<'nav'>) {
    return <nav data-slot="breadcrumb" aria-label={label} {...props} />;
}

/** The ordered list of crumbs. */
function BreadcrumbList({ className, ...props }: React.ComponentProps<'ol'>) {
    return (
        <ol
            data-slot="breadcrumb-list"
            className={cn('flex flex-wrap items-center gap-1 text-description break-words text-ink-3', className)}
            {...props}
        />
    );
}

/** One crumb: a link or the current page. */
function BreadcrumbItem({ className, ...props }: React.ComponentProps<'li'>) {
    return (
        <li
            data-slot="breadcrumb-item"
            className={cn('inline-flex min-w-0 items-center gap-1', className)}
            {...props}
        />
    );
}

/** A link to an ancestor page. Goes through `LinkProvider`; `asChild` styles another element. */
function BreadcrumbLink({ asChild, className, ...props }: React.ComponentProps<'a'> & { asChild?: boolean }) {
    const Comp = asChild ? Slot.Root : AppLink;
    return (
        <Comp
            data-slot="breadcrumb-link"
            className={cn(
                'cursor-pointer truncate rounded-xs transition-colors duration-fast ease-standard outline-none hover:text-ink focus-visible:shadow-focus',
                className,
            )}
            {...props}
        />
    );
}

/** The current page. Not a link. */
function BreadcrumbPage({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            data-slot="breadcrumb-page"
            aria-current="page"
            className={cn('truncate font-medium text-ink', className)}
            {...props}
        />
    );
}

/** The divider between crumbs. A chevron unless you pass children. */
function BreadcrumbSeparator({ children, className, ...props }: React.ComponentProps<'li'>) {
    return (
        <li
            data-slot="breadcrumb-separator"
            role="presentation"
            aria-hidden="true"
            className={cn('text-ink-4 [&>svg]:size-3.5', className)}
            {...props}
        >
            {children ?? <ChevronRightIcon strokeWidth={1.75} />}
        </li>
    );
}

/** Stands in for collapsed middle crumbs. Wrap it in a dropdown trigger to reveal them. */
function BreadcrumbEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
    return (
        <span
            data-slot="breadcrumb-ellipsis"
            role="presentation"
            aria-hidden="true"
            className={cn('flex size-6 items-center justify-center text-ink-3', className)}
            {...props}
        >
            <MoreHorizontalIcon className="size-4" strokeWidth={1.75} />
            <span className="sr-only">More</span>
        </span>
    );
}

export {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis,
};

export type BreadcrumbProps = React.ComponentProps<typeof Breadcrumb>;
export type BreadcrumbListProps = React.ComponentProps<typeof BreadcrumbList>;
export type BreadcrumbItemProps = React.ComponentProps<typeof BreadcrumbItem>;
export type BreadcrumbLinkProps = React.ComponentProps<typeof BreadcrumbLink>;
export type BreadcrumbPageProps = React.ComponentProps<typeof BreadcrumbPage>;
export type BreadcrumbSeparatorProps = React.ComponentProps<typeof BreadcrumbSeparator>;
export type BreadcrumbEllipsisProps = React.ComponentProps<typeof BreadcrumbEllipsis>;
