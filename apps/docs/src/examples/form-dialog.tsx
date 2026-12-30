import {
    Button,
    Field,
    FieldControl,
    FieldGroup,
    FieldLabel,
    FormDialog,
    Input,
    NativeSelect,
    NativeSelectOption,
} from '@codehyve/easyui';
import { useState } from 'react';

const Demo = () => {
    const [open, setOpen] = useState(true);
    return (
        <>
            <Button variant="outline" onClick={() => setOpen(true)}>
                Create workspace
            </Button>
            <FormDialog
                open={open}
                onOpenChange={setOpen}
                size="sm"
                trail={['Workspaces']}
                title="Create workspace"
                submitLabel="Create workspace"
                onSubmit={(event) => {
                    event.preventDefault();
                    setOpen(false);
                }}
            >
                <FieldGroup>
                    <Field>
                        <FieldLabel>Name</FieldLabel>
                        <FieldControl>
                            <Input defaultValue="Paper Lantern" />
                        </FieldControl>
                    </Field>
                    <Field>
                        <FieldLabel>Plan</FieldLabel>
                        <FieldControl>
                            <NativeSelect>
                                <NativeSelectOption>Starter</NativeSelectOption>
                                <NativeSelectOption>Pro</NativeSelectOption>
                            </NativeSelect>
                        </FieldControl>
                    </Field>
                </FieldGroup>
            </FormDialog>
        </>
    );
};

export default Demo;
