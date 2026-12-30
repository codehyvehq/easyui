import { Checkbox, Label } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
            <Checkbox id="all" checked="indeterminate" />
            <Label htmlFor="all">All permissions</Label>
        </div>
        <div className="flex items-center gap-2">
            <Checkbox id="invite" defaultChecked />
            <Label htmlFor="invite">Invite members</Label>
        </div>
        <div className="flex items-center gap-2">
            <Checkbox id="bill" />
            <Label htmlFor="bill">Change the plan</Label>
        </div>
    </div>
);

export default Demo;
