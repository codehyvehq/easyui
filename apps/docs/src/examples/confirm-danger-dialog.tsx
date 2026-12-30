import { Button, ConfirmDangerDialog } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [open, setOpen] = useState(true);
    return (
        <>
            <Button variant="destructive-outline" onClick={() => setOpen(true)}>
                Delete workspace
            </Button>
            <ConfirmDangerDialog
                open={open}
                onOpenChange={setOpen}
                title="Delete Harbor Studio"
                warning="12 members, 48 invoices and every file go with it."
                description="This cannot be undone."
                phrase="harbor-studio"
                confirmLabel="Delete workspace"
                onConfirm={() => setOpen(false)}
            />
        </>
    );
};

export default Demo;
