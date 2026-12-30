import { PageHeader } from 'easyuikit';

import { loadGuide } from '../examples.ts';
import { Markdown } from './markdown.tsx';
import { useLoaded } from './use-loaded.ts';

export function GuidePage({ slug, title, description }: { slug: string; title: string; description: string }) {
    const guide = useLoaded(slug, loadGuide);

    return (
        <>
            <title>{`${title} · Easy UI Kit`}</title>
            <PageHeader title={title} description={description} />
            {guide && <Markdown>{guide}</Markdown>}
        </>
    );
}
