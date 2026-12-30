import { NumberInput } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-wrap gap-3">
        <NumberInput aria-label="Seats" defaultValue={12} min={1} max={500} unit="seats" />
        <NumberInput aria-label="Discount" defaultValue={10} min={0} max={100} step={5} unit="%" />
    </div>
);

export default Demo;
