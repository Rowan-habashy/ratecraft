# One-Time Repository and Deployment Bootstrap

This happens **once**, and is not part of normal finalization. It creates things outside this computer, so every choice below needs the user's approval.

## Check first

Never create a duplicate. Look for:

- A local repository and its remotes
- An existing GitHub repository for this project in the approved account
- An existing Vercel project connected to it

If all three exist, this file is not needed. If some exist, continue only with what is missing. If an existing one is unclear, ask whether it is the right one.

## Before starting

- The base application exists, was implemented through an approved setup task, and passed code review.
- The choice of GitHub and Vercel is recorded in an approved decision. If it is missing from `docs/TDRs/`, send it to `task-planning` first.
- The user has approved each of these:

| Decision | Explain |
| --- | --- |
| GitHub account or organization, and repository name | Who owns it |
| Public or private | Public exposes all documents, transcripts, and history to everyone, and copies can remain even if it becomes private later |
| Vercel account or team, and project name | Who owns it, and that its plan allows this use |
| Deployment settings | Production branch `main`, Root Directory `frontend`, Vite, build command, output folder, and Node version |
| What the first commit contains | Including `transcripts/` |

## Steps

1. Run the full local check in `frontend/` on the base application.
2. Initialize Git if necessary, with `main` as the first branch.
3. Create or check `.gitignore`: dependencies, build output, coverage, caches, `.env*` except an example without secrets, `.vercel/`, and system files. Do not ignore `transcripts/`, `docs/`, or the lockfile. `.claude/skills/` is shared, and `.claude/settings.local.json` is personal.
4. Inspect all files for secrets and personal information, as in [staging safely](git-and-deployment.md#3-staging-safely). Check which name and email Git will put in the commits, and tell the user, because they become part of the history.
5. Create the first commit on `main`: `chore(setup): initialize React application`. This is the only direct commit to `main`.
6. Create or connect the approved repository with the approved visibility, and push `main`.
7. Connect it to the approved Vercel account. This usually needs the user to sign in and grant access to the repository. Let them do that, and recommend access to only this repository.
8. Confirm the settings in [TDR-11](../../../../docs/TDRs/TDR-11-static-hosting-with-github-and-vercel.md): the Root Directory is `frontend`, the build command and output folder match the project, and the Node version matches the local one. Leave analytics and similar tracking off, because the application promises that financial data stays on the device.
9. Confirm that the first production deployment succeeded for that commit, and make a smoke check.
10. Confirm that preview deployments are active for pull requests. The first normal task proves it.
11. Document the real repository and production addresses and this workflow in the project README, through the normal pull request process.

Suggest protecting `main` against direct and forced pushes. It is a repository setting, so it needs approval.

Do not add GitHub Actions or other automation. The approved decision is one local check (OQ-22), and the Vercel build is a deployment, not a replacement for it.

## Finish

Report what was created, with verified addresses, what was skipped because it existed, and what is still missing. The setup task then completes through the normal steps after a merge, with the pull request checks marked Not Applicable.
