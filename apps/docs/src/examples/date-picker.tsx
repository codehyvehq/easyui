import { DatePicker, DateRangePicker } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-wrap gap-3">
        <DatePicker aria-label="Due date" defaultValue={new Date(2026, 2, 17)} className="w-52" />
        <DateRangePicker
            aria-label="Period"
            defaultValue={{ from: new Date(2026, 2, 1), to: new Date(2026, 2, 31) }}
            clearLabel="Any time"
            className="w-64"
        />
    </div>
);

export default Demo;
