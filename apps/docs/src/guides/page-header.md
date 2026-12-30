# PageHeader

The head of every page: a tile, the title with its status, one line under it, and the actions at the
right.

## You provide

A main page has a `description`; a record has `meta`, its address or number.

## Do

- The tile is `2xl`, as tall as the title and the line under it.

## Don't

- Make it stick to the top.

## Parts

- `PageHeader`: The heading block a screen opens with: a page title, an optional one-line
  description under it, and the screen's actions at the end of the row. No rule. A module page adds
  its tab row; a record page adds a back link, its status, a line of key facts, tabs and sub-views.
- `PageTabs`: A page's tab row of links, each tab its own page: a module's tabs, a record's
  sections, or with `kind="views"` a section's sub-views. Icons and waiting counts show when the
  items have them; the row scrolls sideways when it runs out of room. Nothing is drawn for fewer
  than two items.
