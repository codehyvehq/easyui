import { useCallback, useEffect, useRef, useState, type RefObject } from 'react';

/** Each example loads a page of its own, so only a few load at the same time. */
const places = 2;
const waiting = new Set<() => void>();
let loading = 0;

function next() {
    for (const start of waiting) {
        if (loading >= places) return;
        waiting.delete(start);
        loading += 1;
        start();
    }
}

/**
 * Whether what is in `box` may load: once it is near the view, and it is its turn. Call `done` when it
 * has loaded, to let the next one start.
 */
export function useTurn(box: RefObject<HTMLElement | null>) {
    const [isReady, setIsReady] = useState(false);
    const hasPlace = useRef(false);

    const done = useCallback(() => {
        if (!hasPlace.current) return;
        hasPlace.current = false;
        loading -= 1;
        next();
    }, []);

    useEffect(() => {
        if (!box.current) return;
        const start = () => {
            hasPlace.current = true;
            setIsReady(true);
        };
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                observer.disconnect();
                waiting.add(start);
                next();
            },
            { rootMargin: '200px' },
        );
        observer.observe(box.current);
        return () => {
            observer.disconnect();
            waiting.delete(start);
            done();
        };
    }, [box, done]);

    return { isReady, done };
}
