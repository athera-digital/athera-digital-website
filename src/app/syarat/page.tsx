import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { terms } from "@/lib/site";

export const metadata: Metadata = {
  title: "Syarat Layanan",
  description: "Ketentuan umum layanan Athera: biaya, SLA, kepemilikan data dan kode, serta batas tanggung jawab.",
  alternates: { canonical: "/syarat" },
};

export default function SyaratPage() {
  return <LegalPage doc={terms} other={{ label: "Kebijakan Privasi", href: "/privasi" }} />;
}
