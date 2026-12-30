'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { CopyButton } from './copy-button.js';

type CodeBlockProps = Omit<React.ComponentProps<'div'>, 'children' | 'onCopy'> & {
    /** The code, as plain text. Shown verbatim and copied verbatim. */
    code: string;
    /** A label for the header, e.g. a file name or "cURL". Without it the header is omitted. */
    title?: React.ReactNode;
    /** Show the copy button. Default true. */
    copyable?: boolean;
    /** Called after a successful copy. */
    onCopy?: (value: string) => void;
    /** Wrap long lines instead of scrolling sideways. */
    wrap?: boolean;
};

/**
 * A read-only block of code or terminal output with a copy button. No syntax colouring: it stays
 * quiet next to product UI.
 */
function CodeBlock({ className, code, title, copyable = true, onCopy, wrap = false, ...props }: CodeBlockProps) {
    const copy = copyable ? <CopyButton value={code} onCopy={onCopy} label="Copy code" size="icon-xs" /> : null;

    return (
        <div
            data-slot="code-block"
            className={cn(
                'group/code relative overflow-hidden rounded-card border border-line bg-surface-sunken',
                className,
            )}
            {...props}
        >
            {title ? (
                <div
                    data-slot="code-block-header"
                    className="flex h-9 items-center justify-between gap-2 pr-1.5 pl-3 text-meta text-ink-3"
                >
                    <span className="truncate">{title}</span>
                    {copy}
                </div>
            ) : null}
            <pre
                data-slot="code-block-pre"
                tabIndex={0}
                className={cn(
                    'overflow-x-auto p-3 font-mono text-meta leading-5 text-ink outline-none focus-visible:shadow-focus-inset',
                    wrap ? 'break-words whitespace-pre-wrap' : 'whitespace-pre',
                    title ? 'pt-0' : copyable && 'pr-10',
                )}
            >
                <code>{code}</code>
            </pre>
            {!title && copy ? <div className="absolute top-1.5 right-1.5">{copy}</div> : null}
        </div>
    );
}

/** Inline code inside running text, e.g. a field name or a command. */
function InlineCode({ className, ...props }: React.ComponentProps<'code'>) {
    return (
        <code
            data-slot="inline-code"
            className={cn('rounded-sm bg-canvas-sunken px-1 py-0.5 font-mono text-[0.923em] text-ink-2', className)}
            {...props}
        />
    );
}

export { CodeBlock, InlineCode };
export type { CodeBlockProps };

export type InlineCodeProps = React.ComponentProps<typeof InlineCode>;
