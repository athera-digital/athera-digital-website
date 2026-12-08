import Image from "next/image";
import { company } from "@/lib/site";

/**
 * Logo resmi Athera: simbol (tiga figur + orbit) dan tulisan "ATHERA".
 * Gambar berasal dari logo master (latar sudah dibuang menjadi transparan),
 * disimpan di `public/brand/`. `unoptimized`: berkas sudah WebP berukuran pas,
 * jadi tidak perlu image optimizer di server.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`group/logo flex items-center gap-2.5 ${className}`}>
      <Image
        src="/brand/athera-mark-192.webp"
        alt=""
        width={192}
        height={116}
        priority
        unoptimized
        className="h-9 w-auto shrink-0 drop-shadow-[0_4px_14px_rgb(137_79_254/0.45)] transition-transform duration-500 ease-[var(--ease-spring)] group-hover/logo:-rotate-3 group-hover/logo:scale-110"
      />
      <Image
        src="/brand/athera-wordmark-480.webp"
        alt={company.shortName}
        width={480}
        height={52}
        priority
        unoptimized
        className="h-3.5 w-auto"
      />
    </span>
  );
}
