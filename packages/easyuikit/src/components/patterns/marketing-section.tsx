import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { useReveal } from '../../hooks/use-reveal.js';

/**
 * A faint blueprint grid behind a section: 1px lines every 24px in the line colour, fading out
 * towards the edges. Decorative; fills its positioned parent.
 */
function BlueprintGrid({ className }: { className?: string }) {
    return (
        <div
            aria-hidden
            data-slot="blueprint-grid"
            className={cn('pointer-events-none absolute inset-0 -z-10', className)}
            style={{
                backgroundImage:
                    'linear-gradient(to right, var(--color-line) 1px, transparent 1px), linear-gradient(to bottom, var(--color-line) 1px, transparent 1px)',
                backgroundSize: '24px 24px',
                maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)',
                WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 100%)',
            }}
        />
    );
}

type MarketingSectionProps = Omit<React.ComponentProps<'section'>, 'title'> & {
    /** The anchor id; also labels the section through its heading. */
    id?: string;
    /** A short uppercase label above the title, e.g. "Features". */
    kicker?: React.ReactNode;
    title?: React.ReactNode;
    /** One or two sentences under the title. */
    lead?: React.ReactNode;
    /** The title's level. Defaults to `h2`; the page's `h1` is usually the hero. */
    titleAs?: 'h1' | 'h2' | 'h3';
    /** `sunken` sets the section on the sunken canvas; `navy` on the dark panel with light text. */
    tone?: 'default' | 'sunken' | 'navy';
    /** `reading` narrows the content to a comfortable line length. */
    width?: 'landing' | 'reading';
    /** Centre the heading block, or `split` it: title on the left, lead on the right from `lg`. */
    align?: 'start' | 'center' | 'split';
    /** Draw the blueprint grid behind the section. */
    grid?: boolean;
    /** Fade the section in as it enters the viewport. Defaults to `true`. */
    reveal?: boolean;
};

/**
 * A section of a public page: an optional kicker, title and lead, then its content, inside the
 * landing or reading width with the site's side gutters and section spacing.
 */
function MarketingSection({
    id,
    kicker,
    title,
    lead,
    titleAs: Title = 'h2',
    tone = 'default',
    width = 'landing',
    align = 'start',
    grid = false,
    reveal = true,
    className,
    children,
    ...props
}: MarketingSectionProps) {
    const revealProps = useReveal<HTMLDivElement>();
    const titleId = id ? `${id}-title` : undefined;

    return (
        <section
            id={id}
            aria-labelledby={title ? titleId : undefined}
            data-slot="marketing-section"
            className={cn(
                'relative isolate overflow-hidden py-20 md:py-28',
                tone === 'sunken' && 'bg-canvas',
                tone === 'navy' && 'bg-navy text-white',
                tone === 'default' && 'bg-surface',
                className,
            )}
            {...props}
        >
            {grid && <BlueprintGrid />}
            <div
                ref={reveal ? revealProps.ref : undefined}
                data-reveal={reveal ? revealProps['data-reveal'] : undefined}
                className={cn(
                    'mx-auto px-4 md:px-6',
                    width === 'reading' ? 'max-w-reading' : 'max-w-landing',
                    reveal && revealProps.className,
                )}
            >
                {(kicker || title || lead) && (
                    <div
                        className={cn(
                            'mb-10 flex flex-col gap-5 md:mb-16',
                            align === 'split'
                                ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:items-end lg:gap-12'
                                : 'max-w-2xl',
                            align === 'center' && 'mx-auto items-center text-center',
                        )}
                    >
                        <div className="flex flex-col gap-4">
                            {kicker && (
                                <p
                                    className={cn(
                                        'font-mono text-kicker font-semibold uppercase',
                                        tone === 'navy' ? 'text-brand-bright' : 'text-brand-deep',
                                    )}
                                >
                                    {kicker}
                                </p>
                            )}
                            {title && (
                                <Title
                                    id={titleId}
                                    className={cn(
                                        'text-h2 font-semibold tracking-[-0.03em] text-balance',
                                        tone === 'navy' ? 'text-white' : 'text-ink',
                                    )}
                                >
                                    {title}
                                </Title>
                            )}
                        </div>
                        {lead && (
                            <p
                                className={cn(
                                    'text-lead text-pretty',
                                    align === 'split' && 'lg:pb-1.5',
                                    tone === 'navy' ? 'text-white/60' : 'text-ink-2',
                                )}
                            >
                                {lead}
                            </p>
                        )}
                    </div>
                )}
                {children}
            </div>
        </section>
    );
}

export { BlueprintGrid, MarketingSection };
export type { MarketingSectionProps };

export type BlueprintGridProps = React.ComponentProps<typeof BlueprintGrid>;
