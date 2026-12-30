import { Badge, Button, EntityTile, PageHeader } from '@codehyve/easyui';
import { BanIcon, BuildingIcon, PencilIcon, PlusIcon } from 'lucide-react';

const Demo = () => (
    <div className="flex flex-col gap-10">
        <PageHeader
            title="Workspaces"
            tile={<EntityTile size="2xl" shape="square" icon={<BuildingIcon strokeWidth={1.75} />} />}
            description="Everyone who has signed up, and the plan they are on."
            actions={
                <Button>
                    <PlusIcon aria-hidden strokeWidth={1.75} />
                    Create workspace
                </Button>
            }
        />
        <PageHeader
            title="Harbor Studio"
            tile={<EntityTile size="2xl" shape="square" name="Harbor Studio" />}
            status={<Badge tone="success">Active</Badge>}
            meta="harbor-studio"
            actions={
                <>
                    <Button variant="outline">
                        <BanIcon aria-hidden strokeWidth={1.75} />
                        Suspend
                    </Button>
                    <Button>
                        <PencilIcon aria-hidden strokeWidth={1.75} />
                        Edit
                    </Button>
                </>
            }
        />
    </div>
);

export default Demo;
