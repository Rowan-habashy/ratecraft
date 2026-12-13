# T002 — Set up the GitHub repository and Vercel hosting

**Status:** Completed

## What

The reviewed base application exists only on one computer, without version history or a public address.

**Expected outcome:** the code is in one public GitHub repository, `main` is live on Vercel, and every pull request receives a preview.

**In scope**

- Check for an existing repository or Vercel project
- Check of all files for secrets and personal information
- First commit on `main`, public repository, and push
- Vercel project connected to the repository, with production and preview deployments
- README section with real addresses and the branch workflow

**Out of scope**

- GitHub Actions, custom domains, analytics, and serverless functions: not approved
- Further application features: later tasks

## Why

All later work is delivered through pull requests with previews. Publishing the smallest possible application first means that hosting problems are not mixed with application problems.

## How

1. Follow the one-time bootstrap guide of the `finalize-task` skill (`.claude/skills/finalize-task/references/bootstrap.md`). It applies [TDR-11](../../TDRs/TDR-11-static-hosting-with-github-and-vercel.md) step by step.
2. Confirm with the owner: GitHub account, repository name, Vercel account and project name, and the name and email address that commits will show publicly. Use an address that belongs to the GitHub account connected to Vercel. On Vercel's free plan, only commits by the owner of that Vercel account are deployed. GitHub's private no-reply address meets this and keeps a personal address out of the public history. Set the identity for this repository only, not for the whole computer.
3. Inspect every file that would be committed, including `transcripts/` and `docs/`, for credentials, email addresses, and home folder paths. The repository is public, so report each finding to the owner before committing. Git does not store empty folders: if `transcripts/` is still empty, ask the owner whether to add the transcripts first or later.
4. Create the first commit on `main`. This is the only direct commit to `main`.
5. Create the public repository, push, and compare the remote commit with the local one.
6. Connect Vercel with access to this repository only. Set the Root Directory to `frontend`, and use the other settings in [TDR-11](../../TDRs/TDR-11-static-hosting-with-github-and-vercel.md) and `main` for production. The owner signs in and grants access. Vercel's default Node.js version is newer than the approved one, so confirm in the build log that version 24 was used. Leave analytics and other optional features off.
7. Verify the production address. Then, on a task branch, add the real addresses and the branch workflow to the README, replacing the statement that nothing is connected yet. Open the first pull request and check its preview. Code review covers this pull request, and `finalize-task` merges it only after the owner approves.

## Documentation Impact

| Document | Classification | Reason |
| --- | --- | --- |
| [TDR-11](../../TDRs/TDR-11-static-hosting-with-github-and-vercel.md) | New Document Required | Hosting and repository were not recorded; created with approval |
| [System context](../system-design/system-context.md) | Update Required | States that the static host receives no inputs |
| [Quality gates](../engineering-standards/quality-gates.md) | Update Required | States that the Vercel build does not replace the local check |
| Project README | Update Required | Addresses and workflow, added by this task |

**Approved changes made:** On 2026-12-13: TDR-11 and OQ-25 added; system context and quality gates clarified. The exception for this task was added to the `groom-task` and `implement-task` skills. The README is still to be updated by this task. The Root Directory was added after the application moved to `frontend/` (OQ-30).

**Source revision:** Git history not available; reviewed on 2026-12-13, and compared again at grooming on the same day.

## References

- **Stories and criteria:** US-16 (nothing sent)
- **Requirements:** NFR-04, NFR-07
- **Decisions:** OQ-22, OQ-25, OQ-30, [TDR-11](../../TDRs/TDR-11-static-hosting-with-github-and-vercel.md)
- **Engineering Standards:** [Reliability and security](../engineering-standards/reliability-and-security.md), [Quality gates](../engineering-standards/quality-gates.md)
- **Related tasks:** [T001](T001-initialize-base-application.md)

## Dependencies

- [T001](T001-initialize-base-application.md): provides the application to publish. An `APPROVED` code review of T001 is enough, as the one approved exception
- The owner has a Vercel account connected to the same GitHub account, signs in to both, and confirms the account and project names before anything is created.

## Acceptance Criteria

- [x] **1.** Exactly one public repository exists in the confirmed account, and its `main` branch matches the local commit.
- [x] **2.** No committed file contains a credential, dependency folder, build output, or environment file, and the owner has approved any personal information that remains, including the commit name and email address.
- [x] **3.** The production address shows the base application from the latest commit on `main`, built from `frontend/` with Node.js 24.
- [x] **4.** A pull request receives a successful preview of its latest commit without manual steps.
- [x] **5.** Analytics, functions, and GitHub Actions are not enabled, and the production page requests files only from its own address.
- [x] **6.** The README contains the real repository and production addresses and the branch workflow, and local use still needs no account.
- [x] **7.** The [Definition of Done](../engineering-standards/quality-gates.md#definition-of-done) is met.

## Testing and Verification

| Criterion | Verification | Type |
| --- | --- | --- |
| 1 | Compare visibility and commit identifiers | Manual |
| 2 | Search all files before the commit, and inspect the remote file list and commit details afterwards | Manual |
| 3 | Compare the deployed commit, read the build log, and open the page. Repeat after the README pull request is merged | Manual |
| 4 | The README pull request | Manual |
| 5 | Inspect settings and browser network traffic | Manual |
| 6 | Read and follow it | Manual |
| 7 | The review checklist and all final checks are confirmed at finalization | Manual |

Follow the [testing standards](../engineering-standards/testing.md).

## Open Questions

**Blocking:** None.

**Non-blocking:** The account names, project names, and public commit identity are confirmed by the owner when this task starts, and so is whether transcripts are ready to include. They do not change the plan.

## Grooming Record

### 2026-12-13 — READY

- **Compared with:** current documents and files by content, because Git history is not available.
- **Main findings:**
  - *Confirmed:* T001 has an `APPROVED` re-review, so the approved exception applies. The full local check passes.
  - *Confirmed:* there is no local repository or Vercel link, and the signed-in GitHub account has no repository named RateCraft. Existing Vercel projects could not be checked, because that needs the owner's sign-in.
  - *Confirmed:* 105 files would be committed. None is a generated or environment file, and a search found no credentials, email addresses, or home folder paths.
  - *Confirmed:* the email address set for Git on this computer is a personal one and would become public.
  - *Confirmed:* `transcripts/` is empty, so the first commit would not contain it.
  - *Confirmed:* Vercel supports Node.js 24 but uses a newer version by default. The version range in `frontend/package.json` selects 24.
  - *Potential risk:* Vercel can refuse commits whose author is not the owner of the Vercel account.
- **How it was checked:** read-only GitHub commands, a trial file list in a temporary copy, and Vercel's documentation. Nothing was created.
- **Changes made:** steps 2, 3, 6, and 7, criteria 2 and 3, and their verification made precise. Scope is unchanged.
- **Decisions:** none needed for the plan. The owner's confirmations are listed under Open Questions.
- **Definition of Ready:** no check failed. Not applicable: P3 (no financial rule), TR6 (no input), and D1, D3 to D6 (no interface change).
- **Remaining:** the owner's confirmations at the start.

## Implementation Record

### 2026-12-13 — READY_FOR_REVIEW

**Started from:** Ready. No Git repository. The full local check passed.

**Summary:** the code is in one public GitHub repository, `main` is live on Vercel, and the first pull request received a preview.

**Files**

| File | Change | Responsibility |
| --- | --- | --- |
| `README.md` | Modified | Real addresses and branch workflow |
| `.nvmrc` | Restored | Node.js version; see below |

**Created outside this computer**

- Repository: https://github.com/Rowan-habashy/ratecraft, public. First commit on `main`: `d2f979e`, 106 files.
- Vercel project `ratecraft`, created by the owner and connected to the repository: https://ratecraft-one.vercel.app
- [Pull request 1](https://github.com/Rowan-habashy/ratecraft/pull/1) with the README change.

**Confirmed by the owner on 2026-12-13:** repository name, public visibility, commit name and email address, and that transcripts follow later.

**Decisions applied:** TDR-11, OQ-22, OQ-25, OQ-30

**Found on the way:** `.nvmrc` was missing from the project root. It had disappeared after the first review of T001, and the cause is unknown. It was restored unchanged with the owner's approval. The re-review of T001 and the grooming of this task had not noticed it.

**Approved deviations:** None.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | Compared visibility, names, and commits | One public repository; the first commit was the same on both sides | Passed |
| 2 | Searched all files before the commit; compared the remote file count and author | No credential, generated, or environment file, and no personal information in the files; commit identity approved by the owner | Passed |
| 3 | Deployment details, build log, and the page | Built from `d2f979e` in `frontend/` with Node.js 24.x; heading shown, no console messages; the same files as the local build. Repeat after the merge | Passed |
| 4 | Pull request 1 | Preview of `24a84c8` built without manual steps; page opened | Passed |
| 5 | Project settings, deployment page, repository workflows, and network requests | Web Analytics and Speed Insights not enabled; no functions; no workflows; production requested files only from its own address | Passed |
| 6 | Read the README and opened both addresses | Present and correct | Passed |
| 7 | Confirmed at finalization | — | Not Executed |

**Tests added or updated:** None; the application did not change.

**Commands run:** `npm run check` passed before the first commit and before the pull request.

**Manual checks:** production and preview pages in the built-in Chromium browser. The preview also loads Vercel's own review tool, as TDR-11 expects. Production does not.

**Vercel settings corrected:** the project first used Vercel's default install command and Node.js 26.x. With the owner's approval on 2026-12-13, they were changed to `npm ci` and 24.x, as TDR-11 requires. The preview of `b842228` confirms both: its log shows `npm ci`, and its settings show Node.js 24.x. Production uses them from the next merge.

**Not executed:** other browsers; they are checked from T003, when there is something to compare.

**Handoff checklist:** H1, H3, H5 to H9, H11, and H12 passed. Not applicable: H2 (no financial logic), H4 (no interface change), and H10 (no deviations).

**Limitations and follow-ups:** transcripts still have to be added, after a check for private information.

**For the reviewer:** the README, the Vercel settings, and the content of the first commit.

## Code Review Record

### 2026-12-13 — APPROVED

**Scope:** first review, of `main` at `d2f979e` and pull request 1 at `0038b23`, from a fresh clone of the public repository. The same session implemented this task, so this review is not fully independent.

**Files reviewed:** the README and task changes in the pull request; the names and content of all files in all five commits; the Vercel build settings; the live and preview pages.

**Findings**

#### CR-001 — The finalization guide looks for deployments where Vercel does not report them
- **Severity:** Low · **Blocking:** No · **Type:** Confirmed defect · **Category:** Documentation · **Status:** Open
- **Location:** `.claude/skills/finalize-task/references/git-and-deployment.md`, section 7
- **Problem and evidence:** The guide reads the repository's deployments through the GitHub interface. For this repository that list is empty, although Vercel deployed every commit. Vercel reports through the commit status and its comment on the pull request.
- **Impact:** Someone who follows only that step could conclude that nothing was deployed. `gh pr checks`, named in the same section, works.
- **Source:** None broken; the guide was written before the repository existed.
- **Recommended fix:** Name the commit status as the source for both preview and production.
- **Verify by:** Find the production deployment after the next merge with the corrected step.

#### CR-002 — Nothing prevents a direct commit to `main`
- **Severity:** Suggestion · **Blocking:** No · **Type:** Suggestion · **Category:** Reliability · **Status:** Open
- **Location:** GitHub repository settings
- **Problem and evidence:** The README says that `main` accepts no direct commits. This is an agreement only: the branch has no protection.
- **Impact:** A commit made on `main` by mistake would be published at once.
- **Recommended fix:** Protect `main` against direct and forced pushes. This is a repository setting, so it needs the owner's approval.
- **Verify by:** Read the protection settings.

**Acceptance criteria**

| Criterion | Method | Actual result | Status |
| --- | --- | --- | --- |
| 1 | GitHub settings and a fresh clone | Public, one repository, `main` at the recorded commit | Passed |
| 2 | Searched every version of every file | No credential, generated or environment file, email address, or home folder path. Commits show the approved identity | Passed |
| 3 | Compared live files with a build from the clone; build details from this session's implementation evidence | Identical; built from `frontend/` with Node.js 24.x | Passed |
| 4 | Pull request checks and preview page | Successful for the latest commit `0038b23`; heading shown | Passed |
| 5 | Workflows, network requests, and storage; analytics and functions from this session's implementation evidence | No workflows; the live page contacted only its own address and stored nothing | Passed |
| 6 | Followed the README in the clone | Addresses open; installation and all checks work without an account | Passed |
| 7 | Confirmed at finalization | — | Not Executed |

**Independent verification**

| Check or command | Result | Status |
| --- | --- | --- |
| `npm ci` and `npm run check` in the fresh clone | 0 vulnerabilities; 1 test passed; everything clean | Passed |
| Vercel build settings | Root Directory `frontend`, `npm ci`, Node.js 24.x, Vite | Passed |

**Approval checklist:** A1, A2, A4, A5, A11, and A13 to A16 passed. Not applicable: A3, A6 to A10, and A12, because the application did not change.

**Approved deviations:** None.

**Remaining risks and limitations:** which repositories Vercel can access was not checked; the owner manages it, and the same account also hosts other projects. Preview pages need a Vercel sign-in. Only the built-in Chromium browser was used.

**Next action:** `finalize-task`, with the owner's approval to merge pull request 1.

## Finalization Record

### 2026-12-13 — FINALIZED

**Review approval:** 2026-12-13, at `0038b23`. The merge added no other change.

**Acceptance criteria:** 1 to 6 Passed. 1, 3, and 5 were checked again after the merge; 2, 4, and 6 reuse evidence from the approved review. Criterion 7 Passed: the Definition of Done is confirmed below.

**Final verification:** in a fresh clone of `main`, `npm ci` reported 0 vulnerabilities and `npm run check` passed with 1 test.

**Pull request:** [1](https://github.com/Rowan-habashy/ratecraft/pull/1), merged by the owner on 2026-12-13 as `d535851`. The Code Review Record was not part of it and is added together with this entry.
**Preview:** https://ratecraft-git-docs-t002-hosting-784ccc-rowans-projects-7a8d847a.vercel.app, for `0038b23`; successful, and the heading was shown.
**Production:** https://ratecraft-one.vercel.app, deployed from `d535851` with `npm ci` and Node.js 24.x. The heading is shown without console errors, the page requests files only from its own address, and its files are identical to a build from a fresh clone of `main`.
**Definition of Done:** DOD-01, DOD-04 to DOD-16, and DOD-18 passed. Not applicable: DOD-02 (no financial logic), DOD-03 (no user journey), and DOD-17 (no story completed).
**Story status:** US-16 stays "Not implemented"; this task only prepares it.
**Follow-ups:** CR-001 (Low) and CR-002 (Suggestion) stay open. The AI session transcripts still have to be added, after a check for private information.
