import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger,
} from '@codehyve/easyui';

const Demo = () => (
    <ContextMenu>
        <ContextMenuTrigger className="grid h-24 place-items-center rounded-card border border-dashed border-line-strong text-description text-ink-3">
            Right-click here
        </ContextMenuTrigger>
        <ContextMenuContent>
            <ContextMenuItem>Open</ContextMenuItem>
            <ContextMenuItem>Copy link</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Move to trash</ContextMenuItem>
        </ContextMenuContent>
    </ContextMenu>
);

export default Demo;
