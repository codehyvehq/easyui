import { SettingsMenu } from '@codehyve/easyui';
import { CreditCardIcon, SettingsIcon, ShieldIcon, UserIcon, UsersIcon } from 'lucide-react';

const Demo = () => (
    <div className="w-52">
        <SettingsMenu
            currentPath="/settings/members"
            groups={[
                {
                    label: 'Workspace',
                    items: [
                        { href: '/settings/general', label: 'General', icon: SettingsIcon },
                        { href: '/settings/members', label: 'Members', icon: UsersIcon },
                        { href: '/settings/billing', label: 'Billing', icon: CreditCardIcon },
                    ],
                },
                {
                    label: 'You',
                    items: [
                        { href: '/settings/profile', label: 'Profile', icon: UserIcon },
                        { href: '/settings/security', label: 'Security', icon: ShieldIcon },
                    ],
                },
            ]}
        />
    </div>
);

export default Demo;
