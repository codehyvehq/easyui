'use client';

import { useCallback } from 'react';
import type { ComponentType } from 'react';
import { Link, router, usePage } from '@inertiajs/react';

import type { LinkComponentProps } from '../lib/link.js';
import { AdapterProvider, open } from './provider.js';
import type { EasyUIProviderProps, NavigateTo } from './provider.js';

/** It draws an `<a>`, though its own type says any element. */
const InertiaLink = Link as ComponentType<LinkComponentProps>;

/** Makes every link of the kit an Inertia visit. Wrap the app once, in `withApp` or `setup`. */
export function EasyUIProvider(props: EasyUIProviderProps) {
    return <AdapterProvider link={InertiaLink} {...props} />;
}

/** The path and query of the current page, for `NavRail` and the other menus. */
export function useCurrentPath(): string {
    return usePage().url;
}

/** Visits a page from code, such as from `onSelect` of `NavCommandPalette`. */
export function useNavigateTo(): NavigateTo {
    return useCallback((href) => open(href, (to) => router.visit(to)), []);
}

export type { EasyUIProviderProps, NavigateTo };
