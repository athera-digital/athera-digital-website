# Architecture

```
visitor → Cloudflare (proxied) → Traefik (VPS, wildcard cert, security-headers + crowdsec)
        → container web (alias athera-website:3000, Next.js standalone, read-only rootfs)
        → contact form server action → Athera ERP lead endpoint `/athera/lead/intake` over the `proxy` network (env ONBOARDING_INTAKE_*, shared key)
```

- Pages are prerendered at build; the only server-side work is the contact form (`src/app/kontak/actions.ts`).
- Rate limit for the form is in memory (one process, 5/hour/IP, resets on restart); client IP = 2nd-from-right X-Forwarded-For (Cloudflare → Traefik).
- Image: `ghcr.io/athera-digital/athera-digital-website:<tag>`, built by `deploy.yml`, pulled by
  `athera-deploy website <tag>` into `/srv/athera/internal/website` (`deploy/website/compose.yaml`).
- Routing: `athera-infra/platform/proxy/dynamic/website.yml` (apex serves, `www` → permanent redirect (308) to apex).
