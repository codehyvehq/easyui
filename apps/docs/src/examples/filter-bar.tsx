import { Button, FilterBar } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [status, setStatus] = useState('all');
    return (
        <FilterBar
            status={status}
            onStatusChange={setStatus}
            statusLabel="Status"
            statuses={[
                { value: 'all', label: 'All', count: 128 },
                { value: 'active', label: 'Active', count: 119 },
                { value: 'suspended', label: 'Suspended', count: 9 },
            ]}
            searchPlaceholder="Search members"
            onSearch={() => {}}
            actions={<Button variant="outline">Export</Button>}
        />
    );
};

export default Demo;
