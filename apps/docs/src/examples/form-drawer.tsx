import { Button, Field, FieldControl, FieldGroup, FieldLabel, FormDrawer, Input } from '@codehyve/easyui';
import { LayersIcon } from 'lucide-react';
import { useState } from 'react';

const Demo = () => {
    const [open, setOpen] = useState(true);
    return (
        <>
            <Button variant="outline" onClick={() => setOpen(true)}>
                Add plan
            </Button>
            <FormDrawer
                open={open}
                onOpenChange={setOpen}
                title="Add plan"
                description="People can choose it once it is published."
                icon={<LayersIcon strokeWidth={1.75} />}
                submitLabel="Add plan"
                onSubmit={(event) => {
                    event.preventDefault();
                    setOpen(false);
                }}
            >
                <FieldGroup>
                    <Field>
                        <FieldLabel>Name</FieldLabel>
                        <FieldControl>
                            <Input defaultValue="Business" />
                        </FieldControl>
                    </Field>
                    <Field>
                        <FieldLabel>Price a month</FieldLabel>
                        <FieldControl>
                            <Input inputMode="decimal" defaultValue="99.00" />
                        </FieldControl>
                    </Field>
                </FieldGroup>
            </FormDrawer>
        </>
    );
};

export default Demo;
