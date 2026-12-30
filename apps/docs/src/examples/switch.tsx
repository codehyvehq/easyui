import { Label, Switch } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
            <Switch id="on" defaultChecked />
            <Label htmlFor="on">On</Label>
        </div>
        <div className="flex items-center gap-2">
            <Switch id="off" />
            <Label htmlFor="off">Off</Label>
        </div>
        <div className="flex items-center gap-2">
            <Switch id="small" size="sm" defaultChecked />
            <Label htmlFor="small">Small</Label>
        </div>
        <Switch disabled aria-label="Not available" />
    </div>
);

export default Demo;
