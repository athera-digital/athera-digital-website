import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { privacy } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Data yang dikumpulkan website Athera, tujuan pemakaiannya, tempat penyimpanannya, dan hak Anda menurut UU 27/2022.",
  alternates: { canonical: "/privasi" },
};

export default function PrivasiPage() {
  return <LegalPage doc={privacy} other={{ label: "Syarat Layanan", href: "/syarat" }} />;
}
