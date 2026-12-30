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
    PasswordInput,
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
            title="Choose a new password"
            description={
                <>
                    For <span className="font-medium text-ink">maya@example.com</span>. You are signed out everywhere
                    else.
                </>
            }
        />
        <FieldGroup>
            <Field>
                <FieldLabel>New password</FieldLabel>
                <FieldControl>
                    <PasswordInput size="xl" autoComplete="new-password" showRules />
                </FieldControl>
            </Field>
            <Button size="xl">Save and sign in</Button>
        </FieldGroup>
    </AuthLayout>
);

export default Demo;
