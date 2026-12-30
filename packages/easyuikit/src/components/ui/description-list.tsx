import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link DescriptionList}. */
const descriptionListVariants = cva('group/dl text-body', {
    variants: {
        layout: {
            /** Label left, value right, one pair per row. For detail panels and settings cards. */
            rows: 'flex flex-col divide-y divide-line-2',
            /** Label above value, in columns. For summaries at the top of a detail page. */
            grid: 'grid gap-x-6 gap-y-5',
        },
        columns: {
            1: '',
            2: '',
            3: '',
            4: '',
        },
    },
    compoundVariants: [
        { layout: 'grid', columns: 1, className: 'grid-cols-1' },
        { layout: 'grid', columns: 2, className: 'grid-cols-1 sm:grid-cols-2' },
        {
            layout: 'grid',
            columns: 3,
            className: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        },
        { layout: 'grid', columns: 4, className: 'grid-cols-2 lg:grid-cols-4' },
    ],
    defaultVariants: {
        layout: 'rows',
        columns: 2,
    },
});

type DescriptionListProps = React.ComponentProps<'dl'> & VariantProps<typeof descriptionListVariants>;

/** Key/value pairs. `rows` puts the label beside the value; `grid` puts it above, in columns. */
function DescriptionList({ className, layout = 'rows', columns = 2, ...props }: DescriptionListProps) {
    return (
        <dl
            data-slot="description-list"
            data-layout={layout}
            className={cn(descriptionListVariants({ layout, columns }), className)}
            {...props}
        />
    );
}

/** One label and value pair. */
function DescriptionItem({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="description-item"
            className={cn(
                'min-w-0',
                'group-data-[layout=rows]/dl:flex group-data-[layout=rows]/dl:flex-col group-data-[layout=rows]/dl:gap-1 group-data-[layout=rows]/dl:px-4 group-data-[layout=rows]/dl:py-3 sm:group-data-[layout=rows]/dl:flex-row sm:group-data-[layout=rows]/dl:items-baseline sm:group-data-[layout=rows]/dl:gap-4',
                'group-data-[layout=grid]/dl:flex group-data-[layout=grid]/dl:flex-col group-data-[layout=grid]/dl:gap-1',
                className,
            )}
            {...props}
        />
    );
}

/** The label. Tertiary ink; fixed width in the `rows` layout so values line up. */
function DescriptionTerm({ className, ...props }: React.ComponentProps<'dt'>) {
    return (
        <dt
            data-slot="description-term"
            className={cn(
                'shrink-0 text-ink-3 group-data-[layout=grid]/dl:text-meta group-data-[layout=rows]/dl:text-description sm:group-data-[layout=rows]/dl:w-40',
                className,
            )}
            {...props}
        />
    );
}

/** The value. Truncate long single-line values with `truncate`; wrap prose as is. */
function DescriptionDetails({ className, ...props }: React.ComponentProps<'dd'>) {
    return (
        <dd
            data-slot="description-details"
            className={cn('min-w-0 flex-1 break-words text-ink', className)}
            {...props}
        />
    );
}

export { DescriptionList, DescriptionItem, DescriptionTerm, DescriptionDetails, descriptionListVariants };
export type { DescriptionListProps };

export type DescriptionItemProps = React.ComponentProps<typeof DescriptionItem>;
export type DescriptionTermProps = React.ComponentProps<typeof DescriptionTerm>;
export type DescriptionDetailsProps = React.ComponentProps<typeof DescriptionDetails>;
