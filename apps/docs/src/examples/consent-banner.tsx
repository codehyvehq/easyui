import { Button, ConsentBanner } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [open, setOpen] = useState(true);
    return (
        <>
            <Button variant="outline" onClick={() => setOpen(true)}>
                Cookie settings
            </Button>
            <ConsentBanner
                open={open}
                policyHref="#"
                policyLabel="Privacy policy"
                onAccept={() => setOpen(false)}
                onDecline={() => setOpen(false)}
            />
        </>
    );
};

export default Demo;
