# Releasing

Nothing is published by itself. A maintainer starts each step under **Actions > Release** on `main`.

1. **Run the task `version`.** It turns the waiting changesets into a version and a changelog, and
   opens a pull request. Merge it.
2. **Run the task `publish` with `dry-run` on.** It runs every check and lists the files.
3. **Run it again with `dry-run` off.** The package goes to npm, and GitHub gets a release.

The first version, 0.1.0, is ready in `package.json`: start at step 2.

`next` as the npm tag publishes without making it the version people get by default.

## Set up once

1. Add the address of the repository to `packages/easyuikit/package.json`. npm checks it against the
   workflow, and refuses to publish without it.

   ```json
   "repository": {
     "type": "git",
     "url": "git+https://github.com/<owner>/<name>.git",
     "directory": "packages/easyuikit"
   }
   ```

2. On GitHub, create the environment `npm` under **Settings > Environments**. Add reviewers to have
   each release approved.
3. For the first version, add an npm access token to that environment as the secret `NPM_TOKEN`.
4. After the first version, add this repository and `release.yml` as a **trusted publisher** in the
   settings of the package on npm, and delete the token.
5. Allow GitHub Actions to create pull requests under **Settings > Actions > General**.
6. Turn on **private vulnerability reporting** under **Settings > Security**.
