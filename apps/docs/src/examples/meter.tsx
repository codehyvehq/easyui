import { Meter } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex max-w-sm flex-col gap-4">
        <Meter label="Seats" value={12} max={25} />
        <Meter label="Storage" value={46} max={50} valueLabel="46 of 50 GB" />
        <Meter label="Emails this month" value={10400} max={10000} />
    </div>
);

export default Demo;
