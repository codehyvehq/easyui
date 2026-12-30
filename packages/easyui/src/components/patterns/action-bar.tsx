'use client';

import * as React from 'react';

import { useIsMobile } from '../../hooks/use-mobile.js';
import { cn } from '../../lib/utils.js';

type ActionBarProps = Omit<React.ComponentProps<'section'>, 'children'> & {
    /** Names the bar for screen readers, e.g. "Save and publish". */
    label: string;
    /** What state the work is in, in words. Changes are announced. */
    status: React.ReactNode;
    /** Only read the status out, when it is nothing new to who sees the page. */
    quiet?: boolean;
    /** The buttons, the main one last. */
    children: React.ReactNode;
};

/** Space between the bar and a field that is scrolled into view, in px. */
const GAP = 12;

/** The element that scrolls the bar's page. */
function scrollerOf(element: HTMLElement): HTMLElement {
    for (let parent = element.parentElement; parent; parent = parent.parentElement) {
        if (/auto|scroll/.test(getComputedStyle(parent).overflowY)) return parent;
    }
    return document.documentElement;
}

/**
 * The state and the actions of a long form. Put it in the `actions` of the {@link PageHeader}: it
 * stands in the row of the title, and at the bottom of the screen on phones, where a field that
 * takes focus never hides behind it, the page can be scrolled clear of it, and toasts sit above it.
 */
function ActionBar({ label, status, quiet = false, className, children, ...props }: ActionBarProps) {
    const ref = React.useRef<HTMLElement>(null);
    const isAtBottom = useIsMobile();

    React.useEffect(() => {
        const bar = ref.current;
        if (!bar || !isAtBottom) return;
        const root = document.documentElement;
        const scroller = scrollerOf(bar);

        const makeRoom = () => {
            const height = bar.offsetHeight;
            root.style.setProperty('--toast-inset-bottom', `${height}px`);
            scroller.style.scrollPaddingBottom = `${height + GAP}px`;
            scroller.style.paddingBottom = `${height + 2 * GAP}px`;
        };
        makeRoom();
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(makeRoom);
        observer?.observe(bar);

        return () => {
            observer?.disconnect();
            root.style.removeProperty('--toast-inset-bottom');
            scroller.style.scrollPaddingBottom = '';
            scroller.style.paddingBottom = '';
        };
    }, [isAtBottom]);

    return (
        <section
            ref={ref}
            data-slot="action-bar"
            aria-label={label}
            className={cn(
                'flex min-w-0 items-center justify-end gap-3',
                'max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-(--z-sticky) max-md:flex-col max-md:items-stretch max-md:gap-2 max-md:border-t max-md:border-line max-md:bg-canvas max-md:px-4 max-md:pt-3 max-md:pb-[max(0.75rem,env(safe-area-inset-bottom))] max-md:shadow-popover',
                className,
            )}
            {...props}
        >
            <p
                role="status"
                className={cn(
                    'min-w-0 text-description text-ink-3 md:max-w-80 md:truncate',
                    // The title needs the room.
                    quiet ? 'sr-only' : 'md:max-xl:sr-only',
                )}
            >
                {status}
            </p>
            <div className="flex shrink-0 items-center gap-2 max-md:justify-end">{children}</div>
        </section>
    );
}

export { ActionBar };
export type { ActionBarProps };
