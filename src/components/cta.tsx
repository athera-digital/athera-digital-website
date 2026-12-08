import Link from "next/link";
import { Section } from "@/components/section";
import { company, finalCta } from "@/lib/site";

export function FinalCta() {
  return (
    <Section bordered={false} className="overflow-hidden">
      <div className="ath-reveal relative overflow-hidden clay rounded-[2rem] px-6 py-14 text-center sm:px-14">
        <span
          aria-hidden="true"
          className="ath-aurora pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl"
        />
        <h2 className="relative text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {finalCta.title}
        </h2>
        <p className="relative mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {finalCta.description}
        </p>
        <div className="relative mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/kontak"
            className="btn-clay w-full sm:w-auto"
          >
            Mulai percakapan
          </Link>
          <a
            href={`mailto:${company.email}`}
            className="btn-soft w-full sm:w-auto"
          >
            {company.email}
          </a>
        </div>
      </div>
    </Section>
  );
}
