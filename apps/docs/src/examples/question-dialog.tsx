import { Button, QuestionDialog } from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [open, setOpen] = useState(true);
    return (
        <>
            <Button variant="outline" onClick={() => setOpen(true)}>
                Suspend
            </Button>
            <QuestionDialog
                open={open}
                onOpenChange={setOpen}
                trail={['Workspaces']}
                subject="Harbor Studio"
                question="Suspend this workspace?"
                description="Its 12 members cannot sign in until you turn it on again. Nothing is deleted."
                action={
                    <Button variant="destructive" onClick={() => setOpen(false)}>
                        Suspend
                    </Button>
                }
            />
        </>
    );
};

export default Demo;
