'use client';

import * as React from 'react';

/** The language when an app sets none. Fixed, so a server and a browser write the same text. */
const DEFAULT_LOCALE = 'en-US';

const LocaleContext = React.createContext(DEFAULT_LOCALE);

type LocaleProviderProps = {
    /** A BCP 47 language tag, such as `de-DE`. */
    locale: string;
    children: React.ReactNode;
};

/** Sets how the components inside write numbers and dates. Without it they use `en-US`. */
function LocaleProvider({ locale, children }: LocaleProviderProps) {
    return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** The language to write in: `own` if given, else the one of the nearest {@link LocaleProvider}. */
function useLocale(own?: string): string {
    const locale = React.useContext(LocaleContext);
    return own ?? locale;
}

export { LocaleProvider, useLocale };
export type { LocaleProviderProps };
