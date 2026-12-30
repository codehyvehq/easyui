'use client';

import { useCallback } from 'react';
// With `.js`, because Next.js has no `exports` and Node loads a file only by its full name.
import Link from 'next/link.js';
import { usePathname, useRouter } from 'next/navigation.js';

import type { LinkComponentProps } from '../lib/link.js';
import { AdapterProvider, open } from './provider.js';
import type { EasyUIProviderProps, NavigateTo } from './provider.js';

function NextLink({ href, ...props }: LinkComponentProps) {
    return <Link href={href} {...props} />;
}

/** Makes every link of the kit a `next/link`. Wrap `children` in the root layout of the App Router. */
export function EasyUIProvider(props: EasyUIProviderProps) {
    return <AdapterProvider link={NextLink} {...props} />;
}

/**
 * The path of the current page, for `NavRail` and the other menus. Without the query, because
 * reading it would take the whole page out of static rendering. Add `useSearchParams()` inside a
 * `Suspense` where a menu needs it.
 */
export function useCurrentPath(): string {
    return usePathname();
}

/** Opens a page from code, such as from `onSelect` of `NavCommandPalette`. */
export function useNavigateTo(): NavigateTo {
    const router = useRouter();
    return useCallback((href) => open(href, (to) => router.push(to)), [router]);
}

export type { EasyUIProviderProps, NavigateTo };
