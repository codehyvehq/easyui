import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils.js';
import { getInitials } from './avatar.js';

/** Class variants for {@link EntityTile}. */
const entityTileVariants = cva(
    'grid shrink-0 place-items-center bg-canvas-sunken font-medium text-ink-2 uppercase select-none [&_svg]:shrink-0',
    {
        variants: {
            size: {
                sm: 'size-6 text-caption [&_svg]:size-3.5',
                md: 'size-8 text-meta [&_svg]:size-4',
                lg: 'size-10 text-body [&_svg]:size-5',
                xl: 'size-12 text-body-lg [&_svg]:size-6',
                // As high as the title and the description of a page.
                '2xl': 'size-14 text-[28px] leading-none tracking-tight [&_svg]:size-7',
            },
            shape: {
                round: 'rounded-full',
                square: 'rounded-md',
            },
            inactive: {
                true: 'opacity-55',
                false: '',
            },
        },
        compoundVariants: [{ size: '2xl', shape: 'square', className: 'rounded-xl' }],
        defaultVariants: { size: 'md', shape: 'round', inactive: false },
    },
);

type EntityTileProps = Omit<React.ComponentProps<'span'>, 'children'> &
    VariantProps<typeof entityTileVariants> & {
        /** The name the initials come from, and the tile's accessible name unless decorative. */
        name?: string;
        /** An icon instead of initials, e.g. for a team or department. */
        icon?: React.ReactNode;
        /** Hidden from assistive technology, for a tile beside the name it stands for. Defaults to `true`. */
        decorative?: boolean;
    };

/**
 * A small square or round tile standing for a person, team or other record: initials or an icon,
 * dimmed when the record is inactive. Unlike `Avatar`, it never loads an image.
 */
function EntityTile({
    className,
    size,
    shape,
    inactive,
    name = '',
    icon,
    decorative = true,
    ...props
}: EntityTileProps) {
    return (
        <span
            data-slot="entity-tile"
            data-inactive={inactive ? 'true' : undefined}
            {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': name })}
            className={cn(entityTileVariants({ size, shape, inactive }), className)}
            {...props}
        >
            {icon ?? getInitials(name)}
        </span>
    );
}

export { EntityTile, entityTileVariants };
export type { EntityTileProps };
