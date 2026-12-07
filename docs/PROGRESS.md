# Progress — athera-digital-website

## Current
Containerised and wired to the Athera platform (athera-infra Phase 9): Dockerfile, Makefile contract, CI, deploy, VPS runtime.

## Open
- Contact form: `ONBOARDING_INTAKE_HOST` is empty on the new VPS, so submissions answer "gagal". The old target (`custom_onboarding_journey` on the previous VPS's Odoo) does not exist on the new platform — owner decides the new target.
- `src/lib/site.ts` links to `insight.athera-digital.com` and `odoo.athera-digital.com`, which have no DNS record on the new platform.
