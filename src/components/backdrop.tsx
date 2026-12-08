/**
 * Lapisan latar dekoratif: kisi yang bergeser pelan, noda cahaya warna logo,
 * dan tiga bola clay yang melayang (meniru "kepala" pada logo Athera).
 * Sepenuhnya di luar alur baca (aria-hidden, pointer-events-none) dan seluruh
 * gerakannya berhenti pada prefers-reduced-motion.
 */
export function Backdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div className="ath-grid absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(75%_60%_at_50%_0%,#000_20%,transparent_100%)]" />
      <div className="ath-aurora absolute -top-40 left-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-[var(--brand-violet)]/20 blur-[120px]" />
      <div
        className="ath-aurora absolute -right-32 top-24 h-[26rem] w-[26rem] rounded-full bg-[var(--brand-magenta)]/14 blur-[120px]"
        style={{ animationDelay: "-8s" }}
      />
      <div
        className="ath-aurora absolute bottom-0 left-0 h-[22rem] w-[22rem] rounded-full bg-[var(--brand-cyan)]/10 blur-[120px]"
        style={{ animationDelay: "-14s" }}
      />
      <span className="clay-orb absolute hidden md:block left-[6%] top-[14%] size-10 bg-[radial-gradient(circle_at_35%_30%,#ff9be6,var(--brand-magenta)_55%,#9b0f7c)] opacity-70 sm:size-14" />
      <span
        className="clay-orb absolute hidden md:block right-[8%] top-[10%] size-16 bg-[radial-gradient(circle_at_35%_30%,#a8c8ff,var(--brand-blue)_55%,#2a3fae)] opacity-60 sm:size-20"
        style={{ animationDelay: "-3s" }}
      />
      <span
        className="clay-orb absolute hidden md:block bottom-[10%] right-[38%] size-8 bg-[radial-gradient(circle_at_35%_30%,#b5fff2,var(--brand-aqua)_55%,#0b8f84)] opacity-60 sm:size-12"
        style={{ animationDelay: "-6s" }}
      />
    </div>
  );
}
