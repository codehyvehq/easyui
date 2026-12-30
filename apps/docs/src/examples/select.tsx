import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from '@codehyve/easyui';

const Demo = () => (
    <Select defaultOpen defaultValue="admin">
        <SelectTrigger aria-label="Role" className="w-56">
            <SelectValue placeholder="Choose a role" />
        </SelectTrigger>
        <SelectContent>
            <SelectGroup>
                <SelectLabel>Roles</SelectLabel>
                <SelectItem value="owner">Owner</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="member">Member</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
            </SelectGroup>
        </SelectContent>
    </Select>
);

export default Demo;
