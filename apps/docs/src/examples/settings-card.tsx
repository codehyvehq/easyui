import { CardActions, Field, FieldControl, FieldGroup, FieldLabel, Input, SettingsCard } from '@codehyve/easyui';

const Demo = () => (
    <SettingsCard
        title="Workspace"
        description="Shown on invoices and in invitations."
        onSubmit={(event) => event.preventDefault()}
        footer={<CardActions dirty busy={false} saved={false} onDiscard={() => {}} />}
    >
        <FieldGroup>
            <Field>
                <FieldLabel>Name</FieldLabel>
                <FieldControl>
                    <Input defaultValue="Harbor Studio" className="max-w-sm" />
                </FieldControl>
            </Field>
        </FieldGroup>
    </SettingsCard>
);

export default Demo;
