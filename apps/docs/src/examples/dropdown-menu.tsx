import {
    Button,
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuShortcut,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from '@codehyve/easyui';
import { ChevronDownIcon, CopyIcon, PencilIcon, TrashIcon, UsersIcon } from 'lucide-react';

const Demo = () => (
    <DropdownMenu defaultOpen modal={false}>
        <DropdownMenuTrigger asChild>
            <Button variant="outline">
                Actions
                <ChevronDownIcon aria-hidden strokeWidth={1.75} />
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-56">
            <DropdownMenuLabel>Workspace</DropdownMenuLabel>
            <DropdownMenuItem>
                <PencilIcon strokeWidth={1.75} />
                Rename…<DropdownMenuShortcut>R</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem>
                <CopyIcon strokeWidth={1.75} />
                Copy link<DropdownMenuShortcut>⌘L</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSub>
                <DropdownMenuSubTrigger>
                    <UsersIcon strokeWidth={1.75} />
                    Move to team
                </DropdownMenuSubTrigger>
                <DropdownMenuSubContent>
                    <DropdownMenuItem>Design</DropdownMenuItem>
                    <DropdownMenuItem>Support</DropdownMenuItem>
                </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked>Show archived</DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem variant="destructive">
                <TrashIcon strokeWidth={1.75} />
                Delete…
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
);

export default Demo;
