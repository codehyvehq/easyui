# Alert

A note in a page or a card about something that needs reading.

## You provide

A lucide icon first, then what happened, then what to do. At most two actions.

## Do

- Use a `Toast` for the result of an action, and an alert for a state that lasts.

## Parts

- `Alert`: An inline callout inside a page or card: a note, a warning, an error to act on. Put a
  lucide icon first, then `AlertTitle`, `AlertDescription` and `AlertActions`.
- `AlertTitle`: One line saying what happened.
- `AlertDescription`: What it means and what to do, in a sentence or two.
- `AlertActions`: Buttons under the description. Keep it to one or two.
