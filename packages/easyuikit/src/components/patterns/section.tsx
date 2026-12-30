'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';

type SectionHeadingProps = Omit<React.ComponentProps<'div'>, 'title'> & {
    /** The section's name. */
    title: React.ReactNode;
    /** One line on what the section holds. */
    description?: React.ReactNode;
    /** A link or small button at the end of the heading row. */
    action?: React.ReactNode;
    /**
     * Heading level. Defaults to `h2`, under the page's `h1`. Use `h1` only when the section is the
     * page's main heading, such as a sign-in card.
     */
    as?: 'h1' | 'h2' | 'h3';
    /** Id for the heading element, so a region can point `aria-labelledby` at it. */
    titleId?: string;
};

/** A section's title and description, with an optional action at the end of the row. */
function SectionHeading({
    className,
    title,
    description,
    action,
    as: Heading = 'h2',
    titleId,
    ...props
}: SectionHeadingProps) {
    return (
        <div data-slot="section-heading" className={cn('flex items-end justify-between gap-4', className)} {...props}>
            <div className="flex min-w-0 flex-col gap-0.5">
                <Heading id={titleId} data-slot="section-title" className="text-section-title text-ink">
                    {title}
                </Heading>
                {description ? (
                    <p
                        data-slot="section-description"
                        className="max-w-reading text-description text-pretty text-ink-3"
                    >
                        {description}
                    </p>
                ) : null}
            </div>
            {action ? <div className="flex shrink-0 items-center gap-2">{action}</div> : null}
        </div>
    );
}

type SectionProps = Omit<React.ComponentProps<'section'>, 'title'> &
    Pick<SectionHeadingProps, 'title' | 'description' | 'action'> & {
        /** Classes for the card that wraps the children. */
        contentClassName?: string;
        /**
         * Wrap the children in a card. Defaults to `true`; set `false` when the children are cards
         * themselves, such as a grid of stat tiles.
         */
        card?: boolean;
    };

/**
 * A titled block of a page with the heading outside the card: the title and description sit on
 * the canvas and the content sits in a card under them. Stack sections with `gap-6`.
 */
function Section({
    className,
    title,
    description,
    action,
    card = true,
    contentClassName,
    children,
    ...props
}: SectionProps) {
    const id = React.useId();
    return (
        <section data-slot="section" aria-labelledby={id} className={cn('flex flex-col gap-3', className)} {...props}>
            <SectionHeading titleId={id} title={title} description={description} action={action} />
            {card ? (
                <div
                    data-slot="section-content"
                    className={cn(
                        'flex-1 overflow-hidden rounded-card border border-line bg-surface shadow-2xs',
                        contentClassName,
                    )}
                >
                    {children}
                </div>
            ) : (
                <div data-slot="section-content" className={contentClassName}>
                    {children}
                </div>
            )}
        </section>
    );
}

export { Section, SectionHeading };
export type { SectionProps, SectionHeadingProps };
