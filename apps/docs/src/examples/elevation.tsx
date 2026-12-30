import { cn } from '@codehyve/easyui';

const Demo = () => (
    <div className="-m-6 grid grid-cols-2 gap-8 bg-canvas p-8">
        {(
            [
                [
                    'On the page',
                    'shadow-2xs',
                    'Cards, lists and tables',
                    'rounded-card border border-line bg-surface shadow-2xs',
                ],
                [
                    'Under the pointer',
                    'shadow-md',
                    'A card that is a link',
                    'rounded-card border border-line-strong bg-surface shadow-md',
                ],
                [
                    'Floating',
                    'shadow-popover',
                    'Menus, selects, popovers',
                    'rounded-card bg-surface-raised shadow-popover',
                ],
                [
                    'Over the page',
                    'shadow-overlay',
                    'Dialogs and drawers',
                    'rounded-panel bg-surface-raised shadow-overlay',
                ],
            ] as const
        ).map(([name, token, use, style]) => (
            <div key={token} className={cn('flex h-29 flex-col p-4', style)}>
                <span className="text-body font-medium text-ink">{name}</span>
                <span className="text-description text-ink-3">{use}</span>
                <span className="mt-auto font-mono text-meta text-ink-3">{token}</span>
            </div>
        ))}
    </div>
);

export default Demo;
