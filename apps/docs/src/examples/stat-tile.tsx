import { StatTile } from '@codehyve/easyui';

const Demo = () => (
    <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Active workspaces" value="1,284" delta="8.2%" trend="up" description="since last month" />
        <StatTile
            label="Open invoices"
            value="36"
            delta="5"
            trend="down"
            sentiment="positive"
            description="since last month"
        />
        <StatTile label="Failed payments" value="4" delta="0" trend="flat" description="since last month" />
    </div>
);

export default Demo;
