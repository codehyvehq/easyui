import {
    Field,
    FieldControl,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldSuccess,
    Input,
    Textarea,
} from '@codehyve/easyui';

const Demo = () => (
    <FieldGroup className="max-w-sm">
        <Field>
            <FieldLabel>Workspace name</FieldLabel>
            <FieldControl>
                <Input defaultValue="Harbor Studio" />
            </FieldControl>
            <FieldDescription>Shown on invoices and in invitations.</FieldDescription>
        </Field>
        <Field>
            <FieldLabel action="38 of 160">Description</FieldLabel>
            <FieldControl>
                <Textarea minRows={2} defaultValue="Brand and web design for small shops." />
            </FieldControl>
        </Field>
        <Field>
            <FieldLabel>Address</FieldLabel>
            <FieldControl>
                <Input defaultValue="harbor-studio" />
            </FieldControl>
            <FieldSuccess>This address is free.</FieldSuccess>
        </Field>
        <Field invalid>
            <FieldLabel>Billing email</FieldLabel>
            <FieldControl>
                <Input defaultValue="accounts@example" />
            </FieldControl>
            <FieldError>Write the whole address, such as accounts@example.com.</FieldError>
        </Field>
        <Field>
            <FieldLabel optional>Tax number</FieldLabel>
            <FieldControl>
                <Input />
            </FieldControl>
        </Field>
    </FieldGroup>
);

export default Demo;
