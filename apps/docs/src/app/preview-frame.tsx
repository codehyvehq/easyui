import { useEffect, useRef, useState } from 'react';

import type { CatalogEntry } from '../catalog.ts';
import { useTheme } from './theme.ts';
import { useTurn } from './use-turn.ts';

export type Device = 'desktop' | 'tablet' | 'phone';

const deviceWidths = { tablet: 768, phone: 390 };

/** The sizes of an example in the `room` there is. */
function sizeOf(entry: CatalogEntry, room: number, device?: Device) {
    // A page shows itself as on the device: one that is wider than the room is made smaller to fit.
    const isWide = entry.width > 760 && !(device && room < 640);
    const natural = device === 'tablet' || device === 'phone' ? deviceWidths[device] : isWide ? entry.width : 0;
    const width = device === 'tablet' || device === 'phone' ? Math.min(natural, room) : Math.max(room, natural);
    const height = device ? Math.min(entry.height, 900) : entry.height;
    return { width, height, scale: Math.min(1, room / width) };
}

/**
 * An example in a frame of its own, so that it answers to its own width. A small one takes the width
 * there is, and grows when it wraps; one of a whole page is drawn at its own width and made smaller to fit. With `device` it
 * has the width of that device, and a long page scrolls inside it.
 */
export function PreviewFrame({ entry, device }: { entry: CatalogEntry; device?: Device }) {
    const { dark } = useTheme();
    const box = useRef<HTMLDivElement>(null);
    const frame = useRef<HTMLIFrameElement>(null);
    const [room, setRoom] = useState(0);
    const [content, setContent] = useState(0);
    const contentObserver = useRef<ResizeObserver>(null);
    const turn = useTurn(box);
    // The example starts in the theme of now and is told of a change, so it need not load again.
    const [src] = useState(`/preview.html?example=${entry.slug}&theme=${dark ? 'dark' : 'light'}`);

    useEffect(() => {
        const observer = new ResizeObserver(([size]) => size && setRoom(size.contentRect.width));
        if (box.current) observer.observe(box.current);
        return () => {
            observer.disconnect();
            contentObserver.current?.disconnect();
        };
    }, []);

    /** Follows the height of what is in the frame, which grows when it wraps on a narrow screen. */
    const followContent = () => {
        const root = frame.current?.contentDocument?.getElementById('root');
        contentObserver.current?.disconnect();
        if (!root) return;
        contentObserver.current = new ResizeObserver(() => setContent(Math.ceil(root.getBoundingClientRect().height)));
        contentObserver.current.observe(root);
    };

    const showTheme = () => {
        const root = frame.current?.contentDocument?.documentElement;
        if (root) root.dataset.theme = dark ? 'dark' : 'light';
    };
    useEffect(showTheme, [dark]);

    const size = sizeOf(entry, room || entry.width, device);
    const { width, scale } = size;
    const height = device || scale < 1 ? size.height : Math.max(size.height, content);
    return (
        <div ref={box} className="overflow-hidden" style={{ height: height * scale }}>
            {turn.isReady && room > 0 && (
                <iframe
                    ref={frame}
                    title={`${entry.name} example`}
                    src={src}
                    onLoad={() => {
                        showTheme();
                        followContent();
                        turn.done();
                    }}
                    className="mx-auto block origin-top-left"
                    style={{ width, height, transform: scale < 1 ? `scale(${scale})` : undefined }}
                />
            )}
        </div>
    );
}
