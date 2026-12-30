'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { SectionHeading } from './section.js';

type SettingsCardProps = Omit<React.ComponentProps<'section'>, 'title' | 'onSubmit'> & {
    /** The card's heading. */
    title: React.ReactNode;
    /** One line under the heading on what these settings change. */
    description?: React.ReactNode;
    /** A link, a small control or a count at the end of the heading row. */
    action?: React.ReactNode;
    /** Put the heading above the card, on the canvas, instead of inside it. */
    headingOutside?: boolean;
    /**
     * The heading's level. Defaults to `h2`, under the page's `h1`; pass `h1` when the card is the
     * page, as on sign-in and sign-up screens.
     */
    titleAs?: 'h1' | 'h2' | 'h3';
    /** The footer's buttons, at its end: usually one Save button. */
    footer?: React.ReactNode;
    /** A short note at the start of the footer, opposite the buttons. */
    hint?: React.ReactNode;
    /** Destructive settings: a danger frame and a tinted footer. The heading stays in ink. */
    danger?: boolean;
    /** Render the card as a `<form>` and call this on submit (the default is prevented). */
    onSubmit?: (event: React.FormEvent<HTMLFormElement>) => void;
    /** Classes for the body wrapper. */
    contentClassName?: string;
    /**
     * Padding scale. `default` suits settings pages; `lg` gives a standalone card, such as a sign-in
     * form, room around its fields and footer.
     */
    size?: 'default' | 'lg';
};

const SIZES = {
    default: { content: 'gap-4 p-4', footer: 'px-4 py-3' },
    lg: { content: 'gap-6 p-8', footer: 'px-8 py-4' },
} as const;

/**
 * A titled card of settings with a footer strip for its save button. Pass `onSubmit` to make the
 * whole card one form, so Enter in a field submits it.
 */
function SettingsCard({
    className,
    title,
    description,
    action,
    headingOutside = false,
    titleAs = 'h2',
    footer,
    hint,
    danger = false,
    onSubmit,
    contentClassName,
    size = 'default',
    children,
    ...props
}: SettingsCardProps) {
    const id = React.useId();
    const heading = (
        <SectionHeading as={titleAs} titleId={id} title={title} description={description} action={action} />
    );

    const inner = (
        <>
            {!headingOutside || children ? (
                <div
                    data-slot="settings-card-content"
                    className={cn('flex flex-col', SIZES[size].content, contentClassName)}
                >
                    {headingOutside ? null : heading}
                    {children}
                </div>
            ) : null}
            {footer || hint ? (
                <div
                    data-slot="settings-card-footer"
                    className={cn(
                        'flex flex-wrap items-center gap-3 border-t',
                        SIZES[size].footer,
                        danger ? 'border-danger-line bg-danger-bg' : 'border-line-2 bg-surface-sunken',
                    )}
                >
                    {hint ? (
                        <p
                            data-slot="settings-card-hint"
                            className={cn(
                                'flex min-h-8 min-w-0 flex-1 items-center text-meta',
                                danger ? 'text-danger-ink' : 'text-ink-3',
                            )}
                        >
                            {hint}
                        </p>
                    ) : null}
                    <div className={cn('flex items-center gap-2', !hint && 'ml-auto')}>{footer}</div>
                </div>
            ) : null}
        </>
    );

    const cardClass = cn(
        // It fills the section, so that cards side by side are equally high.
        'flex-1 overflow-hidden rounded-card border bg-surface shadow-2xs',
        danger ? 'border-danger-line' : 'border-line',
    );

    const card = onSubmit ? (
        // POST, so a submit before the page hydrates sends the fields in the body, never the URL.
        <form
            method="post"
            noValidate
            data-slot="settings-card-form"
            className={cardClass}
            onSubmit={(event) => {
                event.preventDefault();
                onSubmit(event);
            }}
        >
            {inner}
        </form>
    ) : (
        <div className={cardClass}>{inner}</div>
    );

    return (
        <section
            data-slot="settings-card"
            data-danger={danger || undefined}
            data-size={size}
            aria-labelledby={id}
            className={cn('flex flex-col gap-3', className)}
            {...props}
        >
            {headingOutside ? heading : null}
            {card}
        </section>
    );
}

export { SettingsCard };
export type { SettingsCardProps };
