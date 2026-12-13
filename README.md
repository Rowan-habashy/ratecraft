# RateCraft

RateCraft helps freelancers decide what to charge. It calculates a minimum hourly rate and a project price, compares them with a client's offer, and lets the freelancer test other offers. It runs entirely in the browser.

Development has just started: the application currently shows only its name. Planned work is listed in the [tasks](docs/engineering/tasks/README.md).

## Requirements

- Node.js 24, version 24.15 or later. [`.nvmrc`](.nvmrc) names the version used for development.
- npm, which is installed with Node.js.

## Structure

| Path           | Content                                                   |
| -------------- | --------------------------------------------------------- |
| `frontend/`    | The React application, its dependencies, tools, and tests |
| `docs/`        | Requirements, decisions, design, standards, and tasks     |
| `.claude/`     | Skills for planning, building, reviewing, and finalizing  |
| `transcripts/` | Transcripts of the AI sessions                            |

## Start

From this folder:

```bash
cd frontend
npm ci
npm run dev
```

Then open the address shown in the terminal.

## Commands

Run these in `frontend/`. From this folder, add `--prefix frontend`, for example `npm --prefix frontend run check`.

| Command              | Purpose                                                                                           |
| -------------------- | ------------------------------------------------------------------------------------------------- |
| `npm run dev`        | Start the development server                                                                      |
| `npm run check`      | Run all checks in order: formatting, linting, types, tests, and build. Stops at the first failure |
| `npm run format`     | Format the application files                                                                      |
| `npm run test`       | Run all tests once, with coverage                                                                 |
| `npm run test:watch` | Run tests again after each change                                                                 |
| `npm run build`      | Create the production build in `frontend/dist/`                                                   |
| `npm run preview`    | Open the production build locally                                                                 |

Run `npm run check` before every review.

## Hosting

RateCraft will be published as static files on Vercel; nothing is connected yet. The Vercel project needs these settings:

| Setting          | Value                                                    |
| ---------------- | -------------------------------------------------------- |
| Root Directory   | `frontend`                                               |
| Framework Preset | Vite                                                     |
| Install Command  | `npm ci`                                                 |
| Build Command    | `npm run build`                                          |
| Output Directory | `dist`                                                   |
| Node.js Version  | 24.x, which matches `engines` in `frontend/package.json` |

## Documentation

Start with the [documentation index](docs/README.md). It covers requirements, technical decisions, the design system, and engineering standards.
