import { useMemo } from 'react';
import { useLoaderData } from 'react-router';

import type { guides } from '../guides.ts';
import { DocsPage } from './docs-page.tsx';
import { headingsOf } from './headings.ts';
import { Markdown } from './markdown.tsx';

export function GuidePage({ guide }: { guide: (typeof guides)[number] }) {
    const text = useLoaderData<string>();
    const headings = useMemo(() => headingsOf(text), [text]);

    return (
        <DocsPage
            href={guide.href}
            title={guide.name}
            description={guide.about}
            text={`# ${guide.name}\n\n${text}`}
            headings={headings}
        >
            <Markdown>{text}</Markdown>
        </DocsPage>
    );
}
