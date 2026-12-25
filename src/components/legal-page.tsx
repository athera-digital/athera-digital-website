import Link from "next/link";
import { Backdrop } from "@/components/backdrop";
import { Card, Eyebrow, Section } from "@/components/section";
import type { LegalDoc } from "@/lib/site";

/** Tata letak bersama untuk /privasi dan /syarat: isi dari `site.ts`. */
export function LegalPage({ doc, other }: { doc: LegalDoc; other: { label: string; href: string } }) {
  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <Backdrop />
        <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-28">
          <Eyebrow>{doc.eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{doc.description}</p>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-muted">
            Diperbarui {doc.updated}
          </p>
        </div>
      </section>

      <Section bordered={false}>
        <div className="mx-auto max-w-3xl space-y-6">
          {doc.sections.map((section) => (
            <Card key={section.title} as="article" className="p-7 sm:p-9">
              <h2 className="text-xl font-semibold tracking-tight">{section.title}</h2>
              {section.paragraphs?.map((p) => (
                <p key={p} className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{p}</p>
              ))}
              {section.items ? (
                <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-muted marker:text-accent sm:text-base">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.note ? (
                <p className="mt-4 text-sm leading-relaxed text-foreground sm:text-base">{section.note}</p>
              ) : null}
            </Card>
          ))}
          <p className="pt-4 text-sm text-muted">
            Lihat juga{" "}
            <Link href={other.href} className="text-accent underline-offset-4 hover:underline">
              {other.label}
            </Link>{" "}
            dan{" "}
            <Link href="/kepatuhan" className="text-accent underline-offset-4 hover:underline">
              Kepatuhan
            </Link>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
