# SideDrawer

A record beside the list it came from, with the way to the next one.

## You provide

`hero` with the figure that matters, sections of facts, and the record's `actions`.

## Do

- The list behind keeps its place, its filters and its page.

## Parts

- `SideDrawer`: A record's details in a panel that slides in from the right and floats off the
  window's edges: a toolbar (close, previous and next, the record's actions), a hero, optional tabs,
  and a body that scrolls on its own. Arrow up / down step through records while the toolbar has
  focus.
- `SideDrawerSection`: One block of a drawer's body under a small caption.
