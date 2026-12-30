import { FileField } from '@codehyve/easyui';

const Demo = () => (
    <div className="grid max-w-md gap-3">
        <FileField status="empty" label="Logo" hint="PNG or SVG, up to 2 MB" onSelect={() => {}} />
        <FileField
            status="uploading"
            progress={62}
            label="Logo"
            file={{ name: 'harbor-logo.svg', size: 48200 }}
            onSelect={() => {}}
        />
        <FileField
            status="uploaded"
            label="Logo"
            file={{ name: 'harbor-logo.svg', size: 48200 }}
            onSelect={() => {}}
            onRemove={() => {}}
        />
    </div>
);

export default Demo;
