'use client';

import { cn } from '../../lib/utils.js';
import { useNumberFormat } from './plot.js';

export interface ShareBarProps {
    /** What the whole is, such as "Workspaces by plan". */
    label: string;
    parts: Array<{ name: string; value: number; color?: number }>;
    format?: (value: number) => string;
    className?: string;
}

/** One whole split into its parts: a thin bar, and each part with its amount and share under it. */
export function ShareBar({ label, parts, format: ownFormat, className }: ShareBarProps) {
    const format = useNumberFormat(ownFormat);
    const total = parts.reduce((sum, { value }) => sum + value, 0) || 1;
    const color = (part: ShareBarProps['parts'][number], at: number) => `var(--color-chart-${part.color ?? at + 1})`;

    return (
        <div role="group" aria-label={label} className={cn('flex min-w-0 flex-col gap-3', className)}>
            <div aria-hidden className="flex h-2 gap-0.5 overflow-hidden rounded-full">
                {parts.map((part, at) =>
                    part.value > 0 ? (
                        <span
                            key={part.name}
                            className="min-w-1"
                            style={{ flex: part.value, background: color(part, at) }}
                        />
                    ) : null,
                )}
            </div>
            <ul className="flex flex-col gap-2">
                {parts.map((part, at) => (
                    <li key={part.name} className="flex items-center gap-2 text-description">
                        <span
                            aria-hidden
                            className="size-2 shrink-0 rounded-xs"
                            style={{ background: color(part, at) }}
                        />
                        <span className="min-w-0 flex-1 truncate text-ink-2">{part.name}</span>
                        <span className="font-medium text-ink tabular-nums">{format(part.value)}</span>
                        <span className="w-10 text-right text-ink-3 tabular-nums">
                            {Math.round((part.value / total) * 100)}%
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}
