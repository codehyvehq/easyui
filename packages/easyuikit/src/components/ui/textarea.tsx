'use client';

import * as React from 'react';

import { cn } from '../../lib/utils.js';
import { controlFrame, controlStates } from './control.js';

type TextareaProps = React.ComponentProps<'textarea'> & {
    /** Grow with the content instead of scrolling, between `minRows` and `maxRows`. */
    autoSize?: boolean;
    /** Smallest height in rows when `autoSize` is on. Defaults to 3. */
    minRows?: number;
    /** Largest height in rows when `autoSize` is on; past it the field scrolls. */
    maxRows?: number;
};

/** A multi-line text field. `autoSize` makes it grow with what is typed. */
function Textarea({
    className,
    autoSize = false,
    minRows = 3,
    maxRows,
    rows,
    ref,
    onInput,
    style,
    ...props
}: TextareaProps) {
    const innerRef = React.useRef<HTMLTextAreaElement>(null);

    const setRefs = React.useCallback(
        (node: HTMLTextAreaElement | null) => {
            innerRef.current = node;
            if (typeof ref === 'function') ref(node);
            else if (ref) ref.current = node;
        },
        [ref],
    );

    const resize = React.useCallback(() => {
        const node = innerRef.current;
        if (!node || !autoSize) return;
        const computed = window.getComputedStyle(node);
        const lineHeight = parseFloat(computed.lineHeight) || 20;
        const padding = parseFloat(computed.paddingTop) + parseFloat(computed.paddingBottom);
        const border = parseFloat(computed.borderTopWidth) + parseFloat(computed.borderBottomWidth);
        const min = minRows * lineHeight + padding + border;
        const max = maxRows ? maxRows * lineHeight + padding + border : Infinity;

        // border-box: the rendered height is the content's scroll height plus the borders.
        node.style.height = 'auto';
        const natural = node.scrollHeight + border;
        node.style.height = `${Math.min(Math.max(natural, min), max)}px`;
        node.style.overflowY = natural > max ? 'auto' : 'hidden';
    }, [autoSize, minRows, maxRows]);

    React.useLayoutEffect(() => {
        resize();
    }, [resize, props.value]);

    return (
        <textarea
            ref={setRefs}
            data-slot="textarea"
            data-auto-size={autoSize || undefined}
            rows={autoSize ? minRows : (rows ?? minRows)}
            onInput={(event) => {
                resize();
                onInput?.(event);
            }}
            style={style}
            className={cn(
                controlFrame,
                controlStates,
                'flex w-full min-w-0 px-2.5 py-1.5 text-body selection:bg-selection placeholder:text-ink-3 read-only:bg-surface-sunken read-only:shadow-none',
                autoSize ? 'resize-none overflow-hidden' : 'min-h-16 resize-y',
                className,
            )}
            {...props}
        />
    );
}

export { Textarea };
export type { TextareaProps };
