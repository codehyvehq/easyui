import { Progress } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex max-w-sm flex-col gap-4">
        <Progress value={62} aria-label="Import" />
        <Progress value={100} tone="success" aria-label="Done" />
        <Progress value={null} size="sm" aria-label="Preparing" />
    </div>
);

export default Demo;
