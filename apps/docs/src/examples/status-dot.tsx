import { StatusDot } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex items-center gap-6 text-body text-ink-2">
        <span className="flex items-center gap-2">
            <StatusDot tone="success" />
            Operational
        </span>
        <span className="flex items-center gap-2">
            <StatusDot tone="info" pulse />
            Syncing
        </span>
        <span className="flex items-center gap-2">
            <StatusDot tone="danger" />
            Failed
        </span>
    </div>
);

export default Demo;
