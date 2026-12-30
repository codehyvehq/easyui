import { AspectRatio } from '@codehyve/easyui';

const Demo = () => (
    <div className="w-60">
        <AspectRatio
            ratio={16 / 9}
            className="grid place-items-center rounded-card border border-line bg-surface-sunken text-meta text-ink-3"
        >
            16 : 9
        </AspectRatio>
    </div>
);

export default Demo;
