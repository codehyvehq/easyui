'use client';

import * as React from 'react';
import { Slider as SliderPrimitive } from 'radix-ui';

import { cn } from '../../lib/utils.js';

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
    /**
     * Accessible names for the thumbs, in order. Defaults to the slider's `aria-label` for one
     * thumb, and "Minimum" / "Maximum" for a range.
     */
    thumbLabels?: Array<string>;
};

/**
 * Picks a number, or a range when `value` / `defaultValue` holds two numbers. Same API as Radix
 * Slider: `min`, `max`, `step`, `minStepsBetweenThumbs`, `onValueChange`, `onValueCommit`.
 */
function Slider({
    className,
    defaultValue,
    value,
    min = 0,
    max = 100,
    thumbLabels,
    'aria-label': ariaLabel,
    ...props
}: SliderProps) {
    const values = React.useMemo(
        () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]),
        [value, defaultValue, min],
    );
    const labels = thumbLabels ?? (values.length === 2 ? ['Minimum', 'Maximum'] : values.map(() => ariaLabel));

    return (
        <SliderPrimitive.Root
            data-slot="slider"
            defaultValue={defaultValue}
            value={value}
            min={min}
            max={max}
            className={cn(
                'relative flex w-full cursor-pointer touch-none items-center select-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col',
                className,
            )}
            {...props}
        >
            <SliderPrimitive.Track
                data-slot="slider-track"
                className="relative grow overflow-hidden rounded-full bg-canvas-sunken data-[orientation=horizontal]:h-1 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1"
            >
                <SliderPrimitive.Range
                    data-slot="slider-range"
                    className="absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
                />
            </SliderPrimitive.Track>
            {values.map((_, index) => (
                <SliderPrimitive.Thumb
                    data-slot="slider-thumb"
                    key={index}
                    aria-label={labels[index]}
                    className="relative block size-4 shrink-0 cursor-grab rounded-full border border-line-strong bg-surface shadow-sm transition-[border-color,box-shadow] duration-fast ease-standard outline-none before:absolute before:-inset-1 before:rounded-full before:content-[''] hover:border-ink-4 focus-visible:border-ring focus-visible:shadow-focus-field active:cursor-grabbing data-[disabled]:cursor-not-allowed"
                />
            ))}
        </SliderPrimitive.Root>
    );
}

export { Slider };
export type { SliderProps };
