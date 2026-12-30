import {
    Button,
    Drawer,
    DrawerBody,
    DrawerContent,
    DrawerDescription,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
    DrawerTrigger,
    RadioGroup,
    RadioGroupCard,
} from '@codehyve/easyui';

const Demo = () => (
    <Drawer defaultOpen>
        <DrawerTrigger asChild>
            <Button variant="outline">Choose a plan</Button>
        </DrawerTrigger>
        <DrawerContent>
            <DrawerHeader>
                <DrawerTitle>Choose a plan</DrawerTitle>
                <DrawerDescription>You can change it at any time.</DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
                <RadioGroup defaultValue="pro" aria-label="Plan">
                    <RadioGroupCard value="starter" title="Starter" aside="$9" />
                    <RadioGroupCard value="pro" title="Pro" aside="$29" />
                </RadioGroup>
            </DrawerBody>
            <DrawerFooter>
                <Button>Continue</Button>
            </DrawerFooter>
        </DrawerContent>
    </Drawer>
);

export default Demo;
