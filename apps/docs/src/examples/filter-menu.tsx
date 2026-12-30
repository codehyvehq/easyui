import { Combobox, FilterMenu, FilterPart, SearchInput } from '@codehyve/easyui';

const Demo = () => (
    <div className="@container">
        <div className="flex items-center gap-2">
            <SearchInput aria-label="Search customers" placeholder="Search customers" groupClassName="w-64" />
            <FilterMenu count={2}>
                <FilterPart label="Status">
                    <Combobox
                        aria-label="Status"
                        defaultValue="active"
                        options={[
                            { value: 'active', label: 'Active' },
                            { value: 'suspended', label: 'Suspended' },
                        ]}
                    />
                </FilterPart>
                <FilterPart label="Plan">
                    <Combobox
                        aria-label="Plan"
                        defaultValue="pro"
                        options={[
                            { value: 'pro', label: 'Pro' },
                            { value: 'starter', label: 'Starter' },
                        ]}
                    />
                </FilterPart>
            </FilterMenu>
        </div>
    </div>
);

export default Demo;
