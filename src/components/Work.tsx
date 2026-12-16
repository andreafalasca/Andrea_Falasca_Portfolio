import { useLang } from "@/i18n/LangContext";
import { Reveal, SectionLabel, SplitTitle } from "./ui";

// Casi veri e prezzi indicativi: i contenuti stanno in src/i18n/content.ts.
// I prezzi sono una proposta di partenza, dichiarata come tale in pagina.
export default function Work() {
  const { t } = useLang();
  const w = t.work;

  return (
    <section id="work" aria-labelledby="work-title" className="relative bg-paper py-24 text-ink md:py-40">
      <div className="wrap">
        <SectionLabel index="04" label={w.label} />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SplitTitle
            id="work-title"
            text={w.title}
            className="h-display text-[clamp(3.4rem,10.5vw,10.5rem)] lg:col-span-8"
          />
          <Reveal delay={200} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-ink/75 md:text-lg">{w.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 md:mt-24 lg:grid-cols-2 lg:gap-5">
          {w.cases.map((c, i) => (
            <Reveal as="li" key={c.name} delay={i * 100}>
              <article className="flex h-full flex-col justify-between gap-10 rounded-[1.75rem] border border-ink/40 p-6 transition-transform duration-700 ease-[var(--ease-expo)] hover:-translate-y-1.5 sm:p-8 lg:p-10">
                <div className="flex items-start justify-between gap-6">
                  <span className="mono">{c.kind}</span>
                  <span className="mono shrink-0">{c.status}</span>
                </div>
                <div>
                  <h3 className="h-display text-[clamp(2rem,4.2vw,4.25rem)] !leading-[0.95] !tracking-[-0.025em]">
                    {c.name}
                  </h3>
                  <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-ink/80 md:text-[1.05rem]">{c.text}</p>
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mono mt-6 inline-block underline decoration-2 underline-offset-4 hover:opacity-70"
                  >
                    {c.cta} ↗
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={100} className="mt-20 md:mt-28">
          <p className="mono">{w.pricingLabel}</p>
          <p className="mt-3 max-w-xl text-[1.05rem] leading-relaxed text-ink/75 md:text-lg">{w.pricingIntro}</p>
        </Reveal>

        <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:gap-5">
          {w.plans.map((p, i) => (
            <Reveal as="li" key={p.name} delay={i * 100}>
              <article className="flex h-full flex-col gap-4 rounded-[1.75rem] bg-paper-2 p-6 sm:p-8">
                <span className="mono">{p.name}</span>
                <span className="h-display text-[clamp(2.2rem,4vw,3.5rem)] !leading-none">{p.price}</span>
                <p className="text-[1rem] leading-relaxed text-ink/80">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
        <p className="mono mt-6 text-ink/70">{w.maintenance}</p>
      </div>
    </section>
  );
}
