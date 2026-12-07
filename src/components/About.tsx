import { useRef } from "react";
import { useLang } from "@/i18n/LangContext";
import { tokenize, useRafScroll } from "@/hooks";
import { Reveal, SectionLabel } from "./ui";

function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = tokenize(text);

  useRafScroll(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.9;
    const end = vh * 0.4;
    const p = Math.min(1, Math.max(0, (start - r.top) / (r.height + start - end)));
    const spans = el.querySelectorAll<HTMLElement>(".sw-word");
    const lit = p * spans.length * 1.04;
    spans.forEach((s, i) => {
      s.dataset.on = i < lit ? "1" : "0";
    });
  }, [text]);

  return (
    <p
      ref={ref}
      aria-label={words.map((w) => w.w + w.tail).join(" ")}
      className="h-display max-w-[24ch] text-[clamp(2rem,6.2vw,6.25rem)] !font-medium !leading-[1.02] !tracking-[-0.025em] md:max-w-[22ch]"
    >
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="sw-word" data-on="0">
            <span className={w.em ? "em" : undefined}>{w.w}</span>
            {w.tail}
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}

export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" aria-labelledby="about-title" className="relative bg-paper py-24 text-ink md:py-40">
      <div className="wrap">
        <SectionLabel index="01" label={a.label} />
        <h2 id="about-title" className="sr-only">
          {a.heading}
        </h2>
        <ScrollStatement text={a.statement} />

        <div className="mt-20 grid gap-14 md:mt-32 lg:grid-cols-12 lg:gap-8">
          {/* abstract 3D object */}
          <div className="flex items-center justify-center lg:col-span-5 lg:justify-start">
            <Reveal>
              <div className="cube-scene" role="img" aria-label={a.cubeLabel}>
                <div className="cube-tilt">
                  <div className="cube-spin">
                    {a.cube.map((c) => (
                      <div key={c} className="cube-face" aria-hidden="true">
                        {c}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal className="text-[1.125rem] leading-[1.6] md:text-[1.3rem]">
              <p>{a.p1}</p>
            </Reveal>
            <Reveal delay={120} className="mt-6 text-[1.125rem] leading-[1.6] text-ink/75 md:text-[1.3rem]">
              <p>{a.p2}</p>
            </Reveal>
            <Reveal delay={200} className="mt-12">
              <p className="mono mb-4 text-ink/70">{a.traitsLabel}</p>
              <ul className="flex flex-wrap gap-2.5">
                {a.traits.map((tr) => (
                  <li
                    key={tr}
                    className="mono rounded-full border border-ink/30 px-4 py-2.5 transition-colors duration-300 hover:bg-ink hover:text-lime"
                  >
                    {tr}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
