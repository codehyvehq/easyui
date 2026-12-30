import { useEffect, useState } from 'react';

export interface Heading {
    id: string;
    text: string;
    /** Under the heading before it. */
    isPart?: boolean;
}

export const idOf = (text: string) =>
    text
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');

/** The headings of a guide, without what looks like one in its code. */
export const headingsOf = (markdown: string): Array<Heading> =>
    [...markdown.replace(/^```[\s\S]*?^```/gm, '').matchAll(/^(##|###) (.+)$/gm)].map(([, marks, text = '']) => ({
        id: idOf(text),
        text: text.replaceAll('`', ''),
        isPart: marks === '###',
    }));

/** The heading someone is reading under: the last one that passed the top of the window. */
export function useCurrentHeading(headings: ReadonlyArray<Heading>) {
    const [current, setCurrent] = useState<string>();

    useEffect(() => {
        const update = () => {
            const isAtEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
            const passed = headings.filter(({ id }) => {
                const top = document.getElementById(id)?.getBoundingClientRect().top;
                return top !== undefined && top < (isAtEnd ? window.innerHeight : 120);
            });
            setCurrent((passed.at(-1) ?? headings[0])?.id);
        };
        update();
        addEventListener('scroll', update, { passive: true });
        return () => removeEventListener('scroll', update);
    }, [headings]);

    return current;
}
