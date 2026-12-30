# Timeline

What happened to a record, the newest first.

## You provide

Who did what, and when. An icon or a tile for the kind of event.

## Parts

- `Timeline`: An activity feed: events in order, joined by a thin rail. Newest first is the usual
  order.
- `TimelineItem`: One event. The rail runs from its indicator down to the next item's.
- `TimelineIndicator`: The marker on the rail. Pass an icon or an avatar as children; with none it
  shows a dot.
- `TimelineContent`: The text column beside the indicator.
- `TimelineTitle`: What happened, in one line. Bold the actor or object with
  `<span className="font-medium text-ink">`.
- `TimelineDescription`: Optional detail under the title: a quote, a diff, a reason.
- `TimelineTime`: When it happened. Pass `dateTime` with the ISO value; show a relative or short
  date.
