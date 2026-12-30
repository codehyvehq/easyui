# Tooltip

The name of an icon button, or the whole of a text that was cut.

## You provide

A few words, and the shortcut if there is one. Nothing that can be pressed.

## Parts

- `Tooltip`: Root of one tooltip. Wraps itself in a provider, so it works anywhere.
- `TooltipTrigger`: The element that shows the tooltip on hover and keyboard focus. Usually
  `asChild`.
- `TooltipContent`: The bubble: a short, non-interactive label. Put anything clickable in a popover
  instead.
- `TooltipProvider`: Shares open delays across tooltips. Mount one near the app root so moving
  between triggers skips the delay; `Tooltip` also works without it.
