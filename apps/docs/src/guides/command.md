# Command

A list of actions that can be searched. In `CommandDialog` it is the palette behind ⌘K.

## You provide

Groups and items. `NavCommandPalette` draws one from the navigation.

## Do

- Everything in it is also somewhere a mouse can find.

## Parts

- `Command`: A searchable list of actions or options: the base of the command palette, combobox and
  multi-select. It filters its `CommandItem`s by the query, moves the highlight with the arrow keys,
  Home and End, and runs the highlighted item on Enter.
- `CommandDialog`: The command palette: a `Command` in a centred dialog, usually opened with ⌘K.
- `CommandEmpty`: Shown when no item matches the query. One short line.
- `CommandGroup`: A titled set of items. It hides itself when none of its items match the query.
- `CommandInput`: The search field at the top. It drives the filter and owns keyboard focus.
- `CommandItem`: One action or option. It highlights on hover and arrow keys, and runs on click or
  Enter.
- `CommandList`: The scrolling listbox that holds groups and items.
- `CommandLoading`: A loading row, for results that arrive after the query.
- `CommandSeparator`: A hairline between groups. Hidden while a query is typed.
- `CommandShortcut`: A keyboard hint at the end of an item, e.g. "⌘K".
