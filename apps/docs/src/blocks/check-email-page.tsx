import { AppLink, AuthHeading, AuthLayout, AuthLink, BrandLogo, Button } from '@codehyve/easyui';
import { MailIcon } from 'lucide-react';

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
            icon={<MailIcon strokeWidth={1.75} />}
            title="Check your email"
            description={
                <>
                    If <span className="font-medium text-ink">maya@example.com</span> has an account, a link is on its
                    way. It works for 60 minutes.
                </>
            }
        />
        <div className="flex flex-col gap-3">
            <Button size="xl" variant="outline" disabled>
                Send again in 42 seconds
            </Button>
            <p className="text-description text-pretty text-ink-3">
                Nothing there? Look in the spam folder, or <AuthLink href="#">use another address</AuthLink>.
            </p>
        </div>
    </AuthLayout>
);

export default Demo;
