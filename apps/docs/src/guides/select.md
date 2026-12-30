# Select

One choice out of a few that everyone knows, such as a role or a status.

## You provide

Items with short names, and a `placeholder` when nothing is chosen yet.

## Do

- Use `Combobox` past about ten options, and `RadioGroup` for two or three that need explaining.

## Parts

- `Select`: Root of a single-choice dropdown. Same API as Radix Select.
- `SelectContent`: The listbox panel. Defaults to `position="popper"`, matching the trigger's width.
- `SelectGroup`: Groups items under a `SelectLabel`.
- `SelectItem`: One option. The check shows on the chosen item.
- `SelectLabel`: A small heading above a `SelectGroup`'s items.
- `SelectLoadMore`: Infinite scroll at the end of the items: loads the next page as the list nears
  its end, with a spinner while it runs and Retry on `error`. Takes `LoadMore`'s props.
- `SelectLoading`: A status row in place of the items while they load from an API, or when there are
  none: a spinner and "Loading…" by default.
- `SelectScrollDownButton`: Scroll affordance shown when the list overflows downwards.
- `SelectScrollUpButton`: Scroll affordance shown when the list overflows upwards.
- `SelectSeparator`: A hairline between groups.
- `SelectTrigger`: The closed, field-shaped button. Sizes `sm` (28px), `md` (32px), `lg` (36px),
  `xl` (40px).
- `SelectValue`: Shows the chosen item's text, or `placeholder` when nothing is chosen.
