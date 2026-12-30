'use client';

import { type ChartProps, ink, Plot } from './plot.js';

export interface BarChartProps extends ChartProps {
    /** One bar for each label, its series on top of each other. Otherwise they stand side by side. */
    stacked?: boolean;
}

/** Amounts side by side: a bar for each period or group, or a stack of its parts. */
export function BarChart({ stacked, ...chart }: BarChartProps) {
    const { series, labels } = chart;
    const totals = labels.map((_, at) => series.reduce((sum, one) => sum + (one.values[at] ?? 0), 0));
    const bar = (x: number, y: number, width: number, height: number, isEnd: boolean) => {
        const r = isEnd ? Math.min(4, width / 2, height) : 0;

        return `M${x},${y + height}V${y + r}Q${x},${y} ${x + r},${y}H${x + width - r}Q${x + width},${y} ${x + width},${y + r}V${y + height}Z`;
    };

    return (
        <Plot
            {...chart}
            mark="bar"
            band
            right={4}
            max={stacked ? Math.max(...totals) : Math.max(...series.flatMap(({ values }) => values))}
            draw={({ x, y, slot, on }) =>
                labels.map((text, at) => {
                    const count = stacked ? 1 : series.length;
                    const width = Math.max(2, Math.min(24, (slot * 0.68 - (count - 1) * 2) / count));
                    const start = x(at) - (width * count + (count - 1) * 2) / 2;
                    let under = 0;

                    return (
                        <g key={text} opacity={on === null || on === at ? 1 : 0.45}>
                            {series.map((one, index) => {
                                const value = one.values[at] ?? 0;
                                if (value <= 0) return null;
                                const isEnd = !stacked || index === series.length - 1;
                                const from = stacked ? under : 0;
                                under += value;
                                const high = y(from) - y(from + value) - (stacked && from > 0 ? 2 : 0);

                                return (
                                    <path
                                        key={one.name}
                                        d={bar(
                                            stacked ? start : start + index * (width + 2),
                                            y(from + value),
                                            width,
                                            Math.max(0, high),
                                            isEnd,
                                        )}
                                        fill={ink(one, index)}
                                    />
                                );
                            })}
                        </g>
                    );
                })
            }
        />
    );
}
