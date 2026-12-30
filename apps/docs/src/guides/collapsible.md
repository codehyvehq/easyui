# Collapsible

Shows and hides one part, such as the advanced settings of a form.

## You provide

A `Button` as the trigger, and what it opens.

## Parts

- `Collapsible`: Shows and hides one region. Unstyled; for a list of sections use Accordion.
- `CollapsibleTrigger`: The control that toggles the region. Use `asChild` to make a Button the
  trigger.
- `CollapsibleContent`: The region. Height animates open and closed; reduced motion skips it.
