# RadioGroup

One choice out of a few, all of them in view.

## You provide

Two to five options. `RadioGroupCard` when each needs a line to explain it, with an `icon` or an
`aside` where it helps to tell them apart.

## Parts

- `RadioGroup`: A set of mutually exclusive options. Arrow keys move between them.
- `RadioGroupItem`: One round radio. Pair it with a `Label` through `id` / `htmlFor`.
- `RadioGroupCard`: A radio drawn as a selectable card with a title and an optional description. Use
  it for a few weighty choices, such as a plan or a region. Lay several out with
  `RadioGroup className="grid-cols-2"`.
