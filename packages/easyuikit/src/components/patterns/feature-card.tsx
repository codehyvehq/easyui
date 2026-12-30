import * as React from 'react';
import { ArrowRightIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { AppLink } from '../../lib/link.js';
import type { NavIcon } from '../../lib/navigation.js';

type FeatureCardProps = {
    icon?: NavIcon;
    title: React.ReactNode;
    children?: React.ReactNode;
    /** A badge in the top corner, e.g. "Available" or "Coming soon". */
    badge?: React.ReactNode;
    /** Makes the whole card one link; the title is its name. */
    href?: string;
    /** The heading level of the title. Defaults to `h3`. */
    titleAs?: 'h2' | 'h3' | 'h4';
    className?: string;
};

/**
 * A card naming one feature, audience or idea: an icon, a title, a short body and an optional
 * badge. With `href` the whole card is a link.
 */
function FeatureCard({ icon: Icon, title, children, badge, href, titleAs: Title = 'h3', className }: FeatureCardProps) {
    return (
        <div
            data-slot="feature-card"
            className={cn(
                'group relative flex h-full flex-col gap-3 rounded-card border border-line bg-surface p-6 shadow-2xs',
                href &&
                    'transition-[box-shadow,border-color] duration-base ease-standard focus-within:shadow-focus hover:border-line-strong hover:shadow-md',
                className,
            )}
        >
            {(Icon || badge) && (
                <div className="flex items-start justify-between gap-3">
                    {Icon && (
                        <span className="grid size-icon-tile-lg flex-none place-items-center rounded-lg border border-brand-line bg-brand-bg text-brand-deep">
                            <Icon className="size-icon-lg" strokeWidth={1.75} aria-hidden />
                        </span>
                    )}
                    {badge && <div className="ml-auto">{badge}</div>}
                </div>
            )}

            <Title className="text-h4 font-semibold text-ink">
                {href ? (
                    <AppLink href={href} className="outline-none after:absolute after:inset-0 after:rounded-card">
                        {title}
                    </AppLink>
                ) : (
                    title
                )}
            </Title>

            {children && <div className="text-body-lg text-pretty text-ink-2">{children}</div>}

            {href && (
                <ArrowRightIcon
                    aria-hidden
                    className="mt-auto size-icon-md text-ink-4 transition-[transform,color] duration-base ease-standard group-hover:translate-x-0.5 group-hover:text-brand-deep"
                    strokeWidth={1.75}
                />
            )}
        </div>
    );
}

export { FeatureCard };
export type { FeatureCardProps };
