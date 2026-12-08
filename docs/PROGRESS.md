# Progress — athera-digital-website

## Current
Containerised and wired to the Athera platform (athera-infra Phase 9): Dockerfile, Makefile contract, CI, deploy, VPS runtime.

## Open
- ~~Contact form target~~ ✅ 2026-12-08 v0.1.2 → Athera ERP lead (athera-infra action 28).
- ~~Dead `odoo.` link~~ ✅ 2026-12-08 v0.1.3 (PR #15, deploy run 48005802438, owner approved; 1st attempt: SSH to VPS timed out from the runner, rerun ok): `website-web-1` healthy on `sha256:ade3f6d9…e21e4a` (= pushed digest); live `/buka-odoo?slug=demo` → `303 https://demo.athera-digital.com/web/login`, `slug=evil.com/` → 400, home has no `odoo.athera-digital.com`. Insight link unchanged (owner).
