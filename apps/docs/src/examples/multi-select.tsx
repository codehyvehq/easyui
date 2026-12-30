import { MultiSelect } from '@codehyve/easyui';

const Demo = () => (
    <MultiSelect
        aria-label="Labels"
        className="w-80"
        defaultValue={['billing', 'urgent']}
        options={[
            { value: 'billing', label: 'Billing' },
            { value: 'urgent', label: 'Urgent' },
            { value: 'bug', label: 'Bug' },
            { value: 'idea', label: 'Idea' },
        ]}
    />
);

export default Demo;
