import { Combobox } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [value, setValue] = useState('harbor');
    return (
        <Combobox
            aria-label="Workspace"
            className="w-72"
            value={value}
            onValueChange={setValue}
            searchPlaceholder="Search workspaces"
            options={[
                { value: 'harbor', label: 'Harbor Studio', description: '12 members' },
                { value: 'field', label: 'Field Notes', description: '4 members' },
                { value: 'oak', label: 'Oak and Iron', description: '31 members' },
                { value: 'paper', label: 'Paper Lantern', description: '2 members' },
            ]}
        />
    );
};

export default Demo;
