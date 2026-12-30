import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { AppLink } from '../../lib/link.js';

type PostCardProps = {
    title: React.ReactNode;
    href: string;
    /** The line under the title. */
    children?: React.ReactNode;
    /** The date and reading time. */
    meta?: React.ReactNode;
    /** The cover's address; decorative, the title names the post. */
    cover?: string | null;
    /** A wide card with the cover beside the text, for the newest post. */
    featured?: boolean;
    /** The heading level of the title. Defaults to `h3`. */
    titleAs?: 'h2' | 'h3';
    className?: string;
};

/** One article in a list: cover, date line, title and summary; the whole card is its link. */
function PostCard({
    title,
    href,
    children,
    meta,
    cover,
    featured = false,
    titleAs: Title = 'h3',
    className,
}: PostCardProps) {
    return (
        <article
            data-slot="post-card"
            className={cn(
                'relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-surface shadow-2xs transition-[box-shadow,border-color] duration-base ease-standard focus-within:shadow-focus hover:border-line-strong hover:shadow-md',
                featured && cover && 'md:grid md:grid-cols-2',
                className,
            )}
        >
            {cover && <img src={cover} alt="" loading="lazy" className="aspect-video size-full object-cover" />}
            <div className={cn('flex flex-col gap-3 p-6', featured && 'md:p-10')}>
                {meta && <div className="text-description text-ink-3">{meta}</div>}
                <Title className={cn('font-semibold text-balance text-ink', featured ? 'text-h2' : 'text-h4')}>
                    <AppLink href={href} className="outline-none after:absolute after:inset-0 after:rounded-card">
                        {title}
                    </AppLink>
                </Title>
                {children && <div className="text-body-lg text-pretty text-ink-2">{children}</div>}
            </div>
        </article>
    );
}

export { PostCard };
export type { PostCardProps };
