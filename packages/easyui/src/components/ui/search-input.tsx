'use client';

import * as React from 'react';
import { SearchIcon, XIcon } from 'lucide-react';

import { useControllableState } from '../../hooks/use-controllable-state.js';
import { useDebouncedCallback } from '../../hooks/use-debounce.js';
import { cn } from '../../lib/utils.js';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from './input-group.js';

type SearchInputProps = Omit<React.ComponentProps<'input'>, 'size' | 'type' | 'value' | 'defaultValue' | 'onChange'> & {
    value?: string;
    defaultValue?: string;
    /** Called on every keystroke. */
    onValueChange?: (value: string) => void;
    /** Called with the query once typing pauses for `debounce` ms, and at once on clear or Enter. */
    onSearch?: (value: string) => void;
    /** Called by the clear button and by Escape, but not when the text is deleted by typing. */
    onClear?: () => void;
    /** Delay for `onSearch`, in ms. `0` (default) calls it on every change. */
    debounce?: number;
    /** Field height. */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /** Class for the outer group (the bordered box). `className` goes on the input. */
    groupClassName?: string;
    /** Content after the clear button, such as a {@link Kbd} shortcut hint. */
    trailing?: React.ReactNode;
};

/**
 * A search field with a leading icon and a clear button. Escape clears it; `debounce` holds back
 * `onSearch` while the person is still typing.
 */
function SearchInput({
    value: valueProp,
    defaultValue = '',
    onValueChange,
    onSearch,
    onClear,
    debounce = 0,
    size = 'md',
    className,
    groupClassName,
    trailing,
    placeholder = 'Search',
    disabled,
    onKeyDown,
    ref,
    ...props
}: SearchInputProps) {
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const search = useDebouncedCallback((query: string) => onSearch?.(query), debounce);
    const innerRef = React.useRef<HTMLInputElement | null>(null);

    const update = (next: string, immediate = false) => {
        setValue(next);
        search(next);
        if (immediate) search.flush();
    };

    return (
        <InputGroup data-slot="search-input" size={size} className={groupClassName}>
            <InputGroupAddon align="inline-start">
                <SearchIcon strokeWidth={1.75} className={cn(size === 'sm' && 'size-3.5')} />
            </InputGroupAddon>
            <InputGroupInput
                ref={(node) => {
                    innerRef.current = node;
                    if (typeof ref === 'function') ref(node);
                    else if (ref) ref.current = node;
                }}
                type="search"
                role="searchbox"
                autoComplete="off"
                spellCheck={false}
                placeholder={placeholder}
                disabled={disabled}
                value={value}
                onChange={(event) => update(event.target.value)}
                onKeyDown={(event) => {
                    onKeyDown?.(event);
                    if (event.defaultPrevented) return;
                    if (event.key === 'Escape' && value) {
                        event.preventDefault();
                        event.stopPropagation();
                        update('', true);
                        onClear?.();
                    } else if (event.key === 'Enter') {
                        search.flush();
                    }
                }}
                className={cn('[&::-webkit-search-cancel-button]:appearance-none', className)}
                {...props}
            />
            {value || trailing ? (
                <InputGroupAddon align="inline-end">
                    {value && !disabled ? (
                        <InputGroupButton
                            aria-label="Clear search"
                            onClick={() => {
                                update('', true);
                                onClear?.();
                                innerRef.current?.focus();
                            }}
                        >
                            <XIcon strokeWidth={1.75} />
                        </InputGroupButton>
                    ) : null}
                    {trailing}
                </InputGroupAddon>
            ) : null}
        </InputGroup>
    );
}

export { SearchInput };
export type { SearchInputProps };
