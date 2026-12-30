import { Input } from '@codehyve/easyui';

const Demo = () => (
    <div className="grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
        <Input aria-label="Name" placeholder="Name" />
        <Input aria-label="Email" type="email" defaultValue="maya@example.com" />
        <Input aria-label="Slug" aria-invalid defaultValue="harbor studio" />
        <Input aria-label="Workspace ID" readOnly value="wks_8f2k1" />
        <Input aria-label="Disabled" disabled defaultValue="Not available" />
        <Input aria-label="Quiet" variant="quiet" defaultValue="Quiet, for a table cell" />
    </div>
);

export default Demo;
