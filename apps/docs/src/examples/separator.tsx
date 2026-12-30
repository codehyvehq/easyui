import { Separator } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex h-5 items-center gap-3 text-body text-ink-2">
        <span>12 members</span>
        <Separator orientation="vertical" />
        <span>Pro plan</span>
        <Separator orientation="vertical" />
        <span>Since March</span>
    </div>
);

export default Demo;
