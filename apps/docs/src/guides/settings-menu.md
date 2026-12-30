# SettingsMenu

The menu beside settings pages. On a narrow screen it is one row that scrolls.

## You provide

Groups of links, and the `currentPath`. Pass it to `SettingsLayout`.

## Parts

- `SettingsMenu`: A settings menu drawn from menu groups: a `SettingsNav` with the current page's
  row active, its links through `LinkProvider`. Pass it as `SettingsLayout`'s `nav`.
- `SettingsNav`: The settings menu. Below `lg` its groups run together as one scrolling row.
