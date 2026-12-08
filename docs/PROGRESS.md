# Progress — athera-digital-website

## Current
Containerised and wired to the Athera platform (athera-infra Phase 9): Dockerfile, Makefile contract, CI, deploy, VPS runtime.

## Open
- ~~Contact form target~~ ✅ 2026-12-08 v0.1.2 → Athera ERP lead (athera-infra action 28).
- ~~Dead `odoo.` link~~ 2026-12-08 (branch `fix/odoo-shortcut`): "Buka Odoo" is now a slug form → `/buka-odoo?slug=<slug>` → 303 `https://<slug>.athera-digital.com/web/login`; invalid slug → 400. Check: `make lint` ok, `make test` all routes 200 + redirect 303 demo + 400 for `evil.com/`. Needs a tag + deploy after merge. Insight link is live (lands on the "open from Odoo" login page; owner keeps it).
