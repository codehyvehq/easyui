# NavigationMenu

The links of a public site, some of which open a panel.

## You provide

Four to six items. Give a panel's links a short description.

## Parts

- `NavigationMenu`: A row of site links where some items open a panel of sub-links, as in a
  marketing header. With `viewport` (default) panels share one animated surface; without it each
  panel floats under its own trigger.
- `NavigationMenuList`: The list of top-level items.
- `NavigationMenuItem`: One top-level item: a link, or a trigger plus content.
- `NavigationMenuContent`: The panel of sub-links under a trigger.
- `NavigationMenuTrigger`: A top-level item that opens a panel. Shows a chevron that turns when
  open.
- `NavigationMenuLink`: A link. Inside a panel it is a row with an optional icon and description.
- `NavigationMenuIndicator`: A small caret under the open trigger. Optional.
