import * as React from 'react';
import {
    Combobox,
    DatePicker,
    Field,
    FieldControl,
    FieldLabel,
    Input,
    MultiSelect,
    NumberInput,
    PasswordInput,
    SearchInput,
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    TimeInput,
} from '@codehyve/easyui';

const Demo = () => {
    const name = (label: string, control: React.ReactNode) => (
        <Field>
            <FieldLabel>{label}</FieldLabel>
            <FieldControl>{control}</FieldControl>
        </Field>
    );
    const states = (['sm', 'md', 'lg', 'xl'] as const).map((size, at) => (
        <Input
            key={size}
            size={size}
            aria-label={size}
            defaultValue={['Small, 28', 'Medium, 32', 'Large, 36', 'Extra large, 40'][at]}
        />
    ));
    return (
        <div className="flex flex-col gap-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {name('Text', <Input defaultValue="Harbor Studio" />)}
                {name('Password', <PasswordInput defaultValue="harbor-lantern" autoComplete="off" />)}
                {name('Search', <SearchInput placeholder="Search customers" />)}
                <Field>
                    <FieldLabel>Select</FieldLabel>
                    <Select defaultValue="admin">
                        <FieldControl>
                            <SelectTrigger className="w-full">
                                <SelectValue />
                            </SelectTrigger>
                        </FieldControl>
                        <SelectContent>
                            <SelectItem value="admin">Admin</SelectItem>
                            <SelectItem value="member">Member</SelectItem>
                        </SelectContent>
                    </Select>
                </Field>
                {name(
                    'Combobox',
                    <Combobox
                        defaultValue="no"
                        options={[
                            { value: 'no', label: 'Norway' },
                            { value: 'se', label: 'Sweden' },
                        ]}
                    />,
                )}
                {name(
                    'Several',
                    <MultiSelect
                        defaultValue={['web']}
                        options={[
                            { value: 'web', label: 'Web' },
                            { value: 'print', label: 'Print' },
                        ]}
                    />,
                )}
                {name('Date', <DatePicker defaultValue={new Date(2026, 2, 17)} />)}
                {name('Time', <TimeInput defaultValue="09:30" hourCycle={12} />)}
                {name('Number', <NumberInput defaultValue={12} min={1} groupClassName="w-full" />)}
            </div>
            <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-4">{states}</div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <Input aria-label="Placeholder" placeholder="Empty" />
                <Input aria-label="Wrong" aria-invalid defaultValue="Wrong" />
                <Input aria-label="Read only" readOnly value="Read only" />
                <Input aria-label="Off" disabled defaultValue="Off" />
            </div>
        </div>
    );
};

export default Demo;
