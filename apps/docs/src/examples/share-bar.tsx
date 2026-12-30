import { ShareBar } from '@codehyve/easyui';

const Demo = () => (
    <ShareBar
        className="max-w-sm"
        label="Workspaces by plan"
        parts={[
            { name: 'Pro', value: 512 },
            { name: 'Starter', value: 422 },
            { name: 'Business', value: 350 },
        ]}
    />
);

export default Demo;
