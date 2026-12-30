import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { useReveal } from '../../hooks/use-reveal.js';
import { BlueprintGrid } from './marketing-section.js';

type CtaBandProps = {
    title: React.ReactNode;
    children?: React.ReactNode;
    /** The buttons, e.g. "Get started free" and "Talk to us". */
    actions: React.ReactNode;
    /** The title's level. Defaults to `h2`. */
    titleAs?: 'h2' | 'h3';
    className?: string;
};

/** A closing call to action: a centred title, a line and the buttons, on the blueprint grid. */
function CtaBand({ title, children, actions, titleAs: Title = 'h2', className }: CtaBandProps) {
    const reveal = useReveal<HTMLDivElement>();

    return (
        <section data-slot="cta-band" className={cn('px-4 py-16 md:px-6 md:py-24', className)}>
            <div
                ref={reveal.ref}
                data-reveal={reveal['data-reveal']}
                className={cn(
                    'relative isolate mx-auto flex max-w-landing flex-col items-center gap-5 overflow-hidden rounded-panel border border-line bg-surface px-6 py-14 text-center shadow-2xs md:py-20',
                    reveal.className,
                )}
            >
                <BlueprintGrid />
                <Title className="max-w-2xl text-h2 font-semibold text-balance text-ink">{title}</Title>
                {children && <p className="max-w-xl text-lead text-pretty text-ink-2">{children}</p>}
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3">{actions}</div>
            </div>
        </section>
    );
}

export { CtaBand };
export type { CtaBandProps };
