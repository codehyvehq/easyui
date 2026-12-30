import { Button, Toast, Toaster, toast } from '@codehyve/easyui';

const Demo = () => (
    <div className="flex flex-col items-start gap-3">
        <Toast tone="success" title="Invoice sent" onClose={() => {}} />
        <Toast
            tone="default"
            title="Member removed"
            description="Priya Raman can no longer sign in."
            action={{ label: 'Undo', onClick() {} }}
            onClose={() => {}}
        />
        <Toast tone="error" title="The export did not finish" description="Try again in a minute." onClose={() => {}} />
        <Button variant="outline" size="sm" onClick={() => toast.success('Changes saved')}>
            Show a toast
        </Button>
        <Toaster />
    </div>
);

export default Demo;
