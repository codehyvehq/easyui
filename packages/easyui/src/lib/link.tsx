'use client';

import * as React from 'react';

import { useHydrated } from '../hooks/use-hydrated.js';

/** What the link of a router is given: an `<a>`'s props, always with `href`. */
type LinkComponentProps = React.ComponentProps<'a'> & { href: string };

/** The link of an app's router, taking an `<a>`'s props. */
type LinkComponent = React.ComponentType<LinkComponentProps>;

const LinkContext = React.createContext<LinkComponent | 'a'>('a');

type LinkProviderProps = {
    /** The link of the router. Adapt it when it does not take `href`. */
    component: LinkComponent;
    children: React.ReactNode;
};

/**
 * Sets the link that every component renders. Wrap the app once. For Inertia, Next.js, React
 * Router and TanStack Router, `EasyUIProvider` from `@codehyve/easyui/<name>` does this.
 *
 * `<LinkProvider component={RouterLink}>…</LinkProvider>`
 *
 * Without a provider, links are a plain `<a>`, which loads the whole page.
 */
function LinkProvider({ component, children }: LinkProviderProps) {
    return <LinkContext.Provider value={component}>{children}</LinkContext.Provider>;
}

/** The link component set by the nearest {@link LinkProvider}, or `"a"`. */
function useLinkComponent(): LinkComponent | 'a' {
    return React.useContext(LinkContext);
}

/** Starts with a scheme or with `//`. */
const FULL_URL = /^([a-z][a-z\d+.-]*:|[\\/]{2})/i;

/** Whether `href` is a page of this app: a path, or a full URL on the site that is open. */
function isAppHref(href: string): boolean {
    if (href.startsWith('#')) return false;
    if (!FULL_URL.test(href)) return true;
    if (typeof window === 'undefined' || !URL.canParse(href, window.location.href)) return false;
    return new URL(href, window.location.href).origin === window.location.origin;
}

/**
 * A link through the router of the app (see {@link LinkProvider}). Takes an `<a>`'s props. Other
 * sites, `mailto:`, `#hash`, downloads and new tabs are left to the browser.
 */
function AppLink({ href, ...props }: React.ComponentProps<'a'>) {
    const Link = useLinkComponent();
    const hydrated = useHydrated();
    const { target, download } = props;

    const isForRouter =
        href !== undefined &&
        // Which site is open is known only in the browser.
        (hydrated || !FULL_URL.test(href)) &&
        isAppHref(href) &&
        (download === undefined || download === false) &&
        (!target || target === '_self');

    return isForRouter ? <Link href={href} {...props} /> : <a href={href} {...props} />;
}

export { AppLink, isAppHref, LinkProvider, useLinkComponent };
export type { LinkComponent, LinkComponentProps, LinkProviderProps };

export type AppLinkProps = React.ComponentProps<typeof AppLink>;
