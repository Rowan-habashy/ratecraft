# TDR-11 — Static hosting with GitHub and Vercel

[← TDR index](README.md)

**Status:** Accepted 2026-12-13 · **Requirements:** NFR-04, NFR-05, NFR-07 · **Decisions:** OQ-22, OQ-25, OQ-30

**Context and problem.** RateCraft is a set of static files. It needs version history, a reviewable path for every change, and a public address where the result can be used and checked. Hosting must not weaken the promise that financial data stays on the device.

| Alternative | For | Against |
| --- | --- | --- |
| **GitHub with Vercel** | Every pull request gets its own preview; builds Vite projects directly; no server to manage | Depends on two outside services |
| GitHub with GitHub Pages | One service | No preview for each pull request; publishing a build usually needs GitHub Actions, which is not approved (OQ-22) |
| GitHub with Netlify | Comparable previews | No advantage here over the chosen service |
| Local use only | No outside service | Nothing to share, and no check of the real build |

**Decision and rationale.** Keep the code in one **public** GitHub repository. `main` is the production branch, and each task has one short-lived branch and a pull request into `main`. Vercel builds every pull request as a preview and `main` as production. It serves files only: no functions, databases, analytics, or other Vercel features are used.

The application is in `frontend/`, so the Vercel project uses these settings:

| Setting | Value |
| --- | --- |
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Install and build commands | `npm ci` and `npm run build` |
| Output Directory | `dist`, inside the Root Directory |
| Node.js Version | 24.x, matching `engines` in `frontend/package.json`. Vercel does not read the root `.nvmrc` |

One setting is in `frontend/vercel.json`, approved on 2026-12-14: browsers keep the files in `assets/` for a year. The build names these files after their content, so a new version always has new names. Other files, such as `index.html`, are still checked on every visit. Without this setting, every block of a [PDF export](../engineering/system-design/pdf-export.md) waits for the network.

The Vercel build is a deployment, not a quality gate. The one local check (OQ-22) still decides whether a change is ready.

| Repository visibility | For | Against |
| --- | --- | --- |
| **Public** | Anyone can review it without an invitation | Code, documents, AI transcripts, and all history are visible to everyone, and copies can remain if it later becomes private |
| Private | Limited to invited people | Every reviewer needs an invitation |

**Trade-offs.** Simple publishing and real previews, in exchange for accounts with two providers and nothing in the repository being confidential.

| Risk | Mitigation |
| --- | --- |
| A secret or personal detail becomes public | Every file, including `transcripts/`, is checked before it is committed. The application needs no secrets |
| The host records visits | It receives ordinary request data, such as an IP address, and never inputs or results, because nothing is sent (AC-16.1) |
| Preview pages can load the host's own review tools | Privacy is checked on the production address or a local production build |
| A build behaves differently from the local one | Same Node.js version and lockfile in both places |
| The service becomes unavailable or unsuitable | The build is plain static files and can be served anywhere |

**Consequences and limitations.** The application still runs locally without any account (NFR-07). Custom domains, GitHub Actions, and other platform features need separate approval. Account names and addresses are recorded in the project README when they exist.
