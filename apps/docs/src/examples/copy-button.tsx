import { CopyButton } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex items-center gap-3">
        <CopyButton value="wks_8f2k1" label="Copy the workspace ID" />
        <CopyButton value="https://app.example.com/join/8f2k1" variant="outline" size="md">
            Copy link
        </CopyButton>
    </div>
);

export default Demo;
