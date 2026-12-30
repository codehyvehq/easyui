'use client';

import { type ChartProps, frame, ink, Plot, useNumberFormat } from './plot.js';

export interface LineChartProps extends ChartProps {
    /** A light wash under the line. For one series only. */
    area?: boolean;
}

/** How something changes over time: one to four lines on one axis, each with its last value at its end. */
export function LineChart({ area, ...chart }: LineChartProps) {
    const { series } = chart;
    const format = useNumberFormat(chart.format);
    const ends = series.map((one) => format(one.values.at(-1) ?? 0));
    const right = 16 + Math.max(...ends.map((end) => end.length)) * 6.5;

    return (
        <Plot
            {...chart}
            mark="line"
            band={false}
            right={right}
            max={Math.max(...series.flatMap(({ values }) => values))}
            draw={({ x, y, on }) => (
                <>
                    {on !== null && (
                        <line x1={x(on)} x2={x(on)} y1={y(0)} y2={frame.top} stroke="var(--color-line-strong)" />
                    )}
                    {series.map((one, at) => {
                        const path = one.values
                            .map((value, index) => `${index ? 'L' : 'M'}${x(index)},${y(value)}`)
                            .join('');
                        const last = one.values.length - 1;

                        return (
                            <g key={one.name}>
                                {area && series.length === 1 && (
                                    <path
                                        d={`${path}L${x(last)},${y(0)}L${x(0)},${y(0)}Z`}
                                        fill={ink(one, at)}
                                        opacity={0.1}
                                    />
                                )}
                                <path
                                    d={path}
                                    fill="none"
                                    stroke={ink(one, at)}
                                    strokeWidth={2}
                                    strokeLinejoin="round"
                                    strokeLinecap="round"
                                />
                                <circle
                                    cx={x(on ?? last)}
                                    cy={y(one.values[on ?? last] ?? 0)}
                                    r={4}
                                    fill={ink(one, at)}
                                    stroke="var(--color-surface)"
                                    strokeWidth={2}
                                />
                                <text
                                    x={x(last) + 10}
                                    y={y(one.values[last] ?? 0) + 4}
                                    className="fill-ink text-meta font-medium tabular-nums"
                                >
                                    {ends[at]}
                                </text>
                            </g>
                        );
                    })}
                </>
            )}
        />
    );
}
