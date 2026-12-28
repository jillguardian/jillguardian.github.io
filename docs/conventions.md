# Conventions

How changes get into `main`. The rules marked **enforced** are set on the repository, so GitHub blocks a merge that breaks them. The others are habits.

## Pull requests

- **Every change goes through a pull request.** Nobody pushes to `main` directly. (Enforced.)
- **Every pull request references an issue** in its body: `Closes #N` when it finishes the issue, `Refs #N` when it is one part of it. Create the issue first if there is none. Dependabot pull requests are the exception. Never put the reference in the title or a commit subject.
- **Branch names** are `<type>/<issue-number>-<short-description>`, with the type in lowercase, for example `feat/32-seo-tags`.
- **Use the pull request template.** Fill every section; write "N/A" where nothing applies, and tick a box only for what was done.
- **Show screenshots for visual changes.** Review and fix first, then capture the before and after images once from the final commit. If nothing changes on screen, write "No visual change".

## Commits

- Format: `Prefix: Short imperative summary`, for example `Fix: Grid column overflow`.
- Prefixes: `Feat` (new features and improvements to existing ones), `Fix`, `Refactor`, `Docs`, `Test`, `Upgrade`, `Chore`.
- Do not repeat the prefix verb in the summary (`Upgrade: React to 19`, not `Upgrade: Upgrade React`).
- Pull request titles follow the same format, because squash merging turns the title into the commit on `main`.

## Merging

- **Squash merge only.** (Enforced.) `main` keeps a linear history, so there are no merge commits, and `main` cannot be force-pushed or deleted. (Enforced.)
- **Rebase, do not merge `main` into a branch.** Rebasing a branch that is already pushed needs `git push --force-with-lease`, never `--force`.
- **Required checks must pass, on a branch that is up to date with `main`.** (Enforced.) The required checks are `deploy` (the site builds), `check` (Prettier) and `link-checker`.
- **Every conversation on the pull request is resolved** before merging. (Enforced.)
- **Every pull request gets a review**, and no approval click is needed. (Habit.) Findings are posted as inline comments with one summary table, each fixed or answered, and then resolved.
- **Delete the branch after merging.**

## Other checks

These run on every pull request but do not block a merge: accessibility (`accessibility`), unit tests (`test`) and CodeQL. Treat a failure as a reason to fix before merging, not as noise.

## Where to look next

- Running and changing the site: [README](../README.md) and [maintenance notes](maintenance.md).
- How the site is built: [architecture](architecture.md).
