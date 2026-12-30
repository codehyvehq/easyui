import * as React from 'react';

import { AppLink } from '../../lib/link.js';
import type { SiteLink } from './site-header.js';

/** A titled group of footer links, e.g. "Product". */
type SiteLinkGroup = {
    title: string;
    links: ReadonlyArray<SiteLink>;
};

type SiteFooterProps = {
    /** The brand, e.g. a {@link BrandLogo}. */
    brand: React.ReactNode;
    /** One line under the brand saying what the product is. */
    description?: React.ReactNode;
    groups: ReadonlyArray<SiteLinkGroup>;
    /** The bottom line, e.g. "© 2026 Acme." */
    legal: React.ReactNode;
    /** Content above the links, full width, e.g. a closing call to action. */
    children?: React.ReactNode;
};

/**
 * The footer of a public site, on the page's own surface: optional content above (e.g. a closing
 * call to action), then the brand and a line about it, link groups and the legal line.
 */
function SiteFooter({ brand, description, groups, legal, children }: SiteFooterProps) {
    return (
        <footer data-slot="site-footer" className="border-t border-line bg-surface text-ink">
            {children}

            <div className="mx-auto grid max-w-landing gap-10 px-4 pt-16 pb-12 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] md:px-6 md:pt-20">
                <div className="flex max-w-xs flex-col gap-4">
                    {brand}
                    {description && <p className="text-description text-ink-3">{description}</p>}
                </div>
                {groups.map((group) => (
                    <nav key={group.title} aria-label={group.title} className="flex flex-col gap-4">
                        <h2 className="text-meta font-medium text-ink">{group.title}</h2>
                        <ul className="flex flex-col gap-2.5 pointer-coarse:gap-6">
                            {group.links.map((link) => (
                                <li key={link.href}>
                                    <AppLink
                                        href={link.href}
                                        aria-current={link.active ? 'page' : undefined}
                                        className="relative touch-target rounded-xs text-description text-ink-2 pointer-coarse:before:-inset-x-2.5 transition-colors duration-fast ease-standard hover:text-ink aria-[current=page]:text-ink"
                                    >
                                        {link.label}
                                    </AppLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>

            <div className="mx-auto max-w-landing px-4 md:px-6">
                <div className="border-t border-line py-6 text-meta text-ink-3">{legal}</div>
            </div>
        </footer>
    );
}

export { SiteFooter };
export type { SiteFooterProps, SiteLinkGroup };
