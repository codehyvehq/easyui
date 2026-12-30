import {
    AppLink,
    AuthHeading,
    AuthLayout,
    AuthLink,
    AuthProviders,
    AuthShowcase,
    BrandLogo,
    Button,
    Checkbox,
    Field,
    FieldControl,
    FieldGroup,
    FieldLabel,
    GoogleMark,
    Input,
    Label,
    LineChart,
    PasswordInput,
    Stat,
    StatDelta,
    StatDescription,
    StatLabel,
    StatValue,
} from '@codehyve/easyui';
import { BuildingIcon, KeyIcon, ReceiptTextIcon, UsersIcon } from 'lucide-react';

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
                New here? <AuthLink href="#">Create an account</AuthLink>
            </>
        }
        footer={<Legal />}
    >
        <AuthHeading title="Sign in to Easy" description="Welcome back. Pick up where you left off." />
        <AuthProviders
            divider="or with your email"
            providers={[
                { id: 'google', label: 'Continue with Google', icon: <GoogleMark />, onSelect() {} },
                { id: 'passkey', label: 'Passkey', icon: <KeyIcon aria-hidden strokeWidth={1.75} />, onSelect() {} },
                {
                    id: 'sso',
                    label: 'Single sign-on',
                    icon: <BuildingIcon aria-hidden strokeWidth={1.75} />,
                    onSelect() {},
                },
            ]}
        />
        <FieldGroup>
            <Field>
                <FieldLabel>Email</FieldLabel>
                <FieldControl>
                    <Input size="xl" type="email" autoComplete="email" placeholder="name@example.com" />
                </FieldControl>
            </Field>
            <Field>
                <FieldLabel action={<AuthLink href="#forgot">Forgot password?</AuthLink>}>Password</FieldLabel>
                <FieldControl>
                    <PasswordInput size="xl" autoComplete="current-password" />
                </FieldControl>
            </Field>
            <div className="flex items-center gap-2">
                <Checkbox id="stay" defaultChecked />
                <Label htmlFor="stay">Stay signed in for 30 days</Label>
            </div>
            <Button size="xl">Sign in</Button>
        </FieldGroup>
    </AuthLayout>
);

export default Demo;
