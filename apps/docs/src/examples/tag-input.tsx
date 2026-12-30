import { TagInput } from '@codehyve/easyui';

const Demo = () => (
    <TagInput
        aria-label="Invite"
        mode="email"
        defaultValue={['maya@example.com', 'jonas@example.com', 'priya@']}
        placeholder="Add an address"
        containerClassName="max-w-md"
    />
);

export default Demo;
