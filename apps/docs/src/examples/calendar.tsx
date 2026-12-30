import { Calendar, type DateRange } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [range, setRange] = useState<DateRange | undefined>({
        from: new Date(2026, 2, 9),
        to: new Date(2026, 2, 17),
    });
    return (
        <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            defaultMonth={new Date(2026, 2, 1)}
            className="w-fit rounded-card border border-line p-3"
        />
    );
};

export default Demo;
