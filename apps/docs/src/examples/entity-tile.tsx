import { EntityTile } from '@codehyve/easyui';
import { CreditCardIcon } from 'lucide-react';

const Demo = () => (
    <div className="flex items-center gap-4">
        <EntityTile size="2xl" shape="square" name="Harbor Studio" />
        <EntityTile size="xl" shape="square" icon={<CreditCardIcon strokeWidth={1.75} />} />
        <EntityTile size="lg" shape="round" name="Maya Lindqvist" />
        <EntityTile size="md" shape="round" name="Jonas Weber" />
        <EntityTile size="md" shape="round" name="Tom Okafor" inactive />
    </div>
);

export default Demo;
