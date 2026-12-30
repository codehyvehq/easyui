# Easy UI Kit

A React component library in a Turborepo. The package is `packages/easyuikit`; `apps/docs` shows and
tests it. Everything here is public: no secrets, real people or private names, also not in examples.

## Commands

| Command            | Runs                                              |
| ------------------ | ------------------------------------------------- |
| `pnpm dev`         | The docs site on the source                       |
| `pnpm test`        | Component tests                                   |
| `pnpm test:visual` | Every example against its picture (macOS, 1 min)  |
| `pnpm generate`    | Props in the docs and the component list          |
| `pnpm ci:checks`   | Format, lint, types, tests, build, package checks |

One package: `pnpm --filter easyuikit test`. One test: add `-t 'part of its name'`. One example:
`pnpm --filter docs test:visual -g ' button looks'`, after `pnpm build`.

## Rules

- Read [Writing a component](docs/components.md) before you touch one, and
  [Architecture](docs/architecture.md) before you add a folder or a dependency.
- Write the failing test first.
- Draw links with `AppLink`, never `<a>`. Never read the clock, the storage or the window in the
  first render: servers draw it too.
- Use tokens only. `bg-red-500` makes no CSS here; `bg-danger` does.
- Never edit `apps/docs/src/generated` or `skills/easyuikit/references` by hand: run
  `pnpm generate`.
- Never update baseline pictures to make a test pass. Update them when the look changed on purpose,
  and look at each one.
- A change that users of the package notice needs a changeset in `.changeset`.
- Commit, push or publish only when asked. Publishing happens on GitHub, never from here.

## Skills

In `.agents/skills`, linked from `.claude/skills`: `adding-a-component`, `checking-pixels`,
`releasing`. The skill in `skills/easyuikit` is for people who build with the kit; keep it true when
the way to use the kit changes.
