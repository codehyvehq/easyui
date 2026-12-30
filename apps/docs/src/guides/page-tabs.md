# PageTabs

The tabs of a section of the app, each its own page. Goes over or under the `PageHeader`.

## You provide

`items` as in the navigation, and the `currentUrl`.

## Parts

- `PageTabs`: A page's tab row of links, each tab its own page: a module's tabs, a record's
  sections, or with `kind="views"` a section's sub-views. Icons and waiting counts show when the
  items have them; the row scrolls sideways when it runs out of room. Nothing is drawn for fewer
  than two items.
- `PageHeader`: The heading block a screen opens with: a page title, an optional one-line
  description under it, and the screen's actions at the end of the row. No rule. A module page adds
  its tab row; a record page adds a back link, its status, a line of key facts, tabs and sub-views.
