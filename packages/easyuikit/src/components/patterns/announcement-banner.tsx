'use client';

import * as React from 'react';

import { useHydrated } from '../../hooks/use-hydrated.js';
import { Banner, BannerAction } from '../ui/banner.js';
import type { BannerProps } from '../ui/banner.js';

/** Reads a dismissal flag. Storage can be blocked (private mode), so failures read as "not dismissed". */
function readDismissed(key: string) {
    try {
        return window.localStorage.getItem(key) === '1';
    } catch {
        return false;
    }
}

/** Stores a dismissal flag; failures are ignored and the banner just hides for this visit. */
function writeDismissed(key: string) {
    try {
        window.localStorage.setItem(key, '1');
    } catch {
        // Storage unavailable: the banner stays hidden until the page reloads.
    }
}

type AnnouncementBannerProps = Omit<BannerProps, 'dismissible' | 'onDismiss'> & {
    /**
     * Remembers the dismissal in `localStorage` under this key. Change the key for a new
     * announcement. Without it the banner cannot be dismissed.
     */
    storageKey?: string;
    /** The one action after the copy, e.g. a "Read more" link. Use `asChild` for a link. */
    action?: React.ReactNode;
};

/**
 * Page-wide news above the app shell: a release, planned maintenance, a trial ending. One line,
 * one action, dismissible for good when given a `storageKey`.
 */
function AnnouncementBanner({ storageKey, action, tone = 'brand', children, ...props }: AnnouncementBannerProps) {
    const [dismissedKey, setDismissedKey] = React.useState<string>();
    const hydrated = useHydrated();
    const wasDismissed = React.useMemo(
        () => Boolean(hydrated && storageKey && readDismissed(storageKey)),
        [hydrated, storageKey],
    );
    if (storageKey && (wasDismissed || dismissedKey === storageKey)) return null;

    return (
        <Banner
            data-slot="announcement-banner"
            tone={tone}
            dismissible={Boolean(storageKey)}
            onDismiss={() => {
                if (storageKey) writeDismissed(storageKey);
                setDismissedKey(storageKey);
            }}
            {...props}
        >
            <span className="truncate">{children}</span>
            {action}
        </Banner>
    );
}

type ImpersonationBannerProps = Omit<BannerProps, 'tone' | 'dismissible' | 'children'> & {
    /** Whose account this is. */
    name: React.ReactNode;
    /** Ends the session and returns to the admin account. */
    onReturn: () => void;
    /** The return request is running. */
    returning?: boolean;
    /** Defaults to "Return to admin". */
    returnLabel?: string;
};

/**
 * The slim navy bar an operator sees while signed in as someone else: whose account it is and
 * the way back. It cannot be dismissed.
 */
function ImpersonationBanner({
    name,
    onReturn,
    returning = false,
    returnLabel = 'Return to admin',
    ...props
}: ImpersonationBannerProps) {
    return (
        <Banner data-slot="impersonation-banner" tone="inverse" {...props}>
            <span className="truncate">
                Signed in as <span className="font-medium">{name}</span>
            </span>
            <span aria-hidden="true" className="opacity-50">
                ·
            </span>
            <BannerAction onClick={onReturn} disabled={returning}>
                {returning ? 'Returning…' : returnLabel}
            </BannerAction>
        </Banner>
    );
}

export { AnnouncementBanner, ImpersonationBanner };
export type { AnnouncementBannerProps, ImpersonationBannerProps };
