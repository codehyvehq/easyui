import * as React from 'react';

import { cn } from '../../lib/utils.js';

/**
 * Typography for long text: legal pages, articles, rendered Markdown. It styles the plain elements
 * inside it (headings, paragraphs, lists, links, quotes, code, tables, rules, images) from the type
 * tokens, so content needs no classes of its own. Tables scroll inside their own box.
 */
function Prose({ className, ...props }: React.ComponentProps<'div'>) {
    return (
        <div
            data-slot="prose"
            className={cn(
                'max-w-reading text-reading text-ink-2',
                '[&>*+*]:mt-5',
                '[&_h2]:mt-12 [&_h2]:text-h4 [&_h2]:font-semibold [&_h2]:text-ink',
                '[&_h3]:mt-8 [&_h3]:text-section-title [&_h3]:font-semibold [&_h3]:text-ink',
                '[&_h4]:mt-6 [&_h4]:font-semibold [&_h4]:text-ink',
                '[&_strong]:font-semibold [&_strong]:text-ink',
                '[&_a]:font-medium [&_a]:text-brand-deep [&_a]:underline [&_a]:decoration-brand-line [&_a]:underline-offset-4 hover:[&_a]:decoration-brand-deep',
                '[&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-2 [&_li]:pl-1 [&_li::marker]:text-ink-4',
                '[&_blockquote]:border-l-2 [&_blockquote]:border-line-strong [&_blockquote]:pl-4 [&_blockquote]:text-ink-3 [&_blockquote]:italic',
                '[&_code]:rounded-sm [&_code]:bg-canvas-sunken [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-ink',
                '[&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-canvas-sunken [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0',
                '[&_hr]:my-10 [&_hr]:border-line',
                '[&_img]:rounded-lg [&_img]:border [&_img]:border-line',
                '[&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:text-body',
                '[&_th]:border-b [&_th]:border-line-strong [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-medium [&_th]:text-ink',
                '[&_td]:border-b [&_td]:border-line [&_td]:px-3 [&_td]:py-2',
                className,
            )}
            {...props}
        />
    );
}

export { Prose };

export type ProseProps = React.ComponentProps<typeof Prose>;
