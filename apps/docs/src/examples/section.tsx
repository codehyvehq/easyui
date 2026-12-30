import {
    Button,
    EntityTile,
    List,
    ListItem,
    ListItemContent,
    ListItemLeading,
    ListItemTitle,
    ListItemTrailing,
    Section,
} from '@codehyve/easyui';

const Demo = () => (
    <Section
        title="Newest workspaces"
        action={
            <Button variant="link" size="sm">
                View all
            </Button>
        }
    >
        <List>
            {['Harbor Studio', 'Field Notes'].map((name) => (
                <ListItem key={name}>
                    <ListItemLeading>
                        <EntityTile shape="square" name={name} />
                    </ListItemLeading>
                    <ListItemContent>
                        <ListItemTitle>{name}</ListItemTitle>
                    </ListItemContent>
                    <ListItemTrailing>Today</ListItemTrailing>
                </ListItem>
            ))}
        </List>
    </Section>
);

export default Demo;
