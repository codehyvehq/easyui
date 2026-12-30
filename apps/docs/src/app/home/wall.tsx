import {
    Badge,
    Button,
    ButtonGroup,
    Calendar,
    cn,
    type DateRange,
    EntityTile,
    Field,
    FieldControl,
    FieldLabel,
    Input,
    InviteMembers,
    LineChart,
    NotificationList,
    PaymentMethod,
    SearchInput,
    SegmentedControl,
    SegmentedControlItem,
    StatDelta,
    Switch,
    UsageCard,
} from '@codehyve/easyui';
import {
    ChartColumnIcon,
    ChevronDownIcon,
    CreditCardIcon,
    DownloadIcon,
    FolderIcon,
    MailIcon,
    MonitorIcon,
    PlusIcon,
    UsersIcon,
} from 'lucide-react';
import { type ReactNode, useId, useState } from 'react';

function Card({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
    return (
        <div className={cn('overflow-hidden rounded-card border border-line bg-surface shadow-2xs', className)}>
            {title && <h3 className="px-4 pt-4 text-section-title">{title}</h3>}
            {children}
        </div>
    );
}

export function Controls() {
    return (
        <Card className="flex flex-col gap-4 p-4">
            <div className="flex flex-wrap gap-2">
                <Button>
                    <PlusIcon aria-hidden strokeWidth={1.75} />
                    Create invoice
                </Button>
                <ButtonGroup>
                    <Button variant="outline">Export</Button>
                    <Button variant="outline" size="icon" aria-label="More ways to export">
                        <ChevronDownIcon aria-hidden strokeWidth={1.75} />
                    </Button>
                </ButtonGroup>
            </div>
            <SearchInput placeholder="Search customers" aria-label="Search customers" />
            <Field>
                <FieldLabel>Workspace name</FieldLabel>
                <FieldControl>
                    <Input defaultValue="Harbor Studio" />
                </FieldControl>
            </Field>
            <div className="flex flex-wrap gap-2">
                <Badge tone="success">Paid</Badge>
                <Badge tone="warning">Due soon</Badge>
                <Badge tone="danger">Past due</Badge>
                <Badge variant="outline">Draft</Badge>
            </div>
        </Card>
    );
}

export function Received() {
    const [months, setMonths] = useState('6');
    const all = [22, 25, 24, 28, 27, 30, 31, 34, 33, 39, 43, 48];
    const names = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];
    return (
        <Card className="flex flex-col gap-4 p-4">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h3 className="text-description text-ink-3">Received in March</h3>
                    <p className="text-figure text-ink">$48,290</p>
                    <StatDelta trend="up">12% more than before</StatDelta>
                </div>
                <SegmentedControl size="sm" value={months} onValueChange={setMonths} aria-label="Period">
                    <SegmentedControlItem value="6">6 mo</SegmentedControlItem>
                    <SegmentedControlItem value="12">1 yr</SegmentedControlItem>
                </SegmentedControl>
            </div>
            <LineChart
                area
                height={190}
                label="Received by month, in thousands of dollars"
                labels={names.slice(-Number(months))}
                series={[{ name: 'Received', values: all.slice(-Number(months)) }]}
            />
        </Card>
    );
}

const settings = [
    { name: 'Payment reminders', about: 'Before and after the due date.', isOn: true },
    { name: 'Weekly summary', about: 'Every Monday morning.', isOn: true },
    { name: 'Product news', about: 'About once a month.', isOn: false },
];

export function Emails() {
    const id = useId();
    return (
        <Card title="Emails">
            <ul className="mt-1 divide-y divide-line-2">
                {settings.map(({ name, about, isOn }, index) => (
                    <li key={name} className="flex items-center justify-between gap-4 px-4 py-3">
                        <div>
                            <p id={`${id}-${index}`} className="font-medium text-ink">
                                {name}
                            </p>
                            <p className="text-description text-ink-3">{about}</p>
                        </div>
                        <Switch defaultChecked={isOn} aria-labelledby={`${id}-${index}`} />
                    </li>
                ))}
            </ul>
        </Card>
    );
}

function Dates() {
    const [range, setRange] = useState<DateRange | undefined>({
        from: new Date(2026, 2, 9),
        to: new Date(2026, 2, 17),
    });
    return (
        <Card className="flex justify-center p-3">
            <Calendar mode="range" selected={range} onSelect={setRange} defaultMonth={new Date(2026, 2, 1)} />
        </Card>
    );
}

export const Notifications = () => (
    <Card>
        <NotificationList
            onReadAll={() => {}}
            items={[
                {
                    id: '1',
                    href: '/components/toast',
                    unread: true,
                    time: '2h',
                    title: 'Payment of $29.00 failed',
                    description: 'Field Notes. The card expired.',
                    tile: (
                        <EntityTile
                            icon={<CreditCardIcon strokeWidth={1.75} />}
                            className="bg-danger-bg text-danger-ink"
                        />
                    ),
                },
                {
                    id: '2',
                    href: '/patterns/invite-members',
                    unread: true,
                    time: '5h',
                    title: 'Priya Raman joined',
                    description: 'As a member.',
                    tile: <EntityTile shape="round" name="Priya Raman" />,
                },
                {
                    id: '3',
                    href: '/components/line-chart',
                    time: '2d',
                    title: 'Your March summary is ready',
                    description: '41 new customers.',
                    tile: <EntityTile icon={<ChartColumnIcon strokeWidth={1.75} />} />,
                },
                {
                    id: '4',
                    href: '/patterns/session-list',
                    time: '3d',
                    title: 'New sign-in from Oslo',
                    description: 'Chrome on a Mac.',
                    tile: <EntityTile icon={<MonitorIcon strokeWidth={1.75} />} />,
                },
            ]}
        />
    </Card>
);

export const Cards = () => (
    <Card title="Ways to pay">
        <div className="mt-1 divide-y divide-line-2">
            <PaymentMethod brand="Visa" last4="4242" expires="11/2028" isDefault />
            <PaymentMethod brand="Mastercard" last4="8210" expires="03/2026" state="expiring" />
            <PaymentMethod brand="Amex" last4="1005" expires="06/2029" />
        </div>
    </Card>
);

export const Usage = () => (
    <UsageCard
        period="March"
        action={
            <Button size="sm" variant="outline">
                <DownloadIcon aria-hidden strokeWidth={1.75} />
                Export
            </Button>
        }
        items={[
            { label: 'Seats', icon: <UsersIcon strokeWidth={1.75} />, value: 12, max: 25 },
            { label: 'Storage', icon: <FolderIcon strokeWidth={1.75} />, value: 46, max: 50, unit: 'GB' },
            { label: 'Emails', icon: <MailIcon strokeWidth={1.75} />, value: 2140, max: 10000 },
        ]}
    />
);

export const Invite = () => (
    <Card title="Invite your team" className="[&_form]:p-4 [&_form]:pt-3">
        <InviteMembers
            seatsLeft={13}
            defaultEmails={['jonas@example.com']}
            defaultRole="member"
            roles={[
                { value: 'admin', label: 'Admin', description: 'Can do everything but delete the workspace.' },
                { value: 'member', label: 'Member', description: 'Can make and send invoices.' },
            ]}
            onInvite={() => {}}
        />
    </Card>
);

/** Parts of the kit at work, side by side. Everything in it can be used. */
export const Wall = () => (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <div className="flex min-w-0 flex-col gap-4 [&>*:last-child]:flex-1">
            <Controls />
            <Notifications />
        </div>
        <div className="flex min-w-0 flex-col gap-4 [&>*:last-child]:flex-1">
            <Received />
            <Cards />
        </div>
        <div className="flex min-w-0 flex-col gap-4 [&>*:last-child]:flex-1">
            <Emails />
            <Dates />
        </div>
        <div className="flex min-w-0 flex-col gap-4 [&>*:last-child]:flex-1">
            <Invite />
            <Usage />
        </div>
    </div>
);
