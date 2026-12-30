import { useEffect, useRef, useState } from 'react';

import type { CatalogEntry } from '../catalog.ts';
import { useTheme } from './theme.ts';

/**
 * An example in a frame of its own. A small one takes the width there is, as it would in an app; one
 * of a whole page or a wide block is drawn at its own width and made smaller to fit. With `height` it
 * is a picture of the top of the example, to look at only.
 */
export function PreviewFrame({ entry, height }: { entry: CatalogEntry; height?: number }) {
    const { dark } = useTheme();
    const box = useRef<HTMLDivElement>(null);
    const [room, setRoom] = useState(entry.width);

    useEffect(() => {
        const observer = new ResizeObserver(([size]) => size && setRoom(size.contentRect.width));
        if (box.current) observer.observe(box.current);
        return () => observer.disconnect();
    }, []);

    const isPicture = height !== undefined;
    const width = isPicture || entry.width > 760 ? Math.max(room, entry.width) : room;
    const scale = room / width;
    return (
        <div ref={box} className="overflow-hidden" style={{ height: height ?? entry.height * scale }}>
            <iframe
                key={entry.slug}
                title={`${entry.name} example`}
                src={`/preview.html?example=${entry.slug}&theme=${dark ? 'dark' : 'light'}`}
                loading={isPicture ? 'lazy' : undefined}
                inert={isPicture}
                className="origin-top-left"
                style={{ width, height: entry.height, transform: `scale(${scale})` }}
            />
        </div>
    );
}
