import {
    AppLink,
    AuthHeading,
    AuthLayout,
    AuthLink,
    BrandLogo,
    Button,
    Field,
    FieldControl,
    FieldGroup,
    FieldLabel,
    FieldSuccess,
    Input,
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
    InputGroupText,
    RadioGroup,
    RadioGroupCard,
    StepperProgress,
} from '@codehyve/easyui';
import { UserIcon, UsersIcon } from 'lucide-react';

const Legal = () => (
    <>
        <AppLink href="#terms">Terms</AppLink>
        <AppLink href="#privacy">Privacy</AppLink>
        <AppLink href="#help">Help</AppLink>
    </>
);

const Demo = () => (
    <AuthLayout
        size="lg"
        logo={<BrandLogo name="Easy" />}
        header={<StepperProgress value={1} steps={['Your account', 'Your workspace', 'Your team']} />}
        below={
            <>
                Were you invited? <AuthLink href="#">Join a workspace</AuthLink>
            </>
        }
        footer={<Legal />}
    >
        <AuthHeading
            title="Create your workspace"
            description="Where your team, your customers and your invoices live. You can change all of it later."
        />
        <FieldGroup>
            <Field>
                <FieldLabel>Workspace name</FieldLabel>
                <FieldControl>
                    <Input size="xl" autoComplete="organization" defaultValue="Harbor Studio" />
                </FieldControl>
            </Field>
            <Field>
                <FieldLabel>Address</FieldLabel>
                <InputGroup size="xl">
                    <InputGroupAddon>
                        <InputGroupText>easy.example/</InputGroupText>
                    </InputGroupAddon>
                    <FieldControl>
                        <InputGroupInput defaultValue="harbor-studio" />
                    </FieldControl>
                </InputGroup>
                <FieldSuccess>This address is free.</FieldSuccess>
            </Field>
            <Field>
                <FieldLabel>Who works in it?</FieldLabel>
                <RadioGroup defaultValue="team" aria-label="Who works in it?" className="grid gap-2 sm:grid-cols-2">
                    <RadioGroupCard
                        value="me"
                        icon={<UserIcon strokeWidth={1.75} />}
                        title="Only me"
                        description="Add others when you need to."
                    />
                    <RadioGroupCard
                        value="team"
                        icon={<UsersIcon strokeWidth={1.75} />}
                        title="My team"
                        description="We ask for them next."
                    />
                </RadioGroup>
            </Field>
            <Button size="xl">Continue</Button>
        </FieldGroup>
    </AuthLayout>
);

export default Demo;
