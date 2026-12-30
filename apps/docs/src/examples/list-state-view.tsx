import { ListCard, ListStateView } from '@codehyve/easyui';

const Demo = () => (
    <ListCard aria-label="Members">
        <ListStateView
            state="no-match"
            emptyTitle="No members yet"
            noMatchTitle="No member matches"
            noMatchDescription="Try another name, or clear the filters."
            onClearFilters={() => {}}
        />
    </ListCard>
);

export default Demo;
