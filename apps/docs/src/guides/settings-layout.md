# SettingsLayout

Settings pages: their menu in a column, the page beside it.

## You provide

A `SettingsMenu` as `nav`, and the cards of the page.

## Parts

- `SettingsLayout`: The frame for settings pages inside the content area: the settings menu in a
  column beside the page from `lg` up, and a scrolling row of links above it on narrower screens.
  The app's main sidebar stays as it is.
- `SettingsNav`: The settings menu. Below `lg` its groups run together as one scrolling row.
- `SettingsNavGroup`: A labelled group of settings links.
- `SettingsNavItem`: One settings link: an optional icon and a label. Goes through `LinkProvider`.
