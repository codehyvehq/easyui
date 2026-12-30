import { Button, EntityTile, ListCard, cn } from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Heights">
        {(
            [
                ['36', 'Table head, compact row', 'h-9'],
                ['44', 'Table row, one line', 'h-11'],
                ['48', 'Head and foot of a card', 'h-12'],
                ['60', 'Row with a tile and two lines', 'h-15'],
            ] as const
        ).map(([size, use, height]) => (
            <div key={size} className={cn('flex items-center gap-3 border-b border-line-2 px-4', height)}>
                <span className="w-10 text-body font-medium text-ink tabular-nums">{size}</span>
                <span className="text-description text-ink-3">{use}</span>
            </div>
        ))}
        <div className="flex items-center gap-3 p-4">
            <Button size="xs" variant="outline">
                24
            </Button>
            <Button size="sm" variant="outline">
                28
            </Button>
            <Button variant="outline">32</Button>
            <Button size="lg" variant="outline">
                36
            </Button>
            <span className="ml-auto text-description text-ink-3">Controls</span>
        </div>
        <div className="flex items-center gap-3 border-t border-line-2 p-4">
            {(['sm', 'md', 'lg', 'xl', '2xl'] as const).map((size) => (
                <EntityTile key={size} size={size} shape="square" name="Harbor Studio" />
            ))}
            <span className="ml-auto text-description text-ink-3">Tiles</span>
        </div>
    </ListCard>
);

export default Demo;
