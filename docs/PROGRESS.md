# Progress — athera-digital-website

## Current
Containerised and wired to the Athera platform (athera-infra Phase 9): Dockerfile, Makefile contract, CI, deploy, VPS runtime.

## Open
- 🔧 2026-12-08 **Product 04: ATHERA Analytics** (audit-analytics, analytics.athera-digital.com) on branch `feat/analytics-product`, not committed yet: entry in `src/lib/products.ts` (facts from audit repo docs: 23 tests, 353 engine tests, SHA-256, insert-only raw rows), /produk + home copy "empat produk", comparison column, grids 2-col, contact interest + "Buka Analytics" shortcut, smoke test covers `/produk/analytics`. Verified: make lint exit 0, make test all 200. Next: owner review → commit/PR → tag deploy.
- ✅ 2026-12-08 **Claymorphism + new logo** — PR #18 merged, tag `v0.2.0` deployed by CI (run 48063409084, owner approved): `website-web-1` healthy on `sha256:38ece457…a4d8d3` (= pushed digest); `curl -4` `/`, `/icon.png`, `/brand/athera-mark-192.webp`, `/brand/athera-wordmark-480.webp` → 200, HSTS/nosniff/DENY/referrer-policy present; live HTML has `btn-clay` + new wordmark. Next: analytics (audit), insight, Odoo logo — one per session.
- ~~Contact form target~~ ✅ 2026-12-08 v0.1.2 → Athera ERP lead (athera-infra action 28).
- ~~Dead `odoo.` link~~ ✅ 2026-12-08 v0.1.3 (PR #15, deploy run 48005802438, owner approved; 1st attempt: SSH to VPS timed out from the runner, rerun ok): `website-web-1` healthy on `sha256:ade3f6d9…e21e4a` (= pushed digest); live `/buka-odoo?slug=demo` → `303 https://demo.athera-digital.com/web/login`, `slug=evil.com/` → 400, home has no `odoo.athera-digital.com`. Insight link unchanged (owner).
