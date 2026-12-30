import { AppLink, Prose } from '@codehyve/easyui';
import { type ReactElement, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import { Code } from './code.tsx';
import { idOf } from './headings.ts';

const textOf = (node: ReactNode): string => {
    if (Array.isArray(node)) return node.map(textOf).join('');
    if (node && typeof node === 'object' && 'props' in node) {
        return textOf((node as ReactElement<{ children?: ReactNode }>).props.children);
    }
    return typeof node === 'string' ? node : '';
};

/** A guide, drawn with the parts of the design system. */
export function Markdown({ children }: { children: string }) {
    return (
        <Prose className="max-w-none text-body [&_h2]:mt-8 [&_h2]:text-section-title [&_h2]:font-medium [&_h3]:mt-6 [&_h3]:text-body [&_h3]:font-medium [&>*:first-child]:mt-0">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    a: ({ href = '', children: text }) => <AppLink href={href}>{text}</AppLink>,
                    h2: ({ children: text }) => <h2 id={idOf(textOf(text))}>{text}</h2>,
                    h3: ({ children: text }) => <h3 id={idOf(textOf(text))}>{text}</h3>,
                    pre: ({ children: code }) => {
                        const { className, children: text } = (
                            code as ReactElement<{ className?: string; children: string }>
                        ).props;
                        return (
                            <div className="not-prose my-4 [&_pre]:m-0 [&_pre]:rounded-none [&_pre]:bg-transparent [&_pre]:text-description">
                                <Code code={text.trimEnd()} language={className?.replace('language-', '')} />
                            </div>
                        );
                    },
                }}
            >
                {children}
            </ReactMarkdown>
        </Prose>
    );
}
