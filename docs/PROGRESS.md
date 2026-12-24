# Progress — athera-digital-website

## Current
Containerised and wired to the Athera platform (athera-infra Phase 9): Dockerfile, Makefile contract, CI, deploy, VPS runtime.

## Open
- ✅ 2026-12-24 **Viewer-safe marketing PDFs** — owner saw colour blocks over text (gradient text / blur / mask drawn as boxes outside Chrome). PR #30 merged, tag `v0.3.4` deployed (run 51473575571, owner approved, 1st attempt ok). `website-web-1` healthy on `:v0.3.4`; live sha256 of all 4 `/unduh/*.pdf` = local renders, 200 `application/pdf`; renders checked with Poppler + MuPDF: no boxes.
- ✅ 2026-12-24 **Detailed product knowledge (16 pages, screenshots)** — PR #28 merged, tag `v0.3.3` deployed (run 51470815533, owner approved, 1st attempt ok). `website-web-1` healthy on `:v0.3.3`; live `curl -4` `/unduh/product-knowledge.pdf` → 200 `application/pdf` 7,921,198 bytes (= local render); other 3 PDFs 200; `/` 200.
- ✅ 2026-12-24 **Marketing PDFs at `/unduh/`** — PR #26 merged, tag `v0.3.2` deployed (run 51459762580; attempt 1 SSH timeout from the runner, rerun ok, owner approved both). `website-web-1` healthy on `:v0.3.2`; live `curl -4` `/unduh/product-knowledge.pdf`, `kartu-nama.pdf`, `kop-surat.pdf`, `kop-surat-kosong.pdf` → 200 `application/pdf`; `/` → 200.
- ✅ 2026-12-24 **Copy fix: Odoo 20 + PostgreSQL 17** — PR #24 merged, tag `v0.3.1` deployed (run 51456998967, owner approved). `website-web-1` healthy on `:v0.3.1`; `curl -4 -sI /` → 200; live `/` and `/produk/odoo` show "Odoo 20" (0 × "Odoo 19"), `/` shows "PostgreSQL 17".
- ✅ 2026-12-08 **Product 04: ATHERA Analytics** — PR #20 merged, tag `v0.3.0` deployed (run 48076167004, owner approved). Live `curl -4`: `/`, `/produk`, `/produk/analytics` → 200; home has "Empat produk" + "Buka Analytics"; https://analytics.athera-digital.com/login → 200. Status shown: "Pratinjau terbatas".
- ✅ 2026-12-08 **Claymorphism + new logo** — PR #18 merged, tag `v0.2.0` deployed by CI (run 48063409084, owner approved): `website-web-1` healthy on `sha256:38ece457…a4d8d3` (= pushed digest); `curl -4` `/`, `/icon.png`, `/brand/athera-mark-192.webp`, `/brand/athera-wordmark-480.webp` → 200, HSTS/nosniff/DENY/referrer-policy present; live HTML has `btn-clay` + new wordmark. Next: analytics (audit), insight, Odoo logo — one per session.
- ~~Contact form target~~ ✅ 2026-12-08 v0.1.2 → Athera ERP lead (athera-infra action 28).
- ~~Dead `odoo.` link~~ ✅ 2026-12-08 v0.1.3 (PR #15, deploy run 48005802438, owner approved; 1st attempt: SSH to VPS timed out from the runner, rerun ok): `website-web-1` healthy on `sha256:ade3f6d9…e21e4a` (= pushed digest); live `/buka-odoo?slug=demo` → `303 https://demo.athera-digital.com/web/login`, `slug=evil.com/` → 400, home has no `odoo.athera-digital.com`. Insight link unchanged (owner).
