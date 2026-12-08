# Progress — athera-digital-website

## Current
Containerised and wired to the Athera platform (athera-infra Phase 9): Dockerfile, Makefile contract, CI, deploy, VPS runtime.

## Open
- 🔄 2026-12-08 **Claymorphism + new logo** (branch `feat/claymorphism-brand`): navy clay theme from the logo palette, `.btn-clay`/`.btn-soft` buttons (lift, press, sheen), clay cards/tiles/FAQ/inputs, floating clay orbs, gradient hero accent, logo images + favicon/icon/apple-icon. Dockerfile now copies `public/`. Check: `make lint` clean, `make test` all routes 200 incl. `/icon.png`, `/brand/*.webp`; screenshots desktop+mobile reviewed. Next: owner merges PR, tag `v0.2.0`. Then analytics (audit), insight, Odoo logo — one product per session.
- ~~Contact form target~~ ✅ 2026-12-08 v0.1.2 → Athera ERP lead (athera-infra action 28).
- ~~Dead `odoo.` link~~ ✅ 2026-12-08 v0.1.3 (PR #15, deploy run 48005802438, owner approved; 1st attempt: SSH to VPS timed out from the runner, rerun ok): `website-web-1` healthy on `sha256:ade3f6d9…e21e4a` (= pushed digest); live `/buka-odoo?slug=demo` → `303 https://demo.athera-digital.com/web/login`, `slug=evil.com/` → 400, home has no `odoo.athera-digital.com`. Insight link unchanged (owner).
