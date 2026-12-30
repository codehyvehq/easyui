'use client';

import * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import { CalendarIcon, CheckIcon, ChevronLeftIcon } from 'lucide-react';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { Button } from './button.js';
import { Calendar, addDays, endOfMonth, isSameDay, startOfDay, startOfMonth } from './calendar.js';
import type { DateRange } from './calendar.js';
import { Input } from './input.js';
import { Popover, PopoverContent, PopoverTrigger } from './popover.js';
import { selectTriggerVariants } from './select.js';

/** A one-click shortcut beside the calendar, e.g. "Tomorrow" or "Last 30 days". */
type DatePreset<T> = { label: string; value: () => T };

type SharedProps = VariantProps<typeof selectTriggerVariants> & {
    /** Trigger text when nothing is chosen. */
    placeholder?: string;
    /** The earliest day that can be chosen. */
    min?: Date;
    /** The latest day that can be chosen. */
    max?: Date;
    /** Return `true` for days that cannot be chosen. */
    isDateDisabled?: (date: Date) => boolean;
    /** 0 for Sunday, 1 for Monday. */
    weekStartsOn?: 0 | 1;
    /** BCP 47 locale for the trigger text and the calendar. Defaults to the one of `LocaleProvider`. */
    locale?: string;
    /** `Intl.DateTimeFormat` options for the trigger text. Defaults to "Mar 4, 2026". */
    formatOptions?: Intl.DateTimeFormatOptions;
    disabled?: boolean;
    id?: string;
    className?: string;
    'aria-invalid'?: React.AriaAttributes['aria-invalid'];
    'aria-label'?: string;
    'aria-labelledby'?: string;
    'aria-describedby'?: string;
};

const DEFAULT_FORMAT: Intl.DateTimeFormatOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
};

function Trigger({
    label,
    empty,
    size,
    className,
    open,
    ...props
}: Omit<React.ComponentProps<'button'>, 'children'> &
    VariantProps<typeof selectTriggerVariants> & {
        label: string;
        empty: boolean;
        open: boolean;
    }) {
    return (
        <button
            type="button"
            data-slot="date-picker-trigger"
            data-placeholder={empty ? '' : undefined}
            aria-haspopup="dialog"
            aria-expanded={open}
            className={cn(selectTriggerVariants({ size }), 'justify-start', className)}
            {...props}
        >
            <CalendarIcon strokeWidth={1.75} />
            <span className="truncate">{label}</span>
        </button>
    );
}

function PresetList<T>({
    presets,
    isActive,
    onPick,
}: {
    presets: Array<DatePreset<T>>;
    isActive: (preset: DatePreset<T>) => boolean;
    onPick: (value: T) => void;
}) {
    return (
        <div
            data-slot="date-picker-presets"
            className="flex flex-row flex-wrap gap-1 border-b border-line-2 p-2 sm:w-36 sm:flex-col sm:flex-nowrap sm:border-r sm:border-b-0"
        >
            {presets.map((preset) => (
                <button
                    key={preset.label}
                    type="button"
                    data-active={isActive(preset) || undefined}
                    onClick={() => onPick(preset.value())}
                    className="flex h-8 items-center rounded-md px-2 text-left text-body text-ink-2 transition-colors duration-instant ease-standard outline-none hover:bg-hover hover:text-ink focus-visible:shadow-focus data-[active]:bg-hover data-[active]:font-medium data-[active]:text-ink"
                >
                    {preset.label}
                </button>
            ))}
        </div>
    );
}

// Open on the chosen day (or today) rather than the first preset or arrow button.
function focusCalendarDay(event: Event) {
    const content = event.currentTarget;
    const day =
        content instanceof HTMLElement
            ? content.querySelector<HTMLElement>('[data-slot="calendar"] [data-day][tabindex="0"]')
            : null;
    if (!day) return;
    event.preventDefault();
    day.focus();
}

/* -------------------------------------------------------------------------- */
/* Single                                                                      */
/* -------------------------------------------------------------------------- */

type DatePickerProps = SharedProps & {
    value?: Date;
    defaultValue?: Date;
    onValueChange?: (date: Date | undefined) => void;
    /** Quick picks beside the calendar, e.g. Today and Next week. */
    presets?: Array<DatePreset<Date>>;
};

/** A field that opens a calendar to choose one day. The popover closes on pick. */
function DatePicker({
    value: valueProp,
    defaultValue,
    onValueChange,
    presets,
    placeholder = 'Pick a date',
    min,
    max,
    isDateDisabled,
    weekStartsOn,
    locale: ownLocale,
    formatOptions = DEFAULT_FORMAT,
    size = 'md',
    className,
    ...triggerProps
}: DatePickerProps) {
    const [open, setOpen] = React.useState(false);
    const [inner, setInner] = React.useState(defaultValue);
    // Controlled with `value`, or with `onValueChange` alone (undefined is then empty); a
    // `defaultValue` keeps the value here, whether or not `onValueChange` listens.
    const controlled = valueProp !== undefined || (onValueChange !== undefined && defaultValue === undefined);
    const value = controlled ? valueProp : inner;
    const locale = useLocale(ownLocale);
    const format = new Intl.DateTimeFormat(locale, formatOptions);

    const pick = (date: Date | undefined) => {
        if (!controlled) setInner(date);
        onValueChange?.(date);
        if (date) setOpen(false);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Trigger
                    open={open}
                    size={size}
                    className={className}
                    label={value ? format.format(value) : placeholder}
                    empty={!value}
                    {...triggerProps}
                />
            </PopoverTrigger>
            <PopoverContent
                aria-label="Choose a date"
                align="start"
                className="flex w-auto flex-col p-0 sm:flex-row"
                onOpenAutoFocus={focusCalendarDay}
            >
                {presets?.length ? (
                    <PresetList
                        presets={presets}
                        isActive={(preset) => isSameDay(preset.value(), value)}
                        onPick={pick}
                    />
                ) : null}
                <Calendar
                    mode="single"
                    selected={value}
                    onSelect={pick}
                    defaultMonth={value}
                    min={min}
                    max={max}
                    isDateDisabled={isDateDisabled}
                    weekStartsOn={weekStartsOn}
                    locale={locale}
                />
            </PopoverContent>
        </Popover>
    );
}

/* -------------------------------------------------------------------------- */
/* Range                                                                       */
/* -------------------------------------------------------------------------- */

/** Common reporting ranges, most of them ending today. */
function defaultRangePresets(): Array<DatePreset<DateRange>> {
    const today = () => startOfDay(new Date());
    return [
        {
            label: 'Today',
            value: () => ({ from: today(), to: today() }),
        },
        {
            label: 'Yesterday',
            value: () => ({ from: addDays(today(), -1), to: addDays(today(), -1) }),
        },
        {
            label: 'Last 7 days',
            value: () => ({ from: addDays(today(), -6), to: today() }),
        },
        {
            label: 'Last 30 days',
            value: () => ({ from: addDays(today(), -29), to: today() }),
        },
        {
            label: 'This month',
            value: () => ({ from: startOfMonth(today()), to: today() }),
        },
        {
            label: 'Last month',
            value: () => {
                const prev = startOfMonth(addDays(startOfMonth(today()), -1));
                return { from: prev, to: endOfMonth(prev) };
            },
        },
    ];
}

type DateRangePickerProps = SharedProps & {
    value?: DateRange;
    defaultValue?: DateRange;
    onValueChange?: (range: DateRange | undefined) => void;
    /** The ranges of the menu. Defaults to today, yesterday, the last 7 and 30 days, this and last month. Pass `[]` for the calendar alone. */
    presets?: Array<DatePreset<DateRange>>;
    /** Name of the menu item that empties the range, e.g. "Any time". Without it there is none. */
    clearLabel?: string;
    /** Adds a time for each end, to the minute. Presets are then whole days, from 00:00 to 23:59. */
    withTime?: boolean;
    /** The side of the trigger the popover lines up with. Use "end" for a trigger at the right of its row. */
    align?: 'start' | 'end';
};

const DAY_START = '00:00';
const DAY_END = '23:59';

function timeOf(date: Date) {
    return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function at(day: Date, time: string) {
    const [hours, minutes] = time.split(':').map(Number);
    return new Date(day.getFullYear(), day.getMonth(), day.getDate(), hours, minutes);
}

/**
 * A field that opens a menu of ranges, with a calendar behind "Custom range" in the same panel.
 * A range of the menu applies at once, days of the calendar with "Apply".
 */
function DateRangePicker({
    value: valueProp,
    defaultValue,
    onValueChange,
    presets = defaultRangePresets(),
    clearLabel,
    withTime = false,
    align = 'start',
    placeholder = 'Pick a date range',
    min,
    max,
    isDateDisabled,
    weekStartsOn,
    locale: ownLocale,
    formatOptions = DEFAULT_FORMAT,
    size = 'md',
    className,
    ...triggerProps
}: DateRangePickerProps) {
    const [open, setOpen] = React.useState(false);
    const [inner, setInner] = React.useState(defaultValue);
    // Controlled with `value`, or with `onValueChange` alone (undefined is then empty); a
    // `defaultValue` keeps the value here, whether or not `onValueChange` listens.
    const controlled = valueProp !== undefined || (onValueChange !== undefined && defaultValue === undefined);
    const value = controlled ? valueProp : inner;

    // Whole days need no time to be understood.
    const showsTime =
        withTime && !!value?.from && !!value.to && (timeOf(value.from) !== DAY_START || timeOf(value.to) !== DAY_END);
    const preset = showsTime
        ? undefined
        : presets.find((preset) => {
              const range = preset.value();
              return isSameDay(range.from, value?.from) && isSameDay(range.to, value?.to);
          });
    const locale = useLocale(ownLocale);
    const format = new Intl.DateTimeFormat(
        locale,
        showsTime ? { ...formatOptions, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' } : formatOptions,
    );
    const dates = value?.from
        ? value.to && (showsTime || !isSameDay(value.from, value.to))
            ? format.formatRange(value.from, value.to)
            : format.format(value.from)
        : placeholder;

    const pick = (range: DateRange | undefined) => {
        if (!controlled) setInner(range);
        onValueChange?.(range);
        setOpen(false);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Trigger
                    open={open}
                    size={size}
                    className={className}
                    label={preset?.label ?? dates}
                    empty={!value?.from}
                    {...triggerProps}
                />
            </PopoverTrigger>
            <PopoverContent
                aria-label="Choose dates"
                align={align}
                // Both steps have the width of the calendar, or of a wider trigger, so no edge moves.
                className="max-h-(--radix-popover-content-available-height) w-62 min-w-(--radix-popover-trigger-width) overflow-y-auto p-0"
                // Each step takes the focus itself.
                onOpenAutoFocus={(event) => event.preventDefault()}
            >
                <RangeSteps
                    value={value}
                    presets={presets}
                    preset={preset}
                    clearLabel={clearLabel}
                    withTime={withTime}
                    calendar={{ min, max, isDateDisabled, weekStartsOn, locale }}
                    onPick={pick}
                />
            </PopoverContent>
        </Popover>
    );
}

type RangeStepsProps = Pick<DateRangePickerProps, 'value' | 'clearLabel'> & {
    presets: Array<DatePreset<DateRange>>;
    /** The preset that is the value. */
    preset: DatePreset<DateRange> | undefined;
    withTime: boolean;
    calendar: Pick<SharedProps, 'min' | 'max' | 'isDateDisabled' | 'weekStartsOn' | 'locale'>;
    onPick: (range: DateRange | undefined) => void;
};

/** The menu, then the calendar. It is mounted, and so starts over, each time the popover opens. */
function RangeSteps({ value, presets, preset, clearLabel, withTime, calendar, onPick }: RangeStepsProps) {
    const [step, setStep] = React.useState<'menu' | 'back' | 'calendar'>(presets.length ? 'menu' : 'calendar');

    if (step === 'calendar') {
        return (
            <RangeForm
                value={value}
                withTime={withTime}
                calendar={calendar}
                onApply={onPick}
                onBack={presets.length ? () => setStep('back') : undefined}
            />
        );
    }

    const isCustom = !!value?.from && !preset;
    return (
        <RangeMenu focusLast={step === 'back'}>
            {clearLabel ? (
                <RangeMenuItem isCurrent={!value?.from} onClick={() => onPick(undefined)}>
                    {clearLabel}
                </RangeMenuItem>
            ) : null}
            {presets.map((item) => (
                <RangeMenuItem
                    key={item.label}
                    isCurrent={item.label === preset?.label}
                    onClick={() => {
                        const { from, to } = item.value();
                        onPick(
                            withTime && from && to ? { from: at(from, DAY_START), to: at(to, DAY_END) } : { from, to },
                        );
                    }}
                >
                    {item.label}
                </RangeMenuItem>
            ))}
            <div role="separator" className="-mx-1 my-1 h-px bg-line-2" />
            <RangeMenuItem isCurrent={isCustom} onClick={() => setStep('calendar')}>
                Custom range
            </RangeMenuItem>
        </RangeMenu>
    );
}

/** A list of buttons that the arrow keys move through. */
function RangeMenu({ focusLast, children }: { focusLast: boolean; children: React.ReactNode }) {
    const ref = React.useRef<HTMLDivElement>(null);
    const items = () => [...(ref.current?.querySelectorAll('button') ?? [])];

    React.useEffect(() => {
        const all = items();
        const current = focusLast ? all.at(-1) : all.find((item) => item.hasAttribute('aria-current'));
        // The popover has no place yet when it opens, so the page would scroll to its corner.
        (current ?? all[0])?.focus({ preventScroll: true });
    }, [focusLast]);

    const move = (event: React.KeyboardEvent) => {
        const all = items();
        const index = all.findIndex((item) => item === document.activeElement);
        const next = { ArrowDown: index + 1, ArrowUp: index - 1, Home: 0, End: -1 }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        all.at(next % all.length)?.focus();
    };

    return (
        <div ref={ref} data-slot="date-picker-menu" className="flex flex-col p-1" onKeyDown={move}>
            {children}
        </div>
    );
}

function RangeMenuItem({ isCurrent, children, ...props }: React.ComponentProps<'button'> & { isCurrent: boolean }) {
    return (
        <button
            type="button"
            aria-current={isCurrent || undefined}
            className="flex h-8 w-full items-center justify-between gap-2 rounded-md px-2 text-left text-body text-ink outline-none hover:bg-hover focus-visible:bg-hover pointer-coarse:h-11"
            {...props}
        >
            {children}
            {isCurrent ? <CheckIcon aria-hidden="true" className="size-4 shrink-0" strokeWidth={2} /> : null}
        </button>
    );
}

type RangeFormProps = Pick<RangeStepsProps, 'value' | 'withTime' | 'calendar'> & {
    onApply: (range: DateRange) => void;
    onBack?: () => void;
};

/** One month, with a time for each end when asked for. */
function RangeForm({ value, withTime, calendar, onApply, onBack }: RangeFormProps) {
    const id = React.useId();
    const ref = React.useRef<HTMLFormElement>(null);
    const [days, setDays] = React.useState(value);
    const [start, setStart] = React.useState(value?.from ? timeOf(value.from) : DAY_START);
    const [end, setEnd] = React.useState(value?.to ? timeOf(value.to) : DAY_END);
    const [backwards, setBackwards] = React.useState(false);

    React.useEffect(() => {
        ref.current?.querySelector<HTMLElement>('[data-day][tabindex="0"]')?.focus({ preventScroll: true });
    }, []);

    const apply = (event: React.FormEvent) => {
        event.preventDefault();
        if (!days?.from) return;
        // One day chosen is a range of that day.
        const last = days.to ?? days.from;
        if (!withTime) return onApply({ from: days.from, to: last });
        const range = { from: at(days.from, start || DAY_START), to: at(last, end || DAY_END) };
        if (range.to < range.from) setBackwards(true);
        else onApply(range);
    };
    const times = [
        { name: 'Start time', time: start, set: setStart },
        { name: 'End time', time: end, set: setEnd },
    ];

    return (
        <form ref={ref} noValidate onSubmit={apply} className="flex flex-col">
            {onBack ? (
                <div className="flex h-10 items-center gap-1 border-b border-line-2 px-2">
                    <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        aria-label="Back to the shortcuts"
                        onClick={onBack}
                    >
                        <ChevronLeftIcon strokeWidth={1.75} />
                    </Button>
                    <span className="text-body font-medium text-ink">Custom range</span>
                </div>
            ) : null}
            <Calendar
                mode="range"
                {...calendar}
                defaultMonth={value?.to ?? value?.from}
                selected={days}
                onSelect={(range) => {
                    setDays(range);
                    setBackwards(false);
                }}
                className="mx-auto"
            />
            <div className="sticky bottom-0 flex flex-col gap-3 border-t border-line-2 bg-popover p-3">
                {withTime ? (
                    <div className="grid grid-cols-2 gap-2">
                        {times.map(({ name, time, set }) => (
                            <div key={name} className="flex min-w-0 flex-col gap-1.5">
                                <label htmlFor={`${id}-${name}`} className="text-description text-ink-3">
                                    {name}
                                </label>
                                <Input
                                    id={`${id}-${name}`}
                                    type="time"
                                    value={time}
                                    aria-invalid={(backwards && name === 'End time') || undefined}
                                    aria-describedby={backwards ? `${id}-error` : undefined}
                                    // There is no room for the clock of the browser. The time is typed.
                                    className="tabular-nums [&::-webkit-calendar-picker-indicator]:hidden"
                                    onChange={(event) => {
                                        set(event.target.value);
                                        setBackwards(false);
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                ) : null}
                {backwards ? (
                    <p id={`${id}-error`} role="alert" className="text-meta text-danger-ink">
                        The end is before the start.
                    </p>
                ) : null}
                <Button type="submit" disabled={!days?.from}>
                    Apply
                </Button>
            </div>
        </form>
    );
}

export { DatePicker, DateRangePicker, defaultRangePresets };
export type { DatePickerProps, DateRangePickerProps, DatePreset };
