import {
    Button,
    CopyField,
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@codehyve/easyui';

const Demo = () => (
    <Dialog defaultOpen>
        <DialogTrigger asChild>
            <Button variant="outline">Share</Button>
        </DialogTrigger>
        <DialogContent size="sm">
            <DialogHeader>
                <DialogTitle>Share this report</DialogTitle>
                <DialogDescription>Anyone with the link can read it.</DialogDescription>
            </DialogHeader>
            <CopyField label="Link" value="https://app.example.com/r/8f2k1" />
            <DialogFooter>
                <DialogClose asChild>
                    <Button variant="outline">Close</Button>
                </DialogClose>
                <Button>Send by email</Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
);

export default Demo;
