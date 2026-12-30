import { Textarea } from '@codehyve/easyui';

const Demo = () => (
    <Textarea
        aria-label="Reply"
        autoSize
        minRows={3}
        className="max-w-md"
        defaultValue="Thanks for writing. Your refund is on its way and arrives in three to five days."
    />
);

export default Demo;
