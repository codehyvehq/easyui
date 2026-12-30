# Architecture

```text
packages/easyui/src
  components/ui         One control or element: Button, Dialog, DataTable
  components/patterns   Several of them for one job: AppShell, PlanCards
  components/charts     Charts in plain SVG
  hooks, lib            State, links, themes and class names
  styles                Tokens, motion, base and print
  adapters              One entry point for each router: @codehyve/easyui/inertia, @codehyve/easyui/next
  index.ts              Everything else the package exports
```

`ui` imports from `lib` and `hooks`. `patterns` may also import from `ui`. Nothing imports the other
way, and nothing in the package imports `index.ts`. Only `adapters` import a router.

The docs site has the same levels: Foundations, Components (`ui` and `charts`) and Patterns, and
then Blocks, whole pages made of them. A block is code to copy, so it lives in
`apps/docs/src/blocks` and the package never exports it.

```text
apps/docs/src
  app                   The site itself: home page, top bar, docs pages, block viewer
  examples, blocks      What the frames show
  guides                The text of each page
  catalog.ts, guides.ts What there is, in which order; the menus, search and llms.txt follow them
  preview.tsx           One example alone, for the frames and the visual tests
```

The cards of the overview pages show the pictures of the visual tests, so they need none of their
own. Frames load two at a time, when they come near the screen.

## Decisions

- **Radix for behavior, Tailwind for looks.** Focus, keys and ARIA come from Radix where it has the
  part.
- **Every color is a token.** Tailwind's own palette is off, so `bg-red-500` makes nothing. Dark
  changes the values, never the classes.
- **`tsc` builds the package.** One module for each source file keeps `'use client'` where it
  belongs and lets an app drop what it does not import. Imports are written with `.js`, as they are
  run. `src` is published too, so that an editor and a debugger open the real source.
- **Two style sheets.** `tailwind.css` lets an app with Tailwind share the tokens. `styles.css` is
  compiled for apps without it.
- **No router and no fonts inside.** Links are drawn with `AppLink`, never `<a>`, and an adapter
  gives it the link of a router. The routers are optional peers, so an app installs only its own.
  All adapters export the same names and types. An app loads Inter as it likes.
- **Ready for servers.** The first render never reads the clock, the storage, the window or a random
  number: use `useHydrated`. Numbers and dates are written with `useLocale`, never the locale of the
  machine.
- **`'use client'` only where it is needed:** in files with state, context, handlers or a Radix part
  other than `Slot`. A name is exported by one file only, or bundlers with Server Components refuse
  it.
- **The docs site is the test bed.** It uses the source in development and the built package in a
  build, so the visual tests also test what is published.
