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
    Input,
} from '@codehyve/easyui';

const Legal = () => (
    <>
        <AppLink href="#terms">Terms</AppLink>
        <AppLink href="#privacy">Privacy</AppLink>
        <AppLink href="#help">Help</AppLink>
    </>
);

const Demo = () => (
    <AuthLayout
        logo={<BrandLogo name="Easy" />}
        below={<AuthLink href="#">Back to sign in</AuthLink>}
        footer={<Legal />}
    >
        <AuthHeading
            title="Reset your password"
            description="Write the address of your account, and we send you a link."
        />
        <FieldGroup>
            <Field>
                <FieldLabel>Email</FieldLabel>
                <FieldControl>
                    <Input size="xl" type="email" autoComplete="email" defaultValue="maya@example.com" />
                </FieldControl>
            </Field>
            <Button size="xl">Send the link</Button>
        </FieldGroup>
    </AuthLayout>
);

export default Demo;
