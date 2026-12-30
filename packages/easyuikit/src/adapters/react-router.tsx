'use client';

import { useCallback } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';

import type { LinkComponentProps } from '../lib/link.js';
import { AdapterProvider, open } from './provider.js';
import type { EasyUIProviderProps, NavigateTo } from './provider.js';

function RouterLink({ href, ...props }: LinkComponentProps) {
    return <Link to={href} {...props} />;
}

/** Makes every link of the kit a React Router link. Wrap the app once, inside the router. */
export function EasyUIProvider(props: EasyUIProviderProps) {
    return <AdapterProvider link={RouterLink} {...props} />;
}

/** The path and query of the current page, for `NavRail` and the other menus. */
export function useCurrentPath(): string {
    const { pathname, search } = useLocation();
    return pathname + search;
}

/** Opens a page from code, such as from `onSelect` of `NavCommandPalette`. */
export function useNavigateTo(): NavigateTo {
    const navigate = useNavigate();
    return useCallback((href) => open(href, (to) => void navigate(pathOf(to))), [navigate]);
}

/** `navigate` takes a path, so a full URL of this site loses its origin. */
function pathOf(href: string) {
    return URL.canParse(href) ? href.slice(new URL(href).origin.length) || '/' : href;
}

export type { EasyUIProviderProps, NavigateTo };
