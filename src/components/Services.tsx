import { useLang } from "@/i18n/LangContext";
import { cn } from "@/utils/cn";
import { Reveal, SectionLabel, SplitTitle } from "./ui";
import { ServiceGlyph } from "./Glyphs";

// each tile has its own colour and span — deliberately not a uniform grid
const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7", "md:col-span-2 lg:col-span-12"];
const COLORS = [
  "bg-ink text-paper",
  "bg-lime text-ink",
  "border border-ink/40 text-ink",
  "bg-blue text-paper",
  "bg-paper-2 text-ink",
];

export default function Services() {
  const { t } = useLang();
  const s = t.services;

  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-paper py-24 text-ink md:py-40">
      <div className="wrap">
        <SectionLabel index="03" label={s.label} />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SplitTitle
            id="services-title"
            text={s.title}
            className="h-display text-[clamp(3.4rem,10.5vw,10.5rem)] lg:col-span-8"
          />
          <Reveal delay={200} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-ink/75 md:text-lg">{s.intro}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 md:mt-24 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {s.items.map((item, i) => {
            const wide = i === 4;
            return (
              <Reveal as="li" key={i} delay={(i % 2) * 100} className={SPANS[i]}>
                <article
                  className={cn(
                    "group relative flex h-full min-h-[22rem] flex-col justify-between gap-12 rounded-[1.75rem] p-6 transition-transform duration-700 ease-[var(--ease-expo)] hover:-translate-y-1.5 sm:p-8 lg:gap-16 lg:p-10",
                    COLORS[i],
                    wide ? "lg:min-h-[18rem] lg:flex-row-reverse lg:items-center lg:gap-12" : "lg:min-h-[28rem]"
                  )}
                >
                  <div className={cn("flex items-start justify-between gap-6", wide && "lg:w-1/3 lg:justify-end lg:gap-10")}>
                    <span className="mono" aria-hidden="true">
                      0{i + 1} / 05
                    </span>
                    <ServiceGlyph index={i} className="size-24 shrink-0 sm:size-28 lg:size-36" />
                  </div>
                  <div className={cn(wide && "lg:flex lg:flex-1 lg:items-end lg:justify-between lg:gap-12")}>
                    <h3 className="h-display text-[clamp(2rem,4.2vw,4.25rem)] !leading-[0.95] !tracking-[-0.025em]">{item.title}</h3>
                    <p className={cn("mt-4 max-w-md text-[1rem] leading-relaxed opacity-85 md:text-[1.05rem]", wide && "lg:mt-0")}>
                      {item.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
