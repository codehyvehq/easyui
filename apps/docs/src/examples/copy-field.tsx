import { CopyField } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex max-w-md flex-col gap-3">
        <CopyField label="Invite link" value="https://app.example.com/join/8f2k1" mono />
        <CopyField label="API key" value="sample-key-not-a-real-one" mono masked />
    </div>
);

export default Demo;
