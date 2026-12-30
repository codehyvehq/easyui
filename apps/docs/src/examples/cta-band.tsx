import { Button, CtaBand } from '@codehyve/easyui';

const Demo = () => (
    <CtaBand
        title="Start with your own team"
        actions={
            <>
                <Button size="xl" className="rounded-full">
                    Start free
                </Button>
                <Button size="xl" variant="outline" className="rounded-full">
                    See pricing
                </Button>
            </>
        }
    >
        Free for 14 days. No card needed.
    </CtaBand>
);

export default Demo;
