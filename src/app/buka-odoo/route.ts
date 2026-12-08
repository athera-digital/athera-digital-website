// Redirects a client to its own Odoo. Slug rule = athera-infra DECISIONS (client slug),
// which also keeps this from being an open redirect.
const SLUG = /^[a-z][a-z0-9]{1,29}$/;

export function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug")?.trim().toLowerCase() ?? "";
  if (!SLUG.test(slug)) {
    return new Response("Alamat perusahaan tidak valid.", { status: 400 });
  }
  return Response.redirect(`https://${slug}.athera-digital.com/web/login`, 303);
}
