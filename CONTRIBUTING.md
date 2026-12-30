# Contributing

Thank you for helping. For anything larger than a fix, open an issue first, so nobody builds
something that does not fit.

## Set up

```sh
pnpm install
pnpm dev
```

## Make a change

1. Branch from `main`.
2. Write a failing test for behavior you add or fix, then make it pass. See
   [Testing](docs/testing.md).
3. Follow [Writing a component](docs/components.md).
4. Run `pnpm generate` when you changed props or the catalog.
5. Run `pnpm changeset` when the package changes for the people who use it, and describe the change
   in their words. Docs, tests and tooling need none.
6. Run `pnpm ci:checks`.
7. Run `pnpm test:visual` when a look could have changed. If you changed one on purpose, run
   `pnpm --filter docs test:visual:update` and look at every new picture before you commit it.

## Open a pull request

- One subject for each pull request, with a short title that says what changes.
- Show a picture of each visible change, in light and dark.
- A maintainer reviews it. Checks have to pass before it is merged.

By contributing you agree that your work is published under the [MIT license](LICENSE), and to the
[code of conduct](CODE_OF_CONDUCT.md).
