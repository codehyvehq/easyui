import {
    EntityTile,
    List,
    ListCard,
    ListItem,
    ListItemContent,
    ListItemDescription,
    ListItemLeading,
    ListItemTitle,
    ListItemTrailing,
} from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Newest members">
        <List>
            {[
                ['Maya Lindqvist', 'maya@example.com', 'Owner'],
                ['Jonas Weber', 'jonas@example.com', 'Admin'],
                ['Priya Raman', 'priya@example.com', 'Member'],
            ].map(([name, email, role]) => (
                <ListItem key={email}>
                    <ListItemLeading>
                        <EntityTile shape="round" name={name} />
                    </ListItemLeading>
                    <ListItemContent>
                        <ListItemTitle>{name}</ListItemTitle>
                        <ListItemDescription>{email}</ListItemDescription>
                    </ListItemContent>
                    <ListItemTrailing>{role}</ListItemTrailing>
                </ListItem>
            ))}
        </List>
    </ListCard>
);

export default Demo;
