import { useLang } from "@/i18n/LangContext";
import { Reveal, SectionLabel, SplitTitle } from "./ui";
import { ApproachGlyph } from "./Glyphs";

export default function Approach() {
  const { t } = useLang();
  const a = t.approach;

  return (
    <section id="approach" aria-labelledby="approach-title" className="relative bg-blue py-24 text-paper md:py-40">
      <div className="wrap">
        <SectionLabel index="02" label={a.label} />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SplitTitle
            id="approach-title"
            text={a.title}
            className="h-display text-[clamp(3.4rem,10.5vw,10.5rem)] lg:col-span-8"
          />
          <Reveal delay={200} className="lg:col-span-4 lg:pb-3">
            <p className="max-w-sm text-[1.05rem] leading-relaxed text-paper/85 md:text-lg">{a.intro}</p>
          </Reveal>
        </div>

        <ol className="mt-16 md:mt-28">
          {a.items.map((item, i) => (
            <Reveal as="li" key={i} delay={60} className="border-t border-paper/30 last:border-b">
              <div
                className="row-fill group grid items-start gap-x-6 gap-y-3 py-7 [--fill:var(--color-paper)] [--fill-fg:var(--color-blue)] md:grid-cols-12 md:items-center md:py-10"
                style={{ marginInline: "calc(-1 * clamp(0.75rem, 1.5vw, 1.5rem))", paddingInline: "clamp(0.75rem, 1.5vw, 1.5rem)" }}
              >
                <span className="mono flex items-center justify-between md:col-span-1" aria-hidden="true">
                  0{i + 1}
                  <ApproachGlyph index={i} className="size-9 md:hidden" />
                </span>
                <h3 className="h-display text-[clamp(1.7rem,3.9vw,4rem)] !tracking-[-0.025em] md:col-span-6">{item.title}</h3>
                <p className="text-[1rem] leading-relaxed opacity-85 md:col-span-4 md:text-[1.05rem]">{item.text}</p>
                <span className="hidden justify-self-end md:col-span-1 md:block">
                  <ApproachGlyph index={i} className="size-12 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:rotate-90" />
                </span>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
