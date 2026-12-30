import { InviteMembers } from '@codehyve/easyui';

const Demo = () => (
    <div className="max-w-md">
        <InviteMembers
            seatsLeft={13}
            defaultEmails={['jonas@example.com', 'priya@example.com']}
            defaultRole="member"
            roles={[
                { value: 'admin', label: 'Admin', description: 'Can do everything but delete the workspace.' },
                {
                    value: 'member',
                    label: 'Member',
                    description: 'Can make and send invoices. Does not see the billing.',
                },
                { value: 'viewer', label: 'Viewer', description: 'Can read everything and change nothing.' },
            ]}
            onInvite={() => {}}
        />
    </div>
);

export default Demo;
