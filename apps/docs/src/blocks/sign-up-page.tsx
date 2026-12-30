import {
    AppLink,
    AuthHeading,
    AuthLayout,
    AuthLink,
    AuthProviders,
    AuthShowcase,
    BrandLogo,
    Button,
    Field,
    FieldControl,
    FieldGroup,
    FieldLabel,
    GoogleMark,
    Input,
    LineChart,
    PasswordInput,
    Stat,
    StatDelta,
    StatDescription,
    StatLabel,
    StatValue,
} from '@codehyve/easyui';
import { ReceiptTextIcon, UsersIcon } from 'lucide-react';

const Legal = () => (
    <>
        <AppLink href="#terms">Terms</AppLink>
        <AppLink href="#privacy">Privacy</AppLink>
        <AppLink href="#help">Help</AppLink>
    </>
);
const Showcase = () => (
    <AuthShowcase
        title="Know who owes you, and get paid sooner"
        description="Invoices, reminders and payments in one calm place."
        points={[
            {
                icon: <ReceiptTextIcon strokeWidth={1.75} />,
                title: 'Invoices that follow up',
                description: 'Reminders go out on their own until one is paid.',
            },
            {
                icon: <UsersIcon strokeWidth={1.75} />,
                title: 'Your whole team',
                description: 'A role decides what each person sees.',
            },
        ]}
    >
        <div className="flex flex-col gap-3 rounded-card border border-line bg-surface p-4 shadow-sm">
            <Stat>
                <StatLabel>Received in March</StatLabel>
                <StatValue>$48,290</StatValue>
                <StatDescription>
                    <StatDelta trend="up">12% more than in February</StatDelta>
                </StatDescription>
            </Stat>
            <LineChart
                area
                height={150}
                label="Received by month"
                labels={['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar']}
                series={[{ name: 'Received', values: [31, 34, 33, 39, 43, 48] }]}
            />
        </div>
    </AuthShowcase>
);

const Demo = () => (
    <AuthLayout
        logo={<BrandLogo name="Easy" />}
        aside={<Showcase />}
        below={
            <>
                Have an account? <AuthLink href="#">Sign in</AuthLink>
            </>
        }
        footer={<Legal />}
    >
        <AuthHeading title="Create your account" description="Free for 14 days. No card needed." />
        <AuthProviders
            divider="or with your email"
            providers={[{ id: 'google', label: 'Continue with Google', icon: <GoogleMark />, onSelect() {} }]}
        />
        <FieldGroup>
            <Field>
                <FieldLabel>Your name</FieldLabel>
                <FieldControl>
                    <Input size="xl" autoComplete="name" defaultValue="Maya Lindqvist" />
                </FieldControl>
            </Field>
            <Field>
                <FieldLabel>Work email</FieldLabel>
                <FieldControl>
                    <Input size="xl" type="email" autoComplete="email" defaultValue="maya@example.com" />
                </FieldControl>
            </Field>
            <Field>
                <FieldLabel>Password</FieldLabel>
                <FieldControl>
                    <PasswordInput size="xl" autoComplete="new-password" showRules defaultValue="harbor-lantern" />
                </FieldControl>
            </Field>
            <Button size="xl">Create account</Button>
        </FieldGroup>
        <p className="text-description text-pretty text-ink-3">
            By creating an account you agree to the <AuthLink href="#terms">terms</AuthLink> and the{' '}
            <AuthLink href="#privacy">privacy policy</AuthLink>.
        </p>
    </AuthLayout>
);

export default Demo;
