import {
    EntityTile,
    List,
    ListCard,
    ListItemContent,
    ListItemLeading,
    ListItemTitle,
    RowWithMenu,
} from '@codehyve/easyui';
import { PencilIcon, TrashIcon } from 'lucide-react';

const Demo = () => (
    <ListCard aria-label="Members">
        <List>
            {['Jonas Weber', 'Priya Raman'].map((name) => (
                <RowWithMenu
                    key={name}
                    menuVisibility="always"
                    menuLabel={`Actions for ${name}`}
                    items={[
                        { label: 'Change role…', icon: PencilIcon, onSelect() {} },
                        { label: 'Remove…', icon: TrashIcon, destructive: true, separator: true, onSelect() {} },
                    ]}
                >
                    <ListItemLeading>
                        <EntityTile shape="round" name={name} />
                    </ListItemLeading>
                    <ListItemContent>
                        <ListItemTitle>{name}</ListItemTitle>
                    </ListItemContent>
                </RowWithMenu>
            ))}
        </List>
    </ListCard>
);

export default Demo;
