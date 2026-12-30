# Button

Starts an action. One `default` button per view; everything beside it is `outline` or `ghost`.

## You provide

A verb and its object ("Create invoice"), an icon before the words when the button sits beside a
title, `loading` while the request runs. With `asChild`, one link as the child.

## Do

- Use `destructive` only for the button that does the damage, inside the question that asks about
  it.
- Icon-only buttons need an `aria-label` and a `Tooltip`.

## Don't

- Put two `default` buttons side by side, or use `brand` where `default` would do.
