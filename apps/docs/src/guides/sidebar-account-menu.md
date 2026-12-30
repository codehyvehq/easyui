# SidebarAccountMenu

The menu at the top of the rail: which workspace this is, the way to another one, and Sign out.

## You provide

The person, `onSignOut`, and rows of the area as children.

## Parts

- `SidebarAccountMenu`: The menu at the top of a rail: a trigger naming the area, then the person,
  the area's own rows, and Sign out. It opens beside the rail when the rail is collapsed to icons.
- `AccountMenuLink`: One link row of an account menu, through `LinkProvider`.
- `AccountSubmenu`: A row that opens a submenu of links, such as Developer; nothing when it has no
  links.
- `SwitcherSubmenu`: A submenu that switches between workspaces (or any set of places): each with
  its initials, the current one ticked, then an optional create row.
