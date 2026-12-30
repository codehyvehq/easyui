import { cn } from '../../lib/utils.js';

export interface SparklineProps {
    values: Array<number>;
    /** What it shows. Without it the line is decoration, for beside a figure that says the same. */
    label?: string;
    width?: number;
    height?: number;
    className?: string;
}

/** A line the size of a word, beside a figure or in a row of a table. No axis, no hover. */
export function Sparkline({ values, label, width = 96, height = 28, className }: SparklineProps) {
    const low = Math.min(...values);
    const range = Math.max(...values) - low || 1;
    const x = (at: number) => 4 + ((width - 8) * at) / Math.max(1, values.length - 1);
    const y = (value: number) => height - 4 - ((height - 8) * (value - low)) / range;

    return (
        <svg
            width={width}
            height={height}
            role={label ? 'img' : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
            className={cn('block shrink-0', className)}
        >
            <path
                d={values.map((value, at) => `${at ? 'L' : 'M'}${x(at)},${y(value)}`).join('')}
                fill="none"
                stroke="var(--color-ink-4)"
                strokeWidth={1.5}
                strokeLinejoin="round"
                strokeLinecap="round"
            />
            <circle cx={x(values.length - 1)} cy={y(values.at(-1) ?? 0)} r={3} fill="var(--color-brand)" />
        </svg>
    );
}
