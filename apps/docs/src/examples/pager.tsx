import { ListCard, Pager } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [page, setPage] = useState(2);
    const [size, setSize] = useState(10);
    return (
        <ListCard aria-label="Members">
            <Pager
                page={page}
                pageSize={size}
                total={128}
                noun="member"
                onPageChange={setPage}
                pageSizeOptions={[10, 25, 50]}
                onPageSizeChange={setSize}
            />
        </ListCard>
    );
};

export default Demo;
