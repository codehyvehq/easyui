'use client';

import * as React from 'react';

type UseInfiniteScrollOptions = {
    /** More rows exist. Off once everything is loaded. */
    hasMore: boolean;
    /** A load is running. No new load starts until it ends. */
    loading?: boolean;
    /** Loads the next batch. Called when the sentinel comes within `rootMargin` of view. */
    onLoadMore: () => void;
    /** How far ahead of the edge to start loading. Defaults to 240px. */
    rootMargin?: string;
    /** Stop watching, e.g. while an error is shown. */
    disabled?: boolean;
};

/**
 * The nearest ancestor that scrolls vertically, or `null` for the viewport. A horizontal-only
 * scroller (a wide table's wrapper) also computes `overflow-y: auto`, so it only counts when its
 * height is capped or its content already overflows it.
 */
function scrollParent(node: HTMLElement): HTMLElement | null {
    let parent = node.parentElement;
    while (parent) {
        const { overflowY, maxHeight } = getComputedStyle(parent);
        const scrolls = overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay';
        const capped =
            maxHeight !== 'none' || parent.style.height !== '' || parent.scrollHeight > parent.clientHeight + 1;
        if (scrolls && capped) return parent;
        parent = parent.parentElement;
    }
    return null;
}

/**
 * Calls `onLoadMore` when a sentinel element nears the bottom of its scroll area: a scrolling
 * ancestor when there is one, else the viewport. Put the returned ref on an element after the
 * last row. It fires again after each load if the sentinel is still in range, so a short first
 * batch keeps filling the area. Pass `loading` for network loads so one runs at a time.
 *
 * @returns A ref callback for the sentinel.
 */
export function useInfiniteScroll({
    hasMore,
    loading = false,
    onLoadMore,
    rootMargin = '240px',
    disabled = false,
}: UseInfiniteScrollOptions) {
    const [node, setNode] = React.useState<HTMLElement | null>(null);
    const latest = React.useRef(onLoadMore);
    latest.current = onLoadMore;

    React.useEffect(() => {
        if (!node || !hasMore || loading || disabled) return;
        let frame = 0;
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries.some((entry) => entry.isIntersecting)) return;
                latest.current();
                // Re-check on the next frame: a synchronous load (rows already in memory) never toggles
                // `loading`, so a sentinel still in range would otherwise not fire again.
                frame = requestAnimationFrame(() => {
                    observer.unobserve(node);
                    observer.observe(node);
                });
            },
            { root: scrollParent(node), rootMargin: `0px 0px ${rootMargin} 0px` },
        );
        observer.observe(node);
        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
        };
    }, [node, hasMore, loading, disabled, rootMargin]);

    return setNode;
}

export type { UseInfiniteScrollOptions };
