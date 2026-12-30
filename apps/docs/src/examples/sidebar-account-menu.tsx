import { AccountMenuLink, EntityTile, SidebarAccountMenu, SidebarProvider, SwitcherSubmenu } from '@codehyve/easyui';
import { BuildingIcon, SettingsIcon } from 'lucide-react';

const Demo = () => (
    <SidebarProvider persist={false} className="min-h-0 w-fit">
        <div className="w-64">
            <SidebarAccountMenu
                title="Harbor Studio"
                subtitle="Pro plan"
                mark={<EntityTile shape="square" name="Harbor Studio" decorative />}
                user={{ name: 'Maya Lindqvist', email: 'maya@example.com' }}
                onSignOut={() => {}}
            >
                <SwitcherSubmenu
                    label="Switch workspace"
                    icon={BuildingIcon}
                    currentId="1"
                    items={[
                        { id: '1', name: 'Harbor Studio' },
                        { id: '2', name: 'Field Notes' },
                    ]}
                    onCreate={() => {}}
                    createLabel="Create workspace"
                />
                <AccountMenuLink href="#" icon={SettingsIcon}>
                    Settings
                </AccountMenuLink>
            </SidebarAccountMenu>
        </div>
    </SidebarProvider>
);

export default Demo;
