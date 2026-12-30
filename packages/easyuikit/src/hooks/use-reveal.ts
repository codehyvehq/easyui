'use client';

import * as React from 'react';

/**
 * Fades an element up once, the first time it enters the viewport. Spread the result on the
 * element: `<section {...useReveal()}>`. Under reduced motion the `animate-rise` utility runs as a
 * plain fade (motion.css). Without IntersectionObserver the element shows at once.
 */
function useReveal<T extends HTMLElement = HTMLElement>({ rootMargin = '0px 0px -10% 0px' } = {}) {
    const ref = React.useRef<T>(null);
    const [state, setState] = React.useState<'waiting' | 'shown' | 'static'>('waiting');

    React.useEffect(() => {
        const element = ref.current;
        if (!element || typeof IntersectionObserver === 'undefined') {
            setState('static');
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setState('shown');
                    observer.disconnect();
                }
            },
            { rootMargin },
        );
        observer.observe(element);
        return () => observer.disconnect();
    }, [rootMargin]);

    return {
        ref,
        'data-reveal': state,
        className: state === 'waiting' ? 'opacity-0' : state === 'shown' ? 'animate-rise' : undefined,
    };
}

export { useReveal };
