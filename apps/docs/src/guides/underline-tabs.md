# UnderlineTabs

The tabs of a record, with counts, over a line as wide as the page.

## You provide

A count only where the number helps to decide whether to open it.

## Parts

- `UnderlineTabs`: Root of an underline tab set: views that share one place on the page.
- `UnderlineTabsList`: The tab row. A hairline runs under it and a bar slides to the active tab.
  `variant="plate"` adds a grey plate behind the active tab that slides with the bar, sitting clear
  of it; use it for record pages and side panels.
- `UnderlineTabsTrigger`: One tab in an `UnderlineTabsList`.
- `UnderlineTabsContent`: The panel for one tab.
- `UnderlineTabsCount`: A count after a tab label, e.g. the number of open tasks.
- `UnderlineNav`: The link version: a `<nav>` where each tab is its own page. The bar follows the
  link with `aria-current="page"`. Same `variant`s as `UnderlineTabsList`. Give it an `aria-label`.
- `UnderlineNavLink`: One link in an `UnderlineNav`. Pass `active` for the current page.
