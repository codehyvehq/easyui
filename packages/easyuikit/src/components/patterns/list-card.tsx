import * as React from 'react';

import { cn } from '../../lib/utils.js';

type ListCardProps = React.ComponentProps<'section'> & {
    /** Above the rows, divided from them, e.g. a filter bar or a title with actions. */
    header?: React.ReactNode;
    /** Below the rows, divided from them, e.g. a pager or Load more. */
    footer?: React.ReactNode;
};

/**
 * The bordered card a list sits in: an optional header, the rows (a grouped `List`, a table or a
 * `ListStateView`) and an optional footer. Name it with `aria-label` or `aria-labelledby` when the
 * page has more than one.
 */
function ListCard({ className, header, footer, children, ...props }: ListCardProps) {
    return (
        <section
            data-slot="list-card"
            className={cn('overflow-hidden rounded-card border border-line bg-surface shadow-2xs', className)}
            {...props}
        >
            {header ? (
                <div data-slot="list-card-header" className="border-b border-line px-4 py-3">
                    {header}
                </div>
            ) : null}
            <div data-slot="list-card-body">{children}</div>
            {footer ? (
                <div
                    data-slot="list-card-footer"
                    className="border-t border-line-2 px-4 py-3 has-[>[data-slot=pager]]:border-t-0 has-[>[data-slot=pager]]:p-0"
                >
                    {footer}
                </div>
            ) : null}
        </section>
    );
}

export { ListCard };
export type { ListCardProps };
