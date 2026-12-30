import { ColorInput } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [color, setColor] = useState('#5e6ad2');
    return (
        <ColorInput
            aria-label="Accent"
            pickerLabel="Pick an accent"
            value={color}
            onValueChange={setColor}
            className="w-32"
        />
    );
};

export default Demo;
