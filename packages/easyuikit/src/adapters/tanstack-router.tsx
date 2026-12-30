'use client';

import { useCallback } from 'react';
import type { ComponentProps } from 'react';
import { createLink, useLocation, useRouter } from '@tanstack/react-router';

import type { LinkComponentProps } from '../lib/link.js';
import { AdapterProvider, open } from './provider.js';
import type { EasyUIProviderProps, NavigateTo } from './provider.js';

type AnchorProps = ComponentProps<'a'> & { current?: ComponentProps<'a'>['aria-current'] };

/**
 * The router marks a link as current when the page is below it. The kit decides that itself, or
 * every parent in a breadcrumb would be the current page.
 */
function Anchor({ current, ...props }: AnchorProps) {
    return <a {...props} aria-current={current} data-status={undefined} />;
}

const CurrentLink = createLink(Anchor);

function TanStackLink({ href, 'aria-current': current, ...props }: LinkComponentProps) {
    const { options } = useRouter();
    const { path, search, hash } = partsOf(href);
    return (
        <CurrentLink
            to={path}
            search={options.parseSearch?.(search) as never}
            hash={hash}
            activeProps={{}}
            current={current}
            {...props}
        />
    );
}

/** Makes every link of the kit a TanStack Router link. Wrap the outlet of the root route. */
export function EasyUIProvider(props: EasyUIProviderProps) {
    return <AdapterProvider link={TanStackLink} {...props} />;
}

/** The path and query of the current page, for `NavRail` and the other menus. */
export function useCurrentPath(): string {
    return useLocation({ select: ({ pathname, searchStr }) => pathname + searchStr });
}

/** Opens a page from code, such as from `onSelect` of `NavCommandPalette`. */
export function useNavigateTo(): NavigateTo {
    const router = useRouter();
    return useCallback(
        (href) =>
            open(href, (to) => {
                const { path, search, hash } = partsOf(to);
                void router.navigate({ to: path, search: router.options.parseSearch?.(search) as never, hash });
            }),
        [router],
    );
}

/** The router takes a path, a search and a hash apart, and no origin. */
function partsOf(href: string) {
    const own = URL.canParse(href) ? href.slice(new URL(href).origin.length) || '/' : href;
    const [rest = '', hash] = own.split('#');
    const at = rest.indexOf('?');
    return at < 0 ? { path: rest, search: '', hash } : { path: rest.slice(0, at), search: rest.slice(at), hash };
}

export type { EasyUIProviderProps, NavigateTo };
