import * as React from 'react';
import { cva } from 'class-variance-authority';
import type { VariantProps } from 'class-variance-authority';
import { Slot } from 'radix-ui';

import { cn } from '../../lib/utils.js';

/** Class variants for {@link Heading}. Each size is a type role from the tokens. */
const headingVariants = cva('font-medium text-balance text-ink', {
    variants: {
        size: {
            'page-title': 'text-page-title',
            'section-title': 'text-section-title',
            subsection: 'text-body',
            display: 'text-display',
            h1: 'text-h1',
            h2: 'text-h2',
            h3: 'text-h3',
            h4: 'text-h4',
            kicker: 'text-kicker text-ink-3 uppercase',
        },
    },
    defaultVariants: {
        size: 'section-title',
    },
});

type HeadingSize = NonNullable<VariantProps<typeof headingVariants>['size']>;
type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

const defaultLevel: Record<HeadingSize, HeadingLevel> = {
    'page-title': 1,
    'section-title': 2,
    subsection: 3,
    display: 1,
    h1: 1,
    h2: 2,
    h3: 3,
    h4: 4,
    kicker: 2,
};

type HeadingProps = React.ComponentProps<'h2'> &
    VariantProps<typeof headingVariants> & {
        /** The heading level in the document outline. Defaults from `size`; set it to keep order. */
        level?: HeadingLevel;
        /** Render the child element with the heading styles. */
        asChild?: boolean;
    };

/**
 * A heading in one of the type roles. `size` sets the look, `level` sets the element, so the
 * outline stays correct when a small heading sits high on a page.
 */
function Heading({ className, size = 'section-title', level, asChild = false, ...props }: HeadingProps) {
    const resolved = size ?? 'section-title';
    const Comp = asChild ? Slot.Root : (`h${level ?? defaultLevel[resolved]}` as 'h2');

    return (
        <Comp
            data-slot="heading"
            data-size={resolved}
            className={cn(headingVariants({ size: resolved }), className)}
            {...props}
        />
    );
}

/** Class variants for {@link Text}. */
const textVariants = cva('', {
    variants: {
        size: {
            body: 'text-body',
            'body-lg': 'text-body-lg',
            description: 'text-description',
            meta: 'text-meta',
            caption: 'text-caption',
            reading: 'text-reading',
            lead: 'text-lead',
        },
        tone: {
            default: 'text-ink',
            secondary: 'text-ink-2',
            tertiary: 'text-ink-3',
            brand: 'text-brand-deep',
            success: 'text-success-ink',
            warning: 'text-warning-ink',
            danger: 'text-danger-ink',
            inherit: '',
        },
        weight: {
            normal: 'font-normal',
            medium: 'font-medium',
            semibold: 'font-semibold',
        },
        truncate: {
            true: 'truncate',
            false: '',
        },
    },
    defaultVariants: {
        size: 'body',
        tone: 'default',
        weight: 'normal',
        truncate: false,
    },
});

type TextProps = Omit<React.ComponentProps<'p'>, 'color'> &
    VariantProps<typeof textVariants> & {
        /** The element to render. Defaults to `p`. */
        as?: 'p' | 'span' | 'div' | 'label' | 'small' | 'strong';
        /** Render the child element with the text styles. */
        asChild?: boolean;
    };

/** Running text in one of the product type roles, with a tone from the ink ramp. */
function Text({ className, size, tone, weight, truncate, as = 'p', asChild = false, ...props }: TextProps) {
    const Comp = asChild ? Slot.Root : (as as 'p');

    return (
        <Comp data-slot="text" className={cn(textVariants({ size, tone, weight, truncate }), className)} {...props} />
    );
}

export { Heading, Text, headingVariants, textVariants };
export type { HeadingProps, TextProps, HeadingSize, HeadingLevel };
