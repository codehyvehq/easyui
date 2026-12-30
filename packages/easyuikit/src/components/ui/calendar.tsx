'use client';

import * as React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';

import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';
import { Button } from './button.js';

/* -------------------------------------------------------------------------- */
/* Date helpers (local time, day precision)                                    */
/* -------------------------------------------------------------------------- */

/** A start and an end day. `to` is unset while the second click is pending. */
type DateRange = { from: Date | undefined; to?: Date | undefined };

/** Midnight of the same local day. */
function startOfDay(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** The day `amount` days later (negative for earlier). */
function addDays(date: Date, amount: number) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + amount);
}

/** The same day `amount` months later, clamped to the end of a shorter month. */
function addMonths(date: Date, amount: number) {
    const target = new Date(date.getFullYear(), date.getMonth() + amount, 1);
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    return new Date(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), lastDay));
}

/** The first day of the month. */
function startOfMonth(date: Date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
}

/** The last day of the month. */
function endOfMonth(date: Date) {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0);
}

/** Whether two dates fall on the same local day. */
function isSameDay(a: Date | undefined, b: Date | undefined) {
    return (
        !!a &&
        !!b &&
        a.getFullYear() === b.getFullYear() &&
        a.getMonth() === b.getMonth() &&
        a.getDate() === b.getDate()
    );
}

/** Today in the time zone of the reader, so `undefined` until a browser draws it. */
function useToday(): Date | undefined {
    const day = React.useSyncExternalStore<number | undefined>(
        subscribeToNothing,
        () => dayValue(new Date()),
        () => undefined,
    );
    return React.useMemo(() => (day === undefined ? undefined : new Date(day)), [day]);
}

const subscribeToNothing = () => () => {};

function dayValue(date: Date) {
    return startOfDay(date).getTime();
}

function monthIndex(date: Date) {
    return date.getFullYear() * 12 + date.getMonth();
}

function startOfWeek(date: Date, weekStartsOn: number) {
    const diff = (date.getDay() - weekStartsOn + 7) % 7;
    return addDays(date, -diff);
}

function dateKey(date: Date) {
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${m}-${d}`;
}

/* -------------------------------------------------------------------------- */
/* Calendar                                                                    */
/* -------------------------------------------------------------------------- */

type CalendarBaseProps = Omit<React.ComponentProps<'div'>, 'onSelect' | 'defaultValue'> & {
    /** The first month shown, when controlled. */
    month?: Date;
    /**
     * The first month shown at first. Defaults to the selected day, or today. Set it when a server draws the calendar, which can be
     * in another month than the reader.
     */
    defaultMonth?: Date;
    onMonthChange?: (month: Date) => void;
    /** Months side by side. Use 2 for ranges. Defaults to 1. */
    numberOfMonths?: number;
    /** 0 for Sunday, 1 for Monday. Defaults to 0. */
    weekStartsOn?: 0 | 1;
    /** The earliest day that can be chosen. */
    min?: Date;
    /** The latest day that can be chosen. */
    max?: Date;
    /** Return `true` for days that cannot be chosen, e.g. weekends. */
    isDateDisabled?: (date: Date) => boolean;
    /** BCP 47 locale for month and weekday names. Defaults to the one of `LocaleProvider`. */
    locale?: string;
};

type CalendarSingleProps = CalendarBaseProps & {
    mode?: 'single';
    selected?: Date;
    onSelect?: (date: Date | undefined) => void;
    /** Keep a day chosen; clicking it again does not clear it. */
    required?: boolean;
};

type CalendarRangeProps = CalendarBaseProps & {
    mode: 'range';
    selected?: DateRange;
    onSelect?: (range: DateRange | undefined) => void;
    required?: boolean;
};

type CalendarProps = CalendarSingleProps | CalendarRangeProps;

/**
 * A month grid for picking one day (`mode="single"`) or a range (`mode="range"`). Arrow keys
 * move by day and week, Home and End to the week's edges, Page Up and Page Down by month
 * (with Shift, by year); Enter or Space chooses.
 */
function Calendar(props: CalendarProps) {
    const {
        className,
        mode = 'single',
        selected: selectedProp,
        onSelect,
        required = false,
        month: monthProp,
        defaultMonth,
        onMonthChange,
        numberOfMonths = 1,
        weekStartsOn = 0,
        min,
        max,
        isDateDisabled,
        locale: ownLocale,
        ...rest
    } = props;

    const rootRef = React.useRef<HTMLDivElement>(null);
    const locale = useLocale(ownLocale);
    const today = useToday();
    const controlledSelection = 'selected' in props;
    const [innerSelected, setInnerSelected] = React.useState<Date | DateRange | undefined>(undefined);
    const selected = controlledSelection ? selectedProp : innerSelected;
    const single = mode === 'single' ? (selected as Date | undefined) : undefined;
    const range = mode === 'range' ? (selected as DateRange | undefined) : undefined;
    const anchor = single ?? range?.from;

    const [innerMonth, setInnerMonth] = React.useState(() => startOfMonth(defaultMonth ?? anchor ?? new Date()));
    const month = startOfMonth(monthProp ?? innerMonth);
    const setMonth = (next: Date) => {
        const value = startOfMonth(next);
        if (!monthProp) setInnerMonth(value);
        onMonthChange?.(value);
    };

    const [focusDate, setFocusDate] = React.useState<Date | undefined>(undefined);
    const [hoverDate, setHoverDate] = React.useState<Date | undefined>(undefined);
    const shouldFocus = React.useRef(false);

    const months = Array.from({ length: numberOfMonths }, (_, i) => addMonths(month, i));
    const firstShown = months[0]!;
    const lastShown = months[months.length - 1]!;
    const isShown = (date: Date) =>
        monthIndex(date) >= monthIndex(firstShown) && monthIndex(date) <= monthIndex(lastShown);

    const isDisabled = (date: Date) =>
        (!!min && dayValue(date) < dayValue(min)) ||
        (!!max && dayValue(date) > dayValue(max)) ||
        !!isDateDisabled?.(date);

    // The one day in the grid that takes Tab focus.
    const tabbable = [focusDate, anchor, today].find((d): d is Date => !!d && isShown(d)) ?? firstShown;

    React.useEffect(() => {
        if (!shouldFocus.current || !focusDate) return;
        shouldFocus.current = false;
        rootRef.current?.querySelector<HTMLButtonElement>(`[data-day="${dateKey(focusDate)}"]`)?.focus();
    }, [focusDate, month]);

    const commit = (next: Date | DateRange | undefined) => {
        if (!controlledSelection) setInnerSelected(next);
        (onSelect as ((value: Date | DateRange | undefined) => void) | undefined)?.(next);
    };

    const choose = (date: Date) => {
        if (isDisabled(date)) return;
        setFocusDate(date);
        if (mode === 'single') {
            commit(isSameDay(single, date) && !required ? undefined : date);
            return;
        }
        const from = range?.from;
        const to = range?.to;
        if (!from || to) commit({ from: date, to: undefined });
        else if (dayValue(date) < dayValue(from)) commit({ from: date, to: from });
        else commit({ from, to: date });
    };

    const moveFocus = (date: Date) => {
        let next = date;
        if (min && dayValue(next) < dayValue(min)) next = startOfDay(min);
        if (max && dayValue(next) > dayValue(max)) next = startOfDay(max);
        if (monthIndex(next) < monthIndex(firstShown)) setMonth(next);
        else if (monthIndex(next) > monthIndex(lastShown)) setMonth(addMonths(next, -(numberOfMonths - 1)));
        shouldFocus.current = true;
        setFocusDate(next);
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, date: Date) => {
        const keys: Record<string, () => Date> = {
            ArrowLeft: () => addDays(date, -1),
            ArrowRight: () => addDays(date, 1),
            ArrowUp: () => addDays(date, -7),
            ArrowDown: () => addDays(date, 7),
            Home: () => startOfWeek(date, weekStartsOn),
            End: () => addDays(startOfWeek(date, weekStartsOn), 6),
            PageUp: () => addMonths(date, event.shiftKey ? -12 : -1),
            PageDown: () => addMonths(date, event.shiftKey ? 12 : 1),
        };
        const target = keys[event.key];
        if (!target) return;
        event.preventDefault();
        moveFocus(target());
    };

    // Range band: the chosen range, or a preview from the first click to the hovered day.
    const bandFrom = range?.from;
    const bandTo = range?.to ?? (range?.from && !range.to ? hoverDate : undefined);
    const [bandStart, bandEnd] =
        bandFrom && bandTo && dayValue(bandTo) < dayValue(bandFrom) ? [bandTo, bandFrom] : [bandFrom, bandTo];

    const monthFormat = new Intl.DateTimeFormat(locale, {
        month: 'long',
        year: 'numeric',
    });
    const dayFormat = new Intl.DateTimeFormat(locale, {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
        year: 'numeric',
    });
    const weekdayShort = new Intl.DateTimeFormat(locale, { weekday: 'short' });
    const weekdayLong = new Intl.DateTimeFormat(locale, { weekday: 'long' });
    const weekStart = startOfWeek(month, weekStartsOn);
    const weekdays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

    const prevDisabled = !!min && monthIndex(firstShown) <= monthIndex(min);
    const nextDisabled = !!max && monthIndex(lastShown) >= monthIndex(max);

    return (
        <div
            ref={rootRef}
            data-slot="calendar"
            data-mode={mode}
            className={cn('w-fit p-3', className)}
            onPointerLeave={() => setHoverDate(undefined)}
            {...rest}
        >
            <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                {months.map((m, index) => {
                    const label = monthFormat.format(m);
                    const gridStart = startOfWeek(m, weekStartsOn);
                    const weeks = Array.from({ length: 6 }, (_, w) =>
                        Array.from({ length: 7 }, (_, d) => addDays(gridStart, w * 7 + d)),
                    );
                    return (
                        <div key={dateKey(m)} data-slot="calendar-month" className="flex flex-col gap-2">
                            <div className="relative flex h-7 items-center justify-center">
                                {index === 0 ? (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Previous month"
                                        disabled={prevDisabled}
                                        onClick={() => setMonth(addMonths(month, -1))}
                                        className="absolute left-0"
                                    >
                                        <ChevronLeftIcon strokeWidth={1.75} />
                                    </Button>
                                ) : null}
                                <span aria-live="polite" className="text-body font-medium text-ink">
                                    {label}
                                </span>
                                {index === months.length - 1 ? (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon-sm"
                                        aria-label="Next month"
                                        disabled={nextDisabled}
                                        onClick={() => setMonth(addMonths(month, 1))}
                                        className="absolute right-0"
                                    >
                                        <ChevronRightIcon strokeWidth={1.75} />
                                    </Button>
                                ) : null}
                            </div>
                            <table role="grid" aria-label={label} className="border-collapse">
                                <thead>
                                    <tr>
                                        {weekdays.map((day) => (
                                            <th
                                                key={day.getDay()}
                                                scope="col"
                                                abbr={weekdayLong.format(day)}
                                                className="h-7 w-8 p-0 text-meta font-normal text-ink-3"
                                            >
                                                {weekdayShort.format(day)}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {weeks.map((week) => (
                                        <tr key={dateKey(week[0]!)}>
                                            {week.map((date, col) => {
                                                const outside = date.getMonth() !== m.getMonth();
                                                if (outside) {
                                                    return <td key={dateKey(date)} className="size-8 p-0" />;
                                                }
                                                const disabled = isDisabled(date);
                                                const isStart = isSameDay(date, bandStart);
                                                const isEnd = isSameDay(date, bandEnd);
                                                const inBand =
                                                    !!bandStart &&
                                                    !!bandEnd &&
                                                    dayValue(date) >= dayValue(bandStart) &&
                                                    dayValue(date) <= dayValue(bandEnd);
                                                const isSelected =
                                                    mode === 'single'
                                                        ? isSameDay(date, single)
                                                        : isSameDay(date, range?.from) || isSameDay(date, range?.to);
                                                const firstOfMonth = date.getDate() === 1;
                                                const lastOfMonth = isSameDay(date, endOfMonth(date));
                                                return (
                                                    <td
                                                        key={dateKey(date)}
                                                        role="gridcell"
                                                        aria-selected={isSelected || inBand || undefined}
                                                        className={cn(
                                                            'size-8 p-0',
                                                            inBand && 'bg-brand-bg',
                                                            inBand &&
                                                                (isStart || col === 0 || firstOfMonth) &&
                                                                'rounded-l-md',
                                                            inBand &&
                                                                (isEnd || col === 6 || lastOfMonth) &&
                                                                'rounded-r-md',
                                                        )}
                                                    >
                                                        <button
                                                            type="button"
                                                            data-day={dateKey(date)}
                                                            data-today={isSameDay(date, today) || undefined}
                                                            data-selected={isSelected || undefined}
                                                            data-in-range={(inBand && !isSelected) || undefined}
                                                            tabIndex={isSameDay(date, tabbable) ? 0 : -1}
                                                            aria-disabled={disabled || undefined}
                                                            aria-label={dayFormat.format(date)}
                                                            aria-current={isSameDay(date, today) ? 'date' : undefined}
                                                            onClick={() => choose(date)}
                                                            onKeyDown={(event) => handleKeyDown(event, date)}
                                                            onFocus={() => setFocusDate(date)}
                                                            onPointerEnter={() =>
                                                                mode === 'range' && setHoverDate(date)
                                                            }
                                                            className="relative inline-flex size-8 items-center justify-center rounded-md text-body text-ink tabular-nums transition-colors duration-instant ease-standard outline-none hover:bg-hover focus-visible:shadow-focus aria-disabled:cursor-not-allowed aria-disabled:text-ink-3 aria-disabled:opacity-50 aria-disabled:hover:bg-transparent data-[in-range]:hover:bg-brand-line data-[selected]:bg-primary data-[selected]:font-medium data-[selected]:text-primary-foreground data-[selected]:hover:bg-primary data-[today]:font-medium data-[today]:not-data-[selected]:text-brand-deep"
                                                        >
                                                            {date.getDate()}
                                                        </button>
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export { Calendar, addDays, addMonths, endOfMonth, isSameDay, startOfDay, startOfMonth };
export type { CalendarProps, CalendarSingleProps, CalendarRangeProps, DateRange };
