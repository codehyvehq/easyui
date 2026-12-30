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
    Pager,
    SearchInput,
} from '@codehyve/easyui';

const Demo = () => (
    <ListCard
        aria-label="Members"
        header={
            <div className="flex items-center gap-2">
                <SearchInput aria-label="Search" placeholder="Search members" groupClassName="w-60" />
            </div>
        }
        footer={<Pager page={1} pageSize={10} total={12} noun="member" onPageChange={() => {}} />}
    >
        <List>
            <ListItem>
                <ListItemLeading>
                    <EntityTile shape="round" name="Maya Lindqvist" />
                </ListItemLeading>
                <ListItemContent>
                    <ListItemTitle>Maya Lindqvist</ListItemTitle>
                    <ListItemDescription>maya@example.com</ListItemDescription>
                </ListItemContent>
                <ListItemTrailing>Owner</ListItemTrailing>
            </ListItem>
        </List>
    </ListCard>
);

export default Demo;
