# Sidebar

The parts a navigation column is made of. `NavRail` puts them together for you.

## You provide

Groups in the order of the work, each row with an icon and one or two words.

## Parts

- `Sidebar`: The navigation column. On phones it becomes a sheet opened by `SidebarTrigger`.
- `SidebarContent`: The scrolling middle that holds the groups.
- `SidebarFooter`: Bottom of the sidebar: account menu, help, plan usage.
- `SidebarGroup`: A section of related links.
- `SidebarGroupAction`: A small icon button beside a group label, e.g. "New project".
- `SidebarGroupContent`: Wraps a group's menu.
- `SidebarGroupLabel`: The quiet heading of a group. Hidden in icon mode.
- `SidebarHeader`: Top of the sidebar: workspace switcher, logo or search.
- `SidebarInset`: The page area beside the sidebar. With `variant="inset"` it becomes a raised card
  on the canvas.
- `SidebarMenu`: A list of navigation items.
- `SidebarMenuAction`: A trailing icon button on a menu item, e.g. a ⋯ menu. `showOnHover` hides it
  until hover.
- `SidebarMenuBadge`: A count at the end of a menu item, e.g. unread items.
- `SidebarMenuButton`: A navigation link or button. Put a lucide icon first and the label in a
  `<span>`.
- `SidebarMenuItem`: One item in a `SidebarMenu`.
- `SidebarMenuSkeleton`: A placeholder row while menu items load.
- `SidebarMenuSub`: A nested list under a menu item. Hidden in icon mode.
- `SidebarMenuSubButton`: A nested link. Renders an `<a>`; use `asChild` for a router link.
- `SidebarMenuSubItem`: One item in a `SidebarMenuSub`.
- `SidebarProvider`: Owns the sidebar's open state and the app shell layout. Wrap the whole shell:
  `<SidebarProvider><Sidebar /><SidebarInset /></SidebarProvider>`. ⌘B / Ctrl+B toggles it.
- `SidebarRail`: A thin hit area on the sidebar's edge that toggles it. Mouse affordance only.
- `SidebarSeparator`: A hairline between sidebar sections. Use sparingly.
- `SidebarTrigger`: The button that collapses and expands the sidebar (opens the sheet on phones).
