---
name: releasing
description:
  Prepare a release of the @codehyve/easyui package or explain how to publish one. Use when asked to
  release, publish, version or write a changeset.
---

# Releasing

Publishing is done by a maintainer with the Release workflow on GitHub. Never run `npm publish`,
`pnpm publish` or `changeset publish` here.

1. Read `docs/releasing.md`.
2. Check that each change since the last release that users notice has a changeset in `.changeset`,
   with the right size: before 1.0, `minor` for what breaks or is new, `patch` for the rest.
3. Run `pnpm ci:checks` and `pnpm test:visual`.
4. Say what is ready, and which task to start under Actions > Release.
