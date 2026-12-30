import {
    AppLink,
    AuthHeading,
    AuthLayout,
    AuthLink,
    BrandLogo,
    Button,
    FieldGroup,
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from '@codehyve/easyui';
import { ShieldIcon } from 'lucide-react';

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
        below={<AuthLink href="#">Sign in with another account</AuthLink>}
        footer={<Legal />}
    >
        <AuthHeading
            icon={<ShieldIcon strokeWidth={1.75} />}
            title="Enter your code"
            description="Open your authenticator app and write the 6 digits it shows for Easy."
        />
        <FieldGroup>
            <InputOTP maxLength={6} defaultValue="482" aria-label="Code from your app" containerClassName="w-full">
                <InputOTPGroup className="flex-1">
                    <InputOTPSlot className="flex-1" index={0} />
                    <InputOTPSlot className="flex-1" index={1} />
                    <InputOTPSlot className="flex-1" index={2} />
                </InputOTPGroup>
                <InputOTPSeparator />
                <InputOTPGroup className="flex-1">
                    <InputOTPSlot className="flex-1" index={3} />
                    <InputOTPSlot className="flex-1" index={4} />
                    <InputOTPSlot className="flex-1" index={5} />
                </InputOTPGroup>
            </InputOTP>
            <Button size="xl">Continue</Button>
            <p className="text-description text-ink-3">
                Lost your phone? <AuthLink href="#">Use a recovery code</AuthLink>
            </p>
        </FieldGroup>
    </AuthLayout>
);

export default Demo;
