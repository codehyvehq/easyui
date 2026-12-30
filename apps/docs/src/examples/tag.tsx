import { Tag } from 'easyui';

const Demo = () => (
    <div className="flex flex-wrap gap-2">
        <Tag>Design</Tag>
        <Tag onRemove={() => {}} removeLabel="Take off Status: Active">
            Status: Active
        </Tag>
        <Tag selected onSelectedChange={() => {}}>
            Selected
        </Tag>
        <Tag disabled>Locked</Tag>
    </div>
);

export default Demo;
