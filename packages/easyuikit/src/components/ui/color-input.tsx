'use client';

import * as React from 'react';

import { InputGroup, InputGroupAddon, InputGroupInput } from './input-group.js';
import type { InputGroupProps } from './input-group.js';

type ColorInputProps = Omit<
    React.ComponentProps<typeof InputGroupInput>,
    'value' | 'defaultValue' | 'onChange' | 'type'
> &
    Pick<InputGroupProps, 'size'> & {
        /** A color such as `#1d4ed8`, or what is typed so far. */
        value: string;
        onValueChange: (value: string) => void;
        /** Names the sample, which opens the browser's color picker. */
        pickerLabel: string;
    };

/** A color as text, with a sample of it that opens the browser's color picker. */
function ColorInput({ value, onValueChange, pickerLabel, size, className, ...props }: ColorInputProps) {
    const color = /^#[\da-f]{6}$/i.test(value) ? value.toLowerCase() : undefined;

    return (
        <InputGroup data-slot="color-input" size={size} className={className}>
            <InputGroupAddon className="pl-1.5">
                <span
                    data-slot="color-input-sample"
                    className="relative touch-target size-5 rounded-sm border border-line-strong has-focus-visible:shadow-focus"
                    style={{ backgroundColor: color }}
                >
                    <input
                        type="color"
                        aria-label={pickerLabel}
                        title={pickerLabel}
                        // It takes nothing but six digits.
                        value={color ?? '#000000'}
                        disabled={props.disabled || props.readOnly}
                        onChange={(event) => onValueChange(event.target.value)}
                        className="absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                    />
                </span>
            </InputGroupAddon>
            <InputGroupInput
                spellCheck={false}
                autoCapitalize="none"
                autoComplete="off"
                value={value}
                onChange={(event) => onValueChange(event.target.value)}
                {...props}
            />
        </InputGroup>
    );
}

export { ColorInput };
export type { ColorInputProps };
