import {
    AppLink,
    AuthHeading,
    AuthLayout,
    AuthLink,
    AuthProviders,
    BrandLogo,
    Button,
    Field,
    FieldControl,
    FieldGroup,
    FieldLabel,
    GoogleMark,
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
        below={
            <>
                New here? <AuthLink href="#">Create an account</AuthLink>
            </>
        }
        footer={<Legal />}
    >
        <AuthHeading title="Sign in to Easy" description="Use the address you signed up with." />
        <AuthProviders
            providers={[{ id: 'google', label: 'Continue with Google', icon: <GoogleMark />, onSelect() {} }]}
        />
        <FieldGroup>
            <Field>
                <FieldLabel>Email</FieldLabel>
                <FieldControl>
                    <Input size="xl" type="email" placeholder="name@example.com" />
                </FieldControl>
            </Field>
            <Button size="xl">Continue</Button>
        </FieldGroup>
    </AuthLayout>
);

export default Demo;
