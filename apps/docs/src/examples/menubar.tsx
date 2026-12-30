import {
    Menubar,
    MenubarContent,
    MenubarItem,
    MenubarMenu,
    MenubarSeparator,
    MenubarShortcut,
    MenubarTrigger,
} from '@codehyve/easyui';

const Demo = () => (
    <Menubar defaultValue="edit" className="w-fit">
        <MenubarMenu value="file">
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent>
                <MenubarItem>New</MenubarItem>
                <MenubarItem>Export…</MenubarItem>
            </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="edit">
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent>
                <MenubarItem>
                    Undo<MenubarShortcut>⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarItem>
                    Redo<MenubarShortcut>⇧⌘Z</MenubarShortcut>
                </MenubarItem>
                <MenubarSeparator />
                <MenubarItem>
                    Find…<MenubarShortcut>⌘F</MenubarShortcut>
                </MenubarItem>
            </MenubarContent>
        </MenubarMenu>
        <MenubarMenu value="view">
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent>
                <MenubarItem>Full screen</MenubarItem>
            </MenubarContent>
        </MenubarMenu>
    </Menubar>
);

export default Demo;
