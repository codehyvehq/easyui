import { Button, NavCommandPalette } from '@codehyve/easyui';
import { BuildingIcon, CreditCardIcon, ReceiptTextIcon, UsersIcon } from 'lucide-react';
import { useState } from 'react';

const Demo = () => {
    const [open, setOpen] = useState(true);
    return (
        <>
            <Button variant="outline" onClick={() => setOpen(true)}>
                Search
            </Button>
            <NavCommandPalette
                open={open}
                onOpenChange={setOpen}
                onSelect={() => setOpen(false)}
                placeholder="Search pages and settings"
                groups={[
                    {
                        heading: 'Pages',
                        items: [
                            { href: '/workspaces', label: 'Workspaces', icon: BuildingIcon },
                            { href: '/invoices', label: 'Invoices', icon: ReceiptTextIcon },
                        ],
                    },
                    {
                        heading: 'Settings',
                        items: [
                            { href: '/settings/members', label: 'Members', icon: UsersIcon },
                            { href: '/settings/billing', label: 'Billing', icon: CreditCardIcon },
                        ],
                    },
                ]}
            />
        </>
    );
};

export default Demo;
