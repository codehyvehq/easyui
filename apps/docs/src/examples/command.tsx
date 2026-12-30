import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandShortcut,
} from '@codehyve/easyui';
import { PlusIcon, ReceiptTextIcon, SettingsIcon, UserPlusIcon } from 'lucide-react';

const Demo = () => (
    <Command className="max-w-md rounded-panel border border-line shadow-popover">
        <CommandInput placeholder="Search or run a command" />
        <CommandList>
            <CommandEmpty>Nothing found.</CommandEmpty>
            <CommandGroup heading="Actions">
                <CommandItem>
                    <PlusIcon strokeWidth={1.75} />
                    Create workspace<CommandShortcut>C</CommandShortcut>
                </CommandItem>
                <CommandItem>
                    <UserPlusIcon strokeWidth={1.75} />
                    Invite a member
                </CommandItem>
            </CommandGroup>
            <CommandGroup heading="Go to">
                <CommandItem>
                    <ReceiptTextIcon strokeWidth={1.75} />
                    Invoices
                </CommandItem>
                <CommandItem>
                    <SettingsIcon strokeWidth={1.75} />
                    Settings
                </CommandItem>
            </CommandGroup>
        </CommandList>
    </Command>
);

export default Demo;
