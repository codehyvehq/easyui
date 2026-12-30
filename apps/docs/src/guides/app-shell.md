# AppShell

The frame of every signed-in page: the rail, the bar and the page in a raised panel.

## You provide

A `NavRail`, an `AppHeader`, a `banner` when there is one, and the page. Only the page scrolls.

## Parts

- `AppShell`: The frame every signed-in screen sits in: a rail, a top bar and the content column.
  The content is held to the viewport so the top bar stays put and only the page scrolls; it keeps a
  reading width (`max-w-5xl`), or the page width in settings. Takes `SidebarProvider`'s props
  (`open`, `onOpenChange`, `persist`, …) to control the rail.
- `AppShellSkeleton`: The shell's shape while the first screen loads: the rail (its header, Search
  and a few rows), the inset panel with its top bar, and a page heading and block. It needs no
  provider, so a router can show it before the shell's data is ready. On phones the rail is hidden,
  as in the shell.
