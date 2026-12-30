import {
    Button,
    RadioGroup,
    RadioGroupCard,
    Sheet,
    SheetBody,
    SheetClose,
    SheetContent,
    SheetDescription,
    SheetFooter,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@codehyve/easyui';

const Demo = () => (
    <Sheet defaultOpen>
        <SheetTrigger asChild>
            <Button variant="outline">Filters</Button>
        </SheetTrigger>
        <SheetContent>
            <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>Narrow the list of invoices.</SheetDescription>
            </SheetHeader>
            <SheetBody>
                <RadioGroup defaultValue="all" aria-label="Status">
                    <RadioGroupCard value="all" title="All" />
                    <RadioGroupCard value="open" title="Open" />
                </RadioGroup>
            </SheetBody>
            <SheetFooter>
                <SheetClose asChild>
                    <Button>Show 36 invoices</Button>
                </SheetClose>
            </SheetFooter>
        </SheetContent>
    </Sheet>
);

export default Demo;
