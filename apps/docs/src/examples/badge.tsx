import { Badge } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-2">
            <Badge tone="neutral">Draft</Badge>
            <Badge tone="brand">Pro</Badge>
            <Badge tone="info">In review</Badge>
            <Badge tone="success">Paid</Badge>
            <Badge tone="warning">Past due</Badge>
            <Badge tone="danger">Failed</Badge>
        </div>
        <div className="flex flex-wrap gap-2">
            <Badge variant="outline">Outline</Badge>
            <Badge variant="solid" tone="brand">
                New
            </Badge>
            <Badge dot tone="success">
                Active
            </Badge>
            <Badge size="sm" tone="neutral">
                12
            </Badge>
        </div>
    </div>
);

export default Demo;
