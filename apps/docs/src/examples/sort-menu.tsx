import { SortMenu, SortTags } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [value, setValue] = useState(['name', '-size']);
    const options = [
        { value: 'name', label: 'Name', up: 'A to Z', down: 'Z to A' },
        { value: 'size', label: 'Size', up: 'smallest first', down: 'largest first', startsDown: true },
        { value: 'added', label: 'Added', up: 'oldest first', down: 'newest first', startsDown: true },
    ];
    return (
        <div className="@container flex flex-col gap-3">
            <div>
                <SortMenu value={value} options={options} onValueChange={setValue} />
            </div>
            <SortTags value={value} options={options} onValueChange={setValue} />
        </div>
    );
};

export default Demo;
