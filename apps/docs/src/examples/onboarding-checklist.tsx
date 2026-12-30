import { Button, OnboardingChecklist } from '@codehyve/easyui';
import { LinkIcon, UserPlusIcon } from 'lucide-react';

const Demo = () => (
    <OnboardingChecklist
        title="Set up Harbor Studio"
        description="Five steps to your first paid invoice."
        onDismiss={() => {}}
        steps={[
            { id: 'workspace', title: 'Create the workspace', done: true, doneNote: 'Maya, 17 Mar' },
            { id: 'details', title: 'Add your business details', done: true, doneNote: 'Jonas, 18 Mar' },
            {
                id: 'bank',
                title: 'Connect a way to get paid',
                description:
                    'Customers can then pay an invoice by card, and the money arrives in two working days. Have the number of your bank account at hand.',
                minutes: 4,
                done: false,
                action: (
                    <Button size="sm">
                        <LinkIcon aria-hidden strokeWidth={1.75} />
                        Connect
                    </Button>
                ),
                secondaryAction: (
                    <Button size="sm" variant="ghost">
                        Skip for now
                    </Button>
                ),
            },
            {
                id: 'team',
                title: 'Invite your team',
                description: 'Each person gets an email with a link. You choose what they can see.',
                minutes: 2,
                done: false,
                action: (
                    <Button size="sm">
                        <UserPlusIcon aria-hidden strokeWidth={1.75} />
                        Invite members
                    </Button>
                ),
            },
            { id: 'invoice', title: 'Send your first invoice', done: false, lockedBy: 'After you connect payments' },
        ]}
    />
);

export default Demo;
