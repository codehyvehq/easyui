import { useEffect, useState } from 'react';

/** What `load` gives for `key`, or null until it is there. `load` must not change between renders. */
export function useLoaded<T>(key: string, load: (key: string) => Promise<T>) {
    const [loaded, setLoaded] = useState<{ key: string; value: T } | null>(null);

    useEffect(() => {
        let isCurrent = true;
        void load(key).then((value) => {
            if (isCurrent) setLoaded({ key, value });
        });
        return () => {
            isCurrent = false;
        };
    }, [key, load]);

    return loaded?.key === key ? loaded.value : null;
}
