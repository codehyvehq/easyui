import { ListCard, cn } from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Type styles">
        {(
            [
                ['page-title', 'Workspaces', '24 / 500', 'text-page-title font-medium text-ink'],
                ['figure', '$48,290.00', '24 / 500', 'text-figure text-ink tabular-nums'],
                ['section-title', 'Recent activity', '15 / 500', 'text-section-title font-medium text-ink'],
                ['body, 500', 'Harbor Studio', '14 / 500', 'text-body font-medium text-ink'],
                ['body', 'Changes are saved for the whole workspace.', '14 / 400', 'text-body text-ink-2'],
                [
                    'description',
                    'Maya Lindqvist, on the Pro plan since March',
                    '13 / 400',
                    'text-description text-ink-3',
                ],
                ['meta', 'Updated 2 hours ago', '12 / 400', 'text-meta text-ink-3'],
                ['reading', 'A workspace holds your team and your plan.', '16 / 400', 'text-reading text-ink-2'],
            ] as const
        ).map(([name, sample, size, style]) => (
            <div key={name} className="flex h-14 items-center gap-6 border-b border-line-2 px-4 last:border-b-0">
                <span className="w-28 shrink-0 text-meta text-ink-3">{name}</span>
                <span className={cn('min-w-0 flex-1 truncate', style)}>{sample}</span>
                <span className="shrink-0 text-meta text-ink-3 tabular-nums">{size}</span>
            </div>
        ))}
    </ListCard>
);

export default Demo;
