'use client';

import * as React from 'react';
import { MinusIcon, PlusIcon } from 'lucide-react';

import { useControllableState } from '../../hooks/use-controllable-state.js';
import { cn } from '../../lib/utils.js';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput, InputGroupText } from './input-group.js';

type NumberInputProps = Omit<
    React.ComponentProps<'input'>,
    'size' | 'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'
> & {
    /** The number, or `null` when the field is empty. */
    value?: number | null;
    defaultValue?: number | null;
    onValueChange?: (value: number | null) => void;
    min?: number;
    max?: number;
    /** Arrow keys and buttons move by this; Shift and Page keys move by ten steps. Defaults to 1. */
    step?: number;
    /** Field height. */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /** Hide the − and + buttons; arrow keys still step. */
    hideStepper?: boolean;
    /** After the number, such as "seats". */
    unit?: string;
    /** Class for the outer group (the bordered box). `className` goes on the input. */
    groupClassName?: string;
};

function decimals(n: number) {
    const text = String(n);
    const dot = text.indexOf('.');
    return dot === -1 ? 0 : text.length - dot - 1;
}

function format(value: number | null) {
    return value === null || Number.isNaN(value) ? '' : String(value);
}

/** The number typed so far; null for nothing, or a partial entry such as "-", "." or "-.". */
function fromDraft(draft: string): number | null {
    const n = Number(draft);
    return draft === '' || Number.isNaN(n) ? null : n;
}

/**
 * A numeric field with − and + buttons. Typing is free; the value is clamped to `min`/`max` and
 * rounded to the step's precision when the field loses focus. Arrow keys step, Home/End jump to
 * the bounds.
 */
function NumberInput({
    value: valueProp,
    defaultValue = null,
    onValueChange,
    min = Number.NEGATIVE_INFINITY,
    max = Number.POSITIVE_INFINITY,
    step = 1,
    size = 'md',
    hideStepper = false,
    unit,
    disabled,
    readOnly,
    className,
    groupClassName,
    onBlur,
    onKeyDown,
    ...props
}: NumberInputProps) {
    const [value, setValue] = useControllableState<number | null>({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const [draft, setDraft] = React.useState(() => format(value));
    const [editing, setEditing] = React.useState(false);
    const precision = decimals(step);

    React.useEffect(() => {
        if (!editing) setDraft(format(value));
    }, [value, editing]);

    const clamp = React.useCallback(
        (n: number) => Number(Math.min(max, Math.max(min, n)).toFixed(precision)),
        [min, max, precision],
    );

    const commit = (next: number | null) => {
        const settled = next === null ? null : clamp(next);
        setValue(settled);
        setDraft(format(settled));
    };

    const stepBy = (direction: 1 | -1, multiplier = 1) => {
        const base = value ?? (Number.isFinite(min) && min > 0 ? min - step * direction : 0);
        commit(base + step * multiplier * direction);
    };

    const canDecrease = !disabled && !readOnly && (value === null || value > min);
    const canIncrease = !disabled && !readOnly && (value === null || value < max);

    return (
        <InputGroup data-slot="number-input" size={size} className={cn('w-40', groupClassName)}>
            <InputGroupInput
                type="text"
                role="spinbutton"
                inputMode={precision > 0 || min < 0 ? 'decimal' : 'numeric'}
                autoComplete="off"
                aria-valuenow={value ?? undefined}
                aria-valuemin={Number.isFinite(min) ? min : undefined}
                aria-valuemax={Number.isFinite(max) ? max : undefined}
                disabled={disabled}
                readOnly={readOnly}
                value={draft}
                onFocus={() => setEditing(true)}
                onChange={(event) => {
                    const text = event.target.value.replace(',', '.');
                    if (!/^-?\d*\.?\d*$/.test(text)) return;
                    setDraft(text);
                    if (text === '') setValue(null);
                    else if (text !== '-' && text !== '.' && !text.endsWith('.')) {
                        const n = Number(text);
                        if (!Number.isNaN(n) && n >= min && n <= max) setValue(n);
                    }
                }}
                onBlur={(event) => {
                    setEditing(false);
                    commit(fromDraft(draft));
                    onBlur?.(event);
                }}
                onKeyDown={(event) => {
                    onKeyDown?.(event);
                    if (event.defaultPrevented || readOnly) return;
                    const big = event.shiftKey ? 10 : 1;
                    if (event.key === 'ArrowUp') stepBy(1, big);
                    else if (event.key === 'ArrowDown') stepBy(-1, big);
                    else if (event.key === 'PageUp') stepBy(1, 10);
                    else if (event.key === 'PageDown') stepBy(-1, 10);
                    else if (event.key === 'Home' && Number.isFinite(min)) commit(min);
                    else if (event.key === 'End' && Number.isFinite(max)) commit(max);
                    else if (event.key === 'Enter') commit(fromDraft(draft));
                    else return;
                    if (event.key !== 'Enter') event.preventDefault();
                }}
                className={cn('tabular-nums', className)}
                {...props}
            />
            {hideStepper ? null : (
                <InputGroupAddon align="inline-end" className="gap-0">
                    {unit ? <InputGroupText className="mr-1.5 text-description">{unit}</InputGroupText> : null}
                    <InputGroupButton
                        tabIndex={-1}
                        aria-label="Decrease"
                        disabled={!canDecrease}
                        onClick={() => stepBy(-1)}
                    >
                        <MinusIcon strokeWidth={1.75} />
                    </InputGroupButton>
                    <InputGroupButton
                        tabIndex={-1}
                        aria-label="Increase"
                        disabled={!canIncrease}
                        onClick={() => stepBy(1)}
                    >
                        <PlusIcon strokeWidth={1.75} />
                    </InputGroupButton>
                </InputGroupAddon>
            )}
        </InputGroup>
    );
}

export { NumberInput };
export type { NumberInputProps };
