import { Button, Input, SettingsCard, SettingsLayout, SettingsMenu } from '@codehyve/easyui';
import { CreditCardIcon, SettingsIcon, UsersIcon } from 'lucide-react';

const Demo = () => (
    <SettingsLayout
        nav={
            <SettingsMenu
                currentPath="/settings/general"
                groups={[
                    {
                        label: 'Workspace',
                        items: [
                            { href: '/settings/general', label: 'General', icon: SettingsIcon },
                            { href: '/settings/members', label: 'Members', icon: UsersIcon },
                            { href: '/settings/billing', label: 'Billing', icon: CreditCardIcon },
                        ],
                    },
                ]}
            />
        }
    >
        <SettingsCard title="General" description="The name and address of the workspace.">
            <Input aria-label="Name" defaultValue="Harbor Studio" />
        </SettingsCard>
        <SettingsCard danger title="Delete workspace" description="Everything in it goes with it.">
            <div>
                <Button variant="destructive-outline">Delete workspace…</Button>
            </div>
        </SettingsCard>
    </SettingsLayout>
);

export default Demo;
