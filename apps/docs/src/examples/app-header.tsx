import { AppHeader, SidebarProvider, TopBarIconLink } from '@codehyve/easyui';
import { BellIcon } from 'lucide-react';

const Demo = () => (
    <SidebarProvider persist={false} className="min-h-0">
        <div className="-m-6 w-full flex-1 bg-background">
            <AppHeader
                trail={[
                    { label: 'Workspaces', href: '/workspaces' },
                    { label: 'Harbor Studio', href: null },
                ]}
                actions={<TopBarIconLink href="#" label="Notifications" icon={BellIcon} count={2} />}
            />
        </div>
    </SidebarProvider>
);

export default Demo;
