import { StatusBadge, type BadgeLook } from '@codehyve/easyui';

const Demo = () => {
    const looks: Record<'active' | 'trial' | 'past_due' | 'canceled', BadgeLook> = {
        active: { label: 'Active', tone: 'success' },
        trial: { label: 'Trial', tone: 'info' },
        past_due: { label: 'Past due', tone: 'warning' },
        canceled: { label: 'Canceled', tone: 'neutral' },
    };
    return (
        <div className="flex gap-2">
            {(Object.keys(looks) as Array<keyof typeof looks>).map((status) => (
                <StatusBadge key={status} status={status} looks={looks} />
            ))}
        </div>
    );
};

export default Demo;
