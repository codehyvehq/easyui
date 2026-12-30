'use client';

import * as React from 'react';
import { XIcon } from 'lucide-react';

import { useControllableState } from '../../hooks/use-controllable-state.js';
import { cn } from '../../lib/utils.js';
import { controlFrame } from './control.js';

const EMAIL_RE = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]{2,}$/;

/** A pragmatic email check: something@domain.tld, no spaces. The server has the final say. */
function isValidEmail(value: string) {
    return EMAIL_RE.test(value);
}

type TagInputProps = Omit<React.ComponentProps<'input'>, 'value' | 'defaultValue' | 'onChange' | 'type' | 'size'> & {
    value?: Array<string>;
    defaultValue?: Array<string>;
    onValueChange?: (tags: Array<string>) => void;
    /**
     * `email` lower-cases entries, also splits on spaces and semicolons, strips `<…>`, and marks
     * addresses that fail {@link isValidEmail}.
     */
    mode?: 'text' | 'email';
    /** Custom check; failing tags are kept but drawn in the danger tone. Overrides the email check. */
    validate?: (tag: string) => boolean;
    /** Stop accepting tags past this many. */
    max?: number;
    /** Keep repeated entries. Off by default; duplicates are compared case-insensitively. */
    allowDuplicates?: boolean;
    /** Class for the outer box. `className` goes on the text input. */
    containerClassName?: string;
};

/**
 * A field that collects several values as chips. Enter or comma adds what was typed, pasting a
 * list adds each item, Backspace on an empty field removes the last chip, leaving the field keeps
 * the draft. `mode="email"` suits invite forms.
 */
function TagInput({
    value: valueProp,
    defaultValue = [],
    onValueChange,
    mode = 'text',
    validate,
    max,
    allowDuplicates = false,
    disabled,
    placeholder,
    containerClassName,
    className,
    id,
    onKeyDown,
    onPaste,
    onBlur,
    ref,
    ...props
}: TagInputProps) {
    const [tags, setTags] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const [draft, setDraft] = React.useState('');
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const autoId = React.useId();
    const inputId = id ?? `tag-input-${autoId}`;

    const email = mode === 'email';
    const separators = email ? /[\s,;]+/ : /[,\n]+/;
    const check = validate ?? (email ? isValidEmail : undefined);
    const full = max !== undefined && tags.length >= max;

    const split = (text: string) =>
        text
            .split(separators)
            .map((part) => {
                const trimmed = part.trim();
                return email ? trimmed.replace(/^<|>$/g, '').toLowerCase() : trimmed;
            })
            .filter(Boolean);

    const add = (text: string) => {
        const incoming = split(text);
        if (incoming.length === 0) return;
        setTags((prev) => {
            const next = [...prev];
            const seen = new Set(prev.map((t) => t.toLowerCase()));
            for (const tag of incoming) {
                if (max !== undefined && next.length >= max) break;
                if (!allowDuplicates && seen.has(tag.toLowerCase())) continue;
                seen.add(tag.toLowerCase());
                next.push(tag);
            }
            return next;
        });
    };

    const remove = (index: number) => setTags((prev) => prev.filter((_, i) => i !== index));

    const commitDraft = () => {
        if (draft.trim()) add(draft);
        setDraft('');
    };

    const invalidField = props['aria-invalid'] === true || props['aria-invalid'] === 'true';

    return (
        <div
            data-slot="tag-input"
            data-disabled={disabled || undefined}
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    event.preventDefault();
                    inputRef.current?.focus();
                }
            }}
            className={cn(
                controlFrame,
                'flex min-h-8 w-full cursor-text flex-wrap items-center gap-1 px-0.75 py-0.75 text-body hover:border-ink-4',
                'has-[[data-slot=tag-input-control]:focus-visible]:border-ring has-[[data-slot=tag-input-control]:focus-visible]:shadow-focus-field',
                invalidField && 'border-danger hover:border-danger',
                disabled && 'cursor-not-allowed border-line bg-surface-sunken shadow-none',
                containerClassName,
            )}
        >
            {tags.map((tag, index) => {
                const bad = check ? !check(tag) : false;
                return (
                    <span
                        key={`${tag}-${index}`}
                        data-slot="tag-input-tag"
                        data-invalid={bad || undefined}
                        title={bad ? (email ? 'Not a valid email address' : 'Not valid') : undefined}
                        className={cn(
                            'inline-flex h-6 max-w-full animate-chip-in items-center gap-0.5 rounded-sm border pr-0.5 pl-1.5 text-description',
                            bad
                                ? 'border-danger-line bg-danger-bg text-danger-ink'
                                : 'border-line bg-canvas-sunken text-ink',
                        )}
                    >
                        <span className="truncate">{tag}</span>
                        <button
                            type="button"
                            tabIndex={-1}
                            disabled={disabled}
                            aria-label={`Remove ${tag}`}
                            onClick={() => {
                                remove(index);
                                inputRef.current?.focus();
                            }}
                            className="grid size-5 shrink-0 place-items-center rounded-xs text-ink-3 outline-none hover:bg-hover hover:text-ink disabled:pointer-events-none"
                        >
                            <XIcon className="size-3" strokeWidth={2} aria-hidden="true" />
                        </button>
                    </span>
                );
            })}
            <input
                ref={(node) => {
                    inputRef.current = node;
                    if (typeof ref === 'function') ref(node);
                    else if (ref) ref.current = node;
                }}
                id={inputId}
                type="text"
                data-slot="tag-input-control"
                inputMode={email ? 'email' : undefined}
                autoComplete="off"
                spellCheck={false}
                disabled={disabled}
                readOnly={full}
                placeholder={tags.length === 0 ? placeholder : undefined}
                value={draft}
                onChange={(event) => {
                    const text = event.target.value;
                    // Everything before the last separator is finished; keep the rest as the draft.
                    const marks = email ? [',', ';', ' '] : [','];
                    const cut = Math.max(...marks.map((m) => text.lastIndexOf(m)));
                    if (cut === -1) {
                        setDraft(text);
                        return;
                    }
                    add(text.slice(0, cut));
                    setDraft(text.slice(cut + 1));
                }}
                onKeyDown={(event) => {
                    onKeyDown?.(event);
                    if (event.defaultPrevented) return;
                    if (event.key === 'Enter' && draft.trim()) {
                        event.preventDefault();
                        commitDraft();
                    } else if (event.key === 'Backspace' && draft === '' && tags.length > 0) {
                        event.preventDefault();
                        remove(tags.length - 1);
                    }
                }}
                onPaste={(event) => {
                    onPaste?.(event);
                    if (event.defaultPrevented) return;
                    const text = event.clipboardData.getData('text');
                    if (split(text).length > 1) {
                        event.preventDefault();
                        add(`${draft}\n${text}`);
                        setDraft('');
                    }
                }}
                onBlur={(event) => {
                    commitDraft();
                    onBlur?.(event);
                }}
                className={cn(
                    'h-6 min-w-24 flex-1 bg-transparent px-1.5 text-body text-ink outline-none placeholder:text-ink-3 disabled:cursor-not-allowed',
                    className,
                )}
                {...props}
            />
        </div>
    );
}

export { TagInput, isValidEmail };
export type { TagInputProps };
