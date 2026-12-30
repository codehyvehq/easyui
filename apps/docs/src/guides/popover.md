# Popover

A small panel that belongs to a button: a filter, a few settings.

## You provide

One control or a few. It closes when someone looks elsewhere.

## Parts

- `Popover`: Root of a non-modal floating panel anchored to a trigger.
- `PopoverTrigger`: The element that toggles the popover. Use `asChild` to keep your own button.
- `PopoverAnchor`: Positions the popover against an element other than the trigger.
- `PopoverClose`: Closes the popover from inside its content.
- `PopoverContent`: The floating panel, portalled to the body. Defaults to 288px wide with p-3.
