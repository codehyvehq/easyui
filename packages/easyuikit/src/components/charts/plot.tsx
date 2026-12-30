'use client';

import { type KeyboardEvent, type PointerEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { useLocale } from '../../lib/locale.js';
import { cn } from '../../lib/utils.js';

export interface ChartSeries {
    /** Its name in the legend, the tooltip and the table. */
    name: string;
    /** One number for each label. */
    values: Array<number>;
    /** The chart token it wears, 1 to 8. By default its place in the list. */
    color?: number;
}

export interface ChartProps {
    /** What the chart shows. The accessible name, and the caption of its table. */
    label: string;
    /** The labels along the bottom, such as months. */
    labels: Array<string>;
    /** One to four series, the most important one first. */
    series: Array<ChartSeries>;
    /** How a number is written. By default as the locale of `LocaleProvider` does. */
    format?: (value: number) => string;
    /** In px, without the legend. */
    height?: number;
    className?: string;
}

/** How numbers are written: `own`, or as the language of the app does. */
export function useNumberFormat(own?: (value: number) => string) {
    const locale = useLocale();
    return own ?? ((value: number) => value.toLocaleString(locale));
}

export const ink = (series: ChartSeries, at: number) => `var(--color-chart-${series.color ?? at + 1})`;

/** Up to four clean steps from zero to the first one that covers the largest number. */
export function steps(max: number) {
    const rough = (max || 1) / 4;
    const power = 10 ** Math.floor(Math.log10(rough));
    const step = [1, 2, 2.5, 5, 10].map((by) => by * power).find((by) => by * 4 >= max) ?? 10 * power;

    return Array.from({ length: Math.max(1, Math.ceil(max / step)) + 1 }, (_, at) => at * step);
}

export function useWidth() {
    const ref = useRef<HTMLDivElement>(null);
    const [width, setWidth] = useState(0);
    useEffect(() => {
        const box = ref.current;
        if (!box) return;
        const watch = new ResizeObserver(() => setWidth(box.clientWidth));
        watch.observe(box);
        setWidth(box.clientWidth);

        return () => watch.disconnect();
    }, []);

    return [ref, width] as const;
}

export const frame = { top: 12, bottom: 24, left: 44 };

/** What the charts with two axes share: the scale, the lines, the legend, the tooltip and the table. */
export function Plot({
    label,
    labels,
    series,
    format: ownFormat,
    height = 220,
    className,
    right,
    max,
    band,
    draw,
    mark,
}: ChartProps & {
    right: number;
    max: number;
    /** Labels sit in the middle of a band, as under a bar. */
    band: boolean;
    draw: (at: {
        x: (index: number) => number;
        y: (value: number) => number;
        slot: number;
        on: number | null;
    }) => ReactNode;
    mark: 'line' | 'bar';
}) {
    const format = useNumberFormat(ownFormat);
    const [ref, width] = useWidth();
    const [on, setOn] = useState<number | null>(null);
    const tip = useId();
    const ticks = steps(max);
    const top = ticks[ticks.length - 1] || 1;
    const inner = Math.max(0, width - frame.left - right);
    const slot = inner / (band ? labels.length : Math.max(1, labels.length - 1));
    const x = (index: number) => frame.left + (band ? slot * (index + 0.5) : slot * index);
    const y = (value: number) => frame.top + (height - frame.top - frame.bottom) * (1 - value / top);
    const every = Math.ceil(labels.length / Math.max(1, Math.floor(inner / 52)));
    const point = (event: PointerEvent) => {
        const at = event.clientX - (ref.current?.getBoundingClientRect().left ?? 0) - frame.left;
        setOn(Math.min(labels.length - 1, Math.max(0, band ? Math.floor(at / slot) : Math.round(at / slot))));
    };
    const move = (event: KeyboardEvent) => {
        const by = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (event.key === 'Escape') setOn(null);
        if (!by) return;
        event.preventDefault();
        setOn((now) =>
            now === null ? (by > 0 ? 0 : labels.length - 1) : Math.min(labels.length - 1, Math.max(0, now + by)),
        );
    };

    return (
        <figure className={cn('m-0 flex min-w-0 flex-col gap-3', className)}>
            {series.length > 1 && (
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-meta text-ink-2" aria-hidden>
                    {series.map((one, at) => (
                        <li key={one.name} className="flex items-center gap-1.5">
                            <span
                                className={mark === 'line' ? 'h-0.5 w-3 rounded-full' : 'size-2 rounded-xs'}
                                style={{ background: ink(one, at) }}
                            />
                            {one.name}
                        </li>
                    ))}
                </ul>
            )}
            <div
                ref={ref}
                role="group"
                aria-label={`${label}. Use the left and right arrow keys to read each value.`}
                aria-describedby={on === null ? undefined : tip}
                tabIndex={0}
                className="relative rounded-md outline-none focus-visible:shadow-focus"
                style={{ height }}
                onPointerMove={point}
                onPointerDown={point}
                onPointerLeave={() => setOn(null)}
                onBlur={() => setOn(null)}
                onKeyDown={move}
            >
                {width > 0 && (
                    <svg width={width} height={height} className="block" aria-hidden>
                        {ticks.map((tick) => (
                            <g key={tick}>
                                <line
                                    x1={frame.left}
                                    x2={width - right}
                                    y1={y(tick)}
                                    y2={y(tick)}
                                    stroke={tick === 0 ? 'var(--color-line)' : 'var(--color-line-2)'}
                                />
                                <text
                                    x={frame.left - 8}
                                    y={y(tick) + 4}
                                    textAnchor="end"
                                    className="fill-ink-3 text-meta tabular-nums"
                                >
                                    {format(tick)}
                                </text>
                            </g>
                        ))}
                        {labels.map((text, at) =>
                            at % every === 0 ? (
                                <text
                                    key={text}
                                    x={x(at)}
                                    y={height - 6}
                                    textAnchor="middle"
                                    className="fill-ink-3 text-meta"
                                >
                                    {text}
                                </text>
                            ) : null,
                        )}
                        {draw({ x, y, slot, on })}
                    </svg>
                )}
                {on !== null && (
                    <div
                        id={tip}
                        role="status"
                        className="pointer-events-none absolute top-0 z-raised flex min-w-32 flex-col gap-1 rounded-control bg-surface-raised px-3 py-2 text-meta shadow-popover"
                        style={x(on) > width / 2 ? { right: width - x(on) + 12 } : { left: x(on) + 12 }}
                    >
                        <span className="text-ink-3">{labels[on]}</span>
                        {series.map((one, at) => (
                            <span key={one.name} className="flex items-center gap-2 text-ink-2">
                                <span className="size-2 shrink-0 rounded-xs" style={{ background: ink(one, at) }} />
                                <span className="flex-1 whitespace-nowrap">{one.name}</span>
                                <span className="font-medium text-ink tabular-nums">{format(one.values[on] ?? 0)}</span>
                            </span>
                        ))}
                    </div>
                )}
            </div>
            <table className="sr-only">
                <caption>{label}</caption>
                <thead>
                    <tr>
                        <th scope="col">Period</th>
                        {series.map((one) => (
                            <th key={one.name} scope="col">
                                {one.name}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {labels.map((text, at) => (
                        <tr key={text}>
                            <th scope="row">{text}</th>
                            {series.map((one) => (
                                <td key={one.name}>{format(one.values[at] ?? 0)}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </figure>
    );
}
