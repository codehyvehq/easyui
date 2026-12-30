import * as React from 'react';
import { cn } from '@codehyve/easyui';

const Demo = () => {
    const chip = (name: string, style: string) => (
        <div key={name} className="flex min-w-0 flex-col gap-2">
            <span className={cn('h-12 rounded-lg border border-line', style)} />
            <span className="truncate text-meta text-ink-3">{name}</span>
        </div>
    );
    const row = (title: string, items: React.ReactNode) => (
        <div className="flex flex-col gap-3">
            <span className="text-description font-medium text-ink">{title}</span>
            <div className="grid grid-cols-5 gap-3">{items}</div>
        </div>
    );
    return (
        <div className="flex flex-col gap-6">
            {row('Grounds, from the frame up', [
                chip('sidebar', 'bg-sidebar'),
                chip('canvas', 'bg-canvas'),
                chip('surface', 'bg-surface'),
                chip('surface-sunken', 'bg-surface-sunken'),
                chip('surface-raised', 'bg-surface-raised'),
            ])}
            {row('Ink and action', [
                chip('ink', 'bg-ink'),
                chip('ink-2', 'bg-ink-2'),
                chip('ink-3', 'bg-ink-3'),
                chip('action', 'bg-action'),
                chip('selected', 'bg-selected'),
            ])}
            <div className="flex flex-col gap-3">
                <span className="text-description font-medium text-ink">Status, always with a word</span>
                <div className="grid grid-cols-5 gap-3">
                    {(
                        [
                            ['Active', 'bg-success-bg text-success-ink'],
                            ['Past due', 'bg-warning-bg text-warning-ink'],
                            ['Failed', 'bg-danger-bg text-danger-ink'],
                            ['Trial', 'bg-info-bg text-info-ink'],
                            ['New', 'bg-feature-bg text-feature-ink'],
                        ] as const
                    ).map(([word, style]) => (
                        <span
                            key={word}
                            className={cn(
                                'flex h-12 items-center justify-center rounded-lg text-description font-medium',
                                style,
                            )}
                        >
                            {word}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Demo;
