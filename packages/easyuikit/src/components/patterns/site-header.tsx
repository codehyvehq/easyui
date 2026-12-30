'use client';

import * as React from 'react';
import { MenuIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { AppLink } from '../../lib/link.js';
import { Button } from '../ui/button.js';
import { Sheet, SheetBody, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet.js';

/** One link in a public site's header or footer. */
type SiteLink = {
    label: string;
    href: string;
    /** The current page; marked with `aria-current`. */
    active?: boolean;
};

type SiteHeaderProps = {
    /** Where the brand links to, usually the home page. */
    homeHref: string;
    /** The brand, e.g. a {@link BrandLogo}. It is wrapped in the home link. */
    brand: React.ReactNode;
    /** The accessible name of the home link, e.g. "Acme home". */
    homeLabel: string;
    /** The site's main links, shown in the centre from `md` and in the menu sheet below it. */
    links: ReadonlyArray<SiteLink>;
    /** The one action that stays in the bar at every width, e.g. "Get started free". */
    primaryAction?: React.ReactNode;
    /** Actions beside it from `md`, moved into the menu sheet below it, e.g. "Sign in". */
    secondaryActions?: React.ReactNode;
    /** The id of the page's main content, the skip link's target. Defaults to `content`. */
    contentId?: string;
};

/**
 * The header of a public site: a skip link, then a full-width bar with the brand, the main links
 * and the account actions, its content in the landing width. It stays at the top: transparent over
 * the page's first section, then a translucent surface with a blur and a bottom border once the page
 * scrolls. Below `md` the links and secondary actions move into a menu sheet. Pages can pull their
 * first section up under it by its height, 64px.
 */
function SiteHeader({
    homeHref,
    brand,
    homeLabel,
    links,
    primaryAction,
    secondaryActions,
    contentId = 'content',
}: SiteHeaderProps) {
    const scrolled = useScrolledPast(8);
    const [open, setOpen] = React.useState(false);

    return (
        <header
            data-slot="site-header"
            data-scrolled={scrolled || undefined}
            className="sticky top-0 z-(--z-header) w-full border-b border-transparent backdrop-saturate-150 transition-[background-color,border-color,backdrop-filter] duration-slow ease-standard data-scrolled:border-line data-scrolled:bg-surface/85 data-scrolled:backdrop-blur-[18px]"
        >
            <a
                href={`#${contentId}`}
                className="sr-only rounded-control bg-surface px-3 py-2 text-body font-medium text-ink shadow-md focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-(--z-popover)"
            >
                Skip to content
            </a>

            <div className="mx-auto flex h-16 max-w-landing items-center gap-2 px-4 md:px-6 lg:gap-4">
                <AppLink
                    href={homeHref}
                    aria-label={homeLabel}
                    className="relative touch-target flex-none rounded-control"
                >
                    {brand}
                </AppLink>

                <nav aria-label="Main" className="hidden flex-1 justify-center md:flex">
                    <ul className="flex items-center gap-1">
                        {links.map((link) => (
                            <li key={link.href}>
                                <AppLink
                                    href={link.href}
                                    aria-current={link.active ? 'page' : undefined}
                                    className="rounded-lg px-3 py-2 text-body font-medium whitespace-nowrap text-ink-2 transition-colors duration-fast ease-standard hover:bg-canvas-sunken hover:text-ink aria-[current=page]:bg-canvas-sunken aria-[current=page]:text-ink"
                                >
                                    {link.label}
                                </AppLink>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="ml-auto flex items-center gap-2 md:ml-0">
                    {secondaryActions && <div className="hidden items-center gap-2 md:flex">{secondaryActions}</div>}
                    {primaryAction}

                    <Sheet open={open} onOpenChange={setOpen}>
                        <SheetTrigger asChild>
                            <Button
                                variant="outline"
                                size="icon"
                                className="size-11 rounded-xl md:hidden"
                                aria-label="Open menu"
                            >
                                <MenuIcon strokeWidth={1.75} />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="md:hidden">
                            <SheetHeader>
                                <SheetTitle>Menu</SheetTitle>
                            </SheetHeader>
                            <SheetBody>
                                <nav aria-label="Main">
                                    <ul className="flex flex-col gap-1">
                                        {links.map((link) => (
                                            <li key={link.href}>
                                                <AppLink
                                                    href={link.href}
                                                    aria-current={link.active ? 'page' : undefined}
                                                    onClick={() => setOpen(false)}
                                                    className="block rounded-control px-3 py-2.5 text-body-lg font-medium text-ink-2 hover:bg-muted hover:text-ink aria-[current=page]:text-ink"
                                                >
                                                    {link.label}
                                                </AppLink>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                            </SheetBody>
                            {secondaryActions && (
                                <SheetFooter
                                    className={cn('flex-col items-stretch [&>*]:w-full')}
                                    onClick={() => setOpen(false)}
                                >
                                    {secondaryActions}
                                </SheetFooter>
                            )}
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}

/** Whether the window has scrolled more than `offset` pixels. */
function useScrolledPast(offset: number) {
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const update = () => setScrolled(window.scrollY > offset);
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, [offset]);

    return scrolled;
}

export { SiteHeader };
export type { SiteHeaderProps, SiteLink };
