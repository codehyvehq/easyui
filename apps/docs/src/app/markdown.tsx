import { CodeBlock, Prose } from 'easyuikit';
import type { ReactElement } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

/** A guide, drawn with the parts of the design system. */
export function Markdown({ children }: { children: string }) {
    return (
        <Prose className="text-body [&_h2]:mt-8 [&_h2]:text-section-title [&_h2]:font-medium [&>*:first-child]:mt-0">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                    pre: ({ children: code }) => {
                        const text = (code as ReactElement<{ children: string }>).props.children;
                        return (
                            <div className="[&_pre]:rounded-none [&_pre]:bg-transparent [&_pre]:p-3">
                                <CodeBlock code={text.trimEnd()} />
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
