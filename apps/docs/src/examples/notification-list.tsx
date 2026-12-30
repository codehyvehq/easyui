import { EntityTile, NotificationList } from '@codehyve/easyui';
import { ChartColumnIcon, CreditCardIcon } from 'lucide-react';

const Demo = () => (
    <div className="max-w-md overflow-hidden rounded-card border border-line shadow-2xs">
        <NotificationList
            onReadAll={() => {}}
            items={[
                {
                    id: '1',
                    href: '#1',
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
                    href: '#2',
                    unread: true,
                    time: '5h',
                    title: 'Priya Raman joined Harbor Studio',
                    description: 'As a member.',
                    tile: <EntityTile shape="round" name="Priya Raman" />,
                },
                {
                    id: '3',
                    href: '#3',
                    time: '2d',
                    title: 'Your March summary is ready',
                    description: '41 new workspaces.',
                    tile: <EntityTile icon={<ChartColumnIcon strokeWidth={1.75} />} />,
                },
            ]}
        />
    </div>
);

export default Demo;
