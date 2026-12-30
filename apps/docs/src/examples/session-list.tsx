import { ListCard, SessionList } from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Sessions" className="max-w-xl">
        <SessionList
            onSignOut={() => {}}
            sessions={[
                {
                    id: '1',
                    device: 'Chrome on macOS',
                    place: 'Oslo, Norway',
                    lastActive: 'Active now',
                    isCurrent: true,
                },
                {
                    id: '2',
                    device: 'Safari on iPhone',
                    kind: 'phone',
                    place: 'Oslo, Norway',
                    lastActive: '2 hours ago',
                },
                { id: '3', device: 'Firefox on Windows', place: 'Bergen, Norway', lastActive: '12 Mar 2026' },
            ]}
        />
    </ListCard>
);

export default Demo;
