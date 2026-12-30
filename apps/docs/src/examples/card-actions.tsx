import { CardActions } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex items-center justify-end gap-2">
        <CardActions dirty busy={false} saved={false} onDiscard={() => {}} />
    </div>
);

export default Demo;
