import { SkeletonRow, SkeletonText } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-col gap-4">
        <SkeletonRow avatar trailing />
        <SkeletonRow avatar trailing />
        <SkeletonText lines={3} className="max-w-md" />
    </div>
);

export default Demo;
