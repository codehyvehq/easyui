'use client';

import * as React from 'react';

import { AppLink } from '../../lib/link.js';
import { cn } from '../../lib/utils.js';
import { Button } from '../ui/button.js';

type ConsentBannerProps = Omit<React.ComponentProps<'section'>, 'title'> & {
    /** Shows the banner. The app decides, from the visitor's stored choice. */
    open: boolean;
    /** The heading. Defaults to "Cookies". */
    title?: React.ReactNode;
    /** What is asked, in a sentence or two. */
    description?: React.ReactNode;
    /** A link to the privacy or cookie policy, after the description. */
    policyHref?: string;
    /** Defaults to "Privacy policy". */
    policyLabel?: string;
    /** Defaults to "Accept". */
    acceptLabel?: string;
    /** Defaults to "Decline". */
    declineLabel?: string;
    /** Called on Accept. Store the choice; the banner closes once `open` turns false. */
    onAccept: () => void;
    /** Called on Decline. Store the choice too: declining is remembered like accepting. */
    onDecline: () => void;
};

/**
 * The cookie consent prompt: a small card pinned to the bottom corner, above the page but never
 * covering it, with Accept and an equally weighted Decline. It is a region, not a modal, so the
 * page stays usable until the visitor chooses.
 */
function ConsentBanner({
    open,
    title = 'Cookies',
    description = 'We use cookies to understand how the site is used. Nothing is tracked unless you accept.',
    policyHref,
    policyLabel = 'Privacy policy',
    acceptLabel = 'Accept',
    declineLabel = 'Decline',
    onAccept,
    onDecline,
    className,
    ...props
}: ConsentBannerProps) {
    const titleId = React.useId();
    if (!open) return null;

    return (
        <section
            data-slot="consent-banner"
            aria-labelledby={titleId}
            className={cn(
                'fixed inset-x-4 bottom-4 z-50 flex flex-col gap-3 rounded-card border border-line bg-surface p-4 shadow-popover sm:right-auto sm:left-4 sm:max-w-sm',
                className,
            )}
            {...props}
        >
            <div className="flex flex-col gap-1">
                <h2 id={titleId} className="text-body font-medium text-ink">
                    {title}
                </h2>
                <p className="text-description text-ink-2">
                    {description}
                    {policyHref ? (
                        <>
                            {' '}
                            <AppLink
                                href={policyHref}
                                className="font-medium text-ink underline underline-offset-2 hover:no-underline"
                            >
                                {policyLabel}
                            </AppLink>
                        </>
                    ) : null}
                </p>
            </div>
            <div className="flex gap-2">
                <Button type="button" variant="outline" className="flex-1" onClick={onDecline}>
                    {declineLabel}
                </Button>
                <Button type="button" className="flex-1" onClick={onAccept}>
                    {acceptLabel}
                </Button>
            </div>
        </section>
    );
}

export { ConsentBanner };
export type { ConsentBannerProps };
