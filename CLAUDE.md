@AGENTS.md

# athera-digital-website

Athera's company site, https://athera-digital.com (+ `www`). All copy lives in `src/lib/site.ts`.

## Stack
Next.js 16 (App Router, `output: "standalone"`) · React 19 · TypeScript · Tailwind CSS v4 · Node 24 (container) · no database.

## Commands (the only ones you need; all run in Docker)
| Task | Command |
|---|---|
| Install deps | `make setup` |
| Run locally | `make dev` (http://127.0.0.1:3000) |
| Lint | `make lint` |
| Smoke test (builds the image, every page → 200) | `make test` |
| Build image | `make build` |
| Run the image / stop | `make up` / `make down` |

## Folder map
- `src/app/` — routes; `kontak/actions.ts` = contact form server action
- `src/lib/` — `site.ts` (all copy), `products.ts`, `onboarding.ts` (Athera ERP lead intake), `rate-limit.ts`
- `deploy/website/` — VPS runtime: compose, install.sh
- `docs/` — PROGRESS, DECISIONS, ARCHITECTURE

## Project-specific rules
- Athera platform rules: `~/work/athera/CLAUDE.md` and `athera-infra/docs/DECISIONS.md`.
- Contact-form target comes only from env (`.env.example`); the repo is public, never hardcode it.
- Keep the intake call on `node:http`, not `fetch` (see the comment in `src/lib/onboarding.ts`).

## Environments
- Local: `make dev` · Staging: `staging` branch → VPS staging · Production: tag `v*` → VPS prod (manual approval)
