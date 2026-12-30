'use client';

import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { ClockIcon } from 'lucide-react';

import { cn } from '../../lib/utils.js';
import { selectTriggerVariants } from './select.js';

type Segment = 'hour' | 'minute' | 'period';
type Parts = {
    hour: number | null;
    minute: number | null;
    period: 'AM' | 'PM';
};

function parse(value: string | undefined): Parts {
    const match = /^(\d{1,2}):(\d{2})$/.exec(value ?? '');
    if (!match) return { hour: null, minute: null, period: 'AM' };
    const hour = Math.min(23, Number(match[1]));
    return {
        hour,
        minute: Math.min(59, Number(match[2])),
        period: hour >= 12 ? 'PM' : 'AM',
    };
}

function serialize({ hour, minute }: Parts) {
    if (hour === null || minute === null) return '';
    return `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
}

type TimeInputProps = Omit<React.ComponentProps<'div'>, 'defaultValue' | 'onChange' | 'children'> &
    VariantProps<typeof selectTriggerVariants> & {
        /** 24-hour `"HH:mm"`, or `""` while empty or partly typed. */
        value?: string;
        defaultValue?: string;
        /** Called with `"HH:mm"` once both hour and minute are set, and with `""` when cleared. */
        onValueChange?: (value: string) => void;
        /** 12 shows an AM/PM segment. The value stays 24-hour either way. Defaults to 24. */
        hourCycle?: 12 | 24;
        /** Minutes the arrow keys step by. Defaults to 1. */
        minuteStep?: number;
        /** Submits the value with a form. */
        name?: string;
        disabled?: boolean;
        /** Hide the leading clock icon. */
        hideIcon?: boolean;
    };

/**
 * A time field made of hour, minute and (12-hour) AM/PM segments. Type digits, or use the up
 * and down arrows; left and right move between segments, Backspace clears one.
 */
function TimeInput({
    value: valueProp,
    defaultValue,
    onValueChange,
    hourCycle = 24,
    minuteStep = 1,
    name,
    disabled = false,
    hideIcon = false,
    size = 'md',
    className,
    'aria-invalid': ariaInvalid,
    'aria-label': ariaLabel = 'Time',
    ...props
}: TimeInputProps) {
    const [parts, setParts] = React.useState<Parts>(() => parse(valueProp ?? defaultValue));
    const buffer = React.useRef('');
    const refs = {
        hour: React.useRef<HTMLSpanElement>(null),
        minute: React.useRef<HTMLSpanElement>(null),
        period: React.useRef<HTMLSpanElement>(null),
    };
    const order: Array<Segment> = hourCycle === 12 ? ['hour', 'minute', 'period'] : ['hour', 'minute'];

    // Follow the controlled value, without clobbering a half-typed time.
    React.useEffect(() => {
        if (valueProp === undefined) return;
        setParts((current) => (serialize(current) === valueProp ? current : parse(valueProp)));
    }, [valueProp]);

    const update = (next: Parts) => {
        const before = serialize(parts);
        setParts(next);
        const after = serialize(next);
        if (after !== before) onValueChange?.(after);
    };

    const focusSegment = (segment: Segment, delta: number) => {
        const index = order.indexOf(segment) + delta;
        const target = order[index];
        if (target) refs[target].current?.focus();
    };

    // Hours as displayed: 1–12 with a period, or 0–23.
    const displayHour = (hour: number) => (hourCycle === 12 ? hour % 12 || 12 : hour);
    const toHour24 = (shown: number, period: 'AM' | 'PM') =>
        hourCycle === 12 ? (shown % 12) + (period === 'PM' ? 12 : 0) : shown;

    const step = (segment: Segment, direction: 1 | -1) => {
        if (segment === 'period') {
            const period = parts.period === 'AM' ? 'PM' : 'AM';
            update({
                ...parts,
                period,
                hour: parts.hour === null ? null : (parts.hour + 12) % 24,
            });
            return;
        }
        if (segment === 'hour') {
            const hour = parts.hour === null ? (direction > 0 ? 0 : 23) : (parts.hour + direction + 24) % 24;
            update({ ...parts, hour, period: hour >= 12 ? 'PM' : 'AM' });
            return;
        }
        const minute =
            parts.minute === null
                ? 0
                : (Math.round(parts.minute / minuteStep) * minuteStep + direction * minuteStep + 60) % 60;
        update({ ...parts, minute });
    };

    const typeDigit = (segment: 'hour' | 'minute', digit: string) => {
        const maxShown = segment === 'minute' ? 59 : hourCycle === 12 ? 12 : 23;
        let text = buffer.current + digit;
        if (Number(text) > maxShown) text = digit;
        buffer.current = text;
        const shown = Number(text);
        const done = text.length === 2 || shown * 10 > maxShown;

        if (segment === 'minute') update({ ...parts, minute: shown });
        else if (!(hourCycle === 12 && shown === 0 && done)) {
            update({ ...parts, hour: toHour24(shown, parts.period) });
        }

        if (done) {
            buffer.current = '';
            focusSegment(segment, 1);
        }
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLSpanElement>, segment: Segment) => {
        if (disabled) return;
        const { key } = event;
        if (key === 'ArrowUp' || key === 'ArrowDown') {
            event.preventDefault();
            buffer.current = '';
            step(segment, key === 'ArrowUp' ? 1 : -1);
        } else if (key === 'ArrowLeft' || key === 'ArrowRight') {
            event.preventDefault();
            buffer.current = '';
            focusSegment(segment, key === 'ArrowLeft' ? -1 : 1);
        } else if (key === 'Backspace' || key === 'Delete') {
            event.preventDefault();
            buffer.current = '';
            if (segment !== 'period') update({ ...parts, [segment]: null });
        } else if (/^\d$/.test(key) && segment !== 'period') {
            event.preventDefault();
            typeDigit(segment, key);
        } else if (segment === 'period' && /^[ap]$/i.test(key)) {
            event.preventDefault();
            const period = key.toLowerCase() === 'a' ? 'AM' : 'PM';
            if (period !== parts.period) step('period', 1);
        } else if (key === ':' && segment === 'hour') {
            event.preventDefault();
            buffer.current = '';
            focusSegment('hour', 1);
        }
    };

    const segmentClass =
        'rounded-xs px-0.5 tabular-nums outline-none caret-transparent focus:bg-brand-bg focus:text-ink data-[empty]:text-ink-4';

    const hourText = parts.hour === null ? '––' : String(displayHour(parts.hour)).padStart(2, '0');
    const minuteText = parts.minute === null ? '––' : String(parts.minute).padStart(2, '0');

    return (
        <div
            data-slot="time-input"
            data-size={size}
            role="group"
            aria-label={ariaLabel}
            aria-invalid={ariaInvalid}
            aria-disabled={disabled || undefined}
            className={cn(
                selectTriggerVariants({ size }),
                'w-auto justify-start gap-1.5 focus-within:border-ring focus-within:shadow-focus-field aria-disabled:pointer-events-none aria-disabled:border-line aria-disabled:bg-surface-sunken aria-disabled:text-ink-3 aria-disabled:shadow-none',
                className,
            )}
            onClick={(event) => {
                if (event.target === event.currentTarget) refs.hour.current?.focus();
            }}
            {...props}
        >
            {hideIcon ? null : <ClockIcon aria-hidden strokeWidth={1.75} />}
            <span className="flex items-center">
                <span
                    ref={refs.hour}
                    role="spinbutton"
                    tabIndex={disabled ? -1 : 0}
                    aria-label="Hours"
                    aria-valuemin={hourCycle === 12 ? 1 : 0}
                    aria-valuemax={hourCycle === 12 ? 12 : 23}
                    aria-valuenow={parts.hour === null ? undefined : displayHour(parts.hour)}
                    aria-valuetext={parts.hour === null ? 'Empty' : hourText}
                    data-empty={parts.hour === null || undefined}
                    className={segmentClass}
                    onKeyDown={(event) => handleKeyDown(event, 'hour')}
                    onBlur={() => (buffer.current = '')}
                >
                    {hourText}
                </span>
                <span aria-hidden className="text-ink-3">
                    :
                </span>
                <span
                    ref={refs.minute}
                    role="spinbutton"
                    tabIndex={disabled ? -1 : 0}
                    aria-label="Minutes"
                    aria-valuemin={0}
                    aria-valuemax={59}
                    aria-valuenow={parts.minute ?? undefined}
                    aria-valuetext={parts.minute === null ? 'Empty' : minuteText}
                    data-empty={parts.minute === null || undefined}
                    className={segmentClass}
                    onKeyDown={(event) => handleKeyDown(event, 'minute')}
                    onBlur={() => (buffer.current = '')}
                >
                    {minuteText}
                </span>
                {hourCycle === 12 ? (
                    <span
                        ref={refs.period}
                        role="spinbutton"
                        tabIndex={disabled ? -1 : 0}
                        aria-label="AM/PM"
                        aria-valuetext={parts.period}
                        className={cn(segmentClass, 'ml-1')}
                        onKeyDown={(event) => handleKeyDown(event, 'period')}
                    >
                        {parts.period}
                    </span>
                ) : null}
            </span>
            {name ? <input type="hidden" name={name} value={serialize(parts)} /> : null}
        </div>
    );
}

export { TimeInput };
export type { TimeInputProps };
