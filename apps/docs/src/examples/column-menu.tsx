import { ColumnMenu } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [hidden, setHidden] = useState(['issued']);
    return (
        <ColumnMenu
            options={[
                { value: 'customer', label: 'Customer' },
                { value: 'status', label: 'Status' },
                { value: 'issued', label: 'Issued' },
                { value: 'method', label: 'Paid with' },
            ]}
            hidden={hidden}
            onHiddenChange={setHidden}
        />
    );
};

export default Demo;
