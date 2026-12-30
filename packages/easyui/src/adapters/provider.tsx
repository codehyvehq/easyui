'use client';

import type * as React from 'react';

import { isAppHref, LinkProvider } from '../lib/link.js';
import type { LinkComponent } from '../lib/link.js';
import { LocaleProvider, useLocale } from '../lib/locale.js';

/** What `EasyUIProvider` takes, whichever the router. */
export type EasyUIProviderProps = {
    children: React.ReactNode;
    /** The language for numbers and dates, such as `de-DE`. `en-US` by default. */
    locale?: string;
};

/** Opens a page of the app through its router, or another site the usual way. */
export type NavigateTo = (href: string) => void;

export function AdapterProvider({ link, locale, children }: EasyUIProviderProps & { link: LinkComponent }) {
    return (
        <LinkProvider component={link}>
            <LocaleProvider locale={useLocale(locale)}>{children}</LocaleProvider>
        </LinkProvider>
    );
}

/** Gives `href` to the router when it is a page of the app, and to the browser when it is not. */
export function open(href: string, visit: NavigateTo) {
    if (isAppHref(href)) visit(href);
    else window.location.assign(href);
}
