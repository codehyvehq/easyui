import { Slider } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [seats, setSeats] = useState([25]);
    return (
        <div className="flex max-w-sm items-center gap-4">
            <Slider value={seats} onValueChange={setSeats} min={5} max={100} step={5} thumbLabels={['Seats']} />
            <span className="w-16 text-right text-body whitespace-nowrap text-ink">{seats[0]} seats</span>
        </div>
    );
};

export default Demo;
