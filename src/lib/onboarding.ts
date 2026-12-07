import { request as httpRequest } from "node:http";

/**
 * Pengiriman formulir pendaftaran ke Athera ERP sebagai lead CRM.
 *
 * Endpoint-nya milik modul `athera_lead_intake` di Athera ERP
 * (`POST /athera/lead/intake`, JSON-RPC). Ia hanya menerima permintaan yang
 * membawa kunci bersama di header `X-Athera-Intake-Key`, lalu membuat
 * `crm.lead` bertipe lead.
 *
 * Dipanggil dari server, bukan dari browser: kuncinya tidak pernah muncul di
 * halaman. Website dan ERP sama-sama ada di jaringan Docker `proxy`, jadi
 * permintaan langsung menuju alias `athera-erp:8069` tanpa lewat internet.
 *
 * Memakai `node:http`, BUKAN `fetch`: fetch bawaan Node (undici) menimpa header
 * Host dengan alamat tujuan, padahal Odoo menyusun URL dari Host itu. Jangan
 * menggantinya kembali ke fetch.
 *
 * ## Konfigurasi (app.env, tidak di repositori karena repositorinya publik)
 *
 *   ONBOARDING_INTAKE_KEY        kunci bersama, sama dengan parameter sistem
 *                                ERP `athera_lead_intake.key`. WAJIB.
 *   ONBOARDING_INTAKE_HOSTNAME   alamat yang dihubungi (default athera-erp)
 *   ONBOARDING_INTAKE_PORT       porta Odoo (default 8069)
 *   ONBOARDING_INTAKE_HOST       header Host (default erp.athera-digital.com)
 *   ONBOARDING_INTAKE_PATH       rute intake (default /athera/lead/intake)
 */

const INTAKE_HOSTNAME = process.env.ONBOARDING_INTAKE_HOSTNAME ?? "athera-erp";
const INTAKE_PORT = Number(process.env.ONBOARDING_INTAKE_PORT ?? "8069");
const INTAKE_HOST_HEADER = process.env.ONBOARDING_INTAKE_HOST ?? "erp.athera-digital.com";
const INTAKE_PATH = process.env.ONBOARDING_INTAKE_PATH ?? "/athera/lead/intake";
const INTAKE_KEY = process.env.ONBOARDING_INTAKE_KEY ?? "";

const TIMEOUT_MS = 10_000;

export type IntakeResult =
  | { ok: true; token: string | null }
  | { ok: false; reason: "rejected" | "unreachable" };

function post(body: string) {
  return new Promise<{ status: number; text: string }>((resolve, reject) => {
    const req = httpRequest(
      {
        hostname: INTAKE_HOSTNAME,
        port: INTAKE_PORT,
        path: INTAKE_PATH,
        method: "POST",
        headers: {
          Host: INTAKE_HOST_HEADER,
          "Content-Type": "application/json",
          "Content-Length": String(Buffer.byteLength(body)),
          "X-Forwarded-Proto": "https",
          "X-Athera-Intake-Key": INTAKE_KEY,
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk: Buffer) => chunks.push(chunk));
        res.on("end", () =>
          resolve({
            status: res.statusCode ?? 0,
            text: Buffer.concat(chunks).toString("utf8"),
          }),
        );
      },
    );

    req.setTimeout(TIMEOUT_MS, () => req.destroy(new Error("timeout")));
    req.on("error", reject);
    req.end(body);
  });
}

export async function submitOnboarding(
  payload: Record<string, unknown>,
): Promise<IntakeResult> {
  if (!INTAKE_KEY) {
    // Sengaja berisik: formulir yang diam-diam membuang kiriman jauh lebih
    // merugikan daripada formulir yang jelas-jelas melapor gagal.
    console.error(
      "[onboarding] ONBOARDING_INTAKE_KEY belum diisi; pendaftaran tidak dikirim ke mana pun.",
    );
    return { ok: false, reason: "unreachable" };
  }

  // Odoo mengurai `params` menjadi kwargs controller.
  const body = JSON.stringify({ jsonrpc: "2.0", method: "call", params: payload });

  let response: { status: number; text: string };
  try {
    response = await post(body);
  } catch {
    return { ok: false, reason: "unreachable" };
  }

  if (response.status !== 200) return { ok: false, reason: "unreachable" };

  let parsed: { result?: { token?: string; error?: string }; error?: unknown };
  try {
    parsed = JSON.parse(response.text);
  } catch {
    return { ok: false, reason: "unreachable" };
  }

  // Odoo membungkus pengecualian di `error`; controller sendiri melaporkan
  // penolakan (`forbidden`, `invalid`) di dalam `result.error`.
  if (parsed.error) return { ok: false, reason: "unreachable" };
  if (parsed.result?.error) {
    console.error(`[onboarding] ERP menolak kiriman: ${parsed.result.error}`);
    return { ok: false, reason: "rejected" };
  }

  return { ok: true, token: parsed.result?.token ?? null };
}
