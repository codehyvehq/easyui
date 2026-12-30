import { Checkbox, Label } from 'easyuikit';

const Demo = () => (
    <div className="flex items-center gap-2">
        <Checkbox id="archived" defaultChecked />
        <Label htmlFor="archived">Show archived workspaces</Label>
    </div>
);

export default Demo;
