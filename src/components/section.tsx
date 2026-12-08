import type { ReactNode } from "react";

export function Section({
  id,
  children,
  className = "",
  bordered = true,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative scroll-mt-24 ${bordered ? "border-b border-border" : ""} ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20 sm:py-28">{children}</div>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="clay-chip inline-flex items-center gap-2.5 px-3.5 py-1.5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-accent">
      <span
        aria-hidden="true"
        className="inline-block size-2 rounded-full bg-[image:var(--brand-gradient)] shadow-[0_0_10px_rgb(137_79_254/0.8)]"
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`ath-reveal max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow ? (
        <div className={align === "center" ? "flex justify-center" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      ) : null}
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

/** Kartu clay: terangkat dan berpendar ungu saat disentuh kursor atau difokus. */
export function Card({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  return (
    <Tag
      className={`ath-sheen clay clay-hover group relative overflow-hidden rounded-[1.75rem] ${className}`}
    >
      {children}
    </Tag>
  );
}
