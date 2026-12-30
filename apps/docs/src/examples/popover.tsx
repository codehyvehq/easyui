import { Button, Label, Popover, PopoverContent, PopoverTrigger, Switch } from '@codehyve/easyui';

const Demo = () => (
    <Popover defaultOpen>
        <PopoverTrigger asChild>
            <Button variant="outline">Display</Button>
        </PopoverTrigger>
        <PopoverContent align="start" className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
                <Label htmlFor="arch">Archived</Label>
                <Switch id="arch" size="sm" />
            </div>
            <div className="flex items-center justify-between">
                <Label htmlFor="empty">Empty groups</Label>
                <Switch id="empty" size="sm" defaultChecked />
            </div>
        </PopoverContent>
    </Popover>
);

export default Demo;
