import { useRef } from "react";
import { useLang } from "@/i18n/LangContext";
import { useRafScroll } from "@/hooks";
import { Reveal, SectionLabel, SplitTitle } from "./ui";

function Orbit({ words, label }: { words: string[]; label: string }) {
  const ring = useRef<SVGGElement>(null);
  const core = useRef<SVGCircleElement>(null);
  const text = words.map((w) => w.toUpperCase()).join("  ·  ") + "  ·  ";

  useRafScroll(() => {
    const y = window.scrollY;
    if (ring.current) ring.current.style.transform = `rotate(${y * 0.1}deg)`;
    if (core.current) core.current.style.transform = `scale(${1 + Math.sin(y * 0.004) * 0.08})`;
  });

  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={label} className="mx-auto w-full max-w-[min(24rem,78vw)] lg:max-w-[28rem]">
      <circle cx="200" cy="200" r="198" fill="none" stroke="#ECE8DF" strokeOpacity="0.18" />
      <circle cx="200" cy="200" r="112" fill="none" stroke="#ECE8DF" strokeOpacity="0.18" strokeDasharray="2 7" strokeLinecap="round" />
      <g ref={ring} style={{ transformOrigin: "200px 200px", transformBox: "view-box" }}>
        <defs>
          <path id="orbit-path" d="M200 200m-152 0a152 152 0 1 1 304 0a152 152 0 1 1-304 0" />
        </defs>
        <text
          fill="#ECE8DF"
          fontFamily="DM Mono, ui-monospace, monospace"
          fontSize="17"
          letterSpacing="2"
          textLength="950"
          lengthAdjust="spacing"
        >
          <textPath href="#orbit-path">{text}</textPath>
        </text>
      </g>
      <circle ref={core} cx="200" cy="200" r="64" fill="#D6FF3D" style={{ transformOrigin: "200px 200px", transformBox: "view-box" }} />
      <path d="M200 176v48M176 200h48" stroke="#0B0B0A" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Beyond() {
  const { t } = useLang();
  const b = t.beyond;

  return (
    <section id="beyond" aria-labelledby="beyond-title" className="on-dark relative bg-ink py-24 text-paper md:py-40">
      <div className="wrap">
        <SectionLabel index="04" label={b.label} />

        <SplitTitle id="beyond-title" text={b.title} className="h-display text-[clamp(3.4rem,10.5vw,10.5rem)]" />

        <div className="mt-14 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className="mb-10 max-w-sm text-[1.05rem] leading-relaxed text-paper/75 md:text-lg">{b.intro}</p>
              </Reveal>
              <Reveal delay={100}>
                <Orbit words={b.orbit} label={b.orbitLabel} />
              </Reveal>
            </div>
          </div>

          <ol className="min-w-0 lg:col-span-7">
            {b.items.map((item, i) => (
              <Reveal as="li" key={i} className="group border-t border-paper/20 py-9 first:border-t-0 first:pt-0 md:py-14 lg:first:pt-2">
                <div className="flex items-start gap-5 md:gap-8">
                  <span className="mono mt-3 w-8 shrink-0 text-lime md:mt-5" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-[clamp(2rem,8.5vw,3.5rem)] italic md:text-[clamp(3rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.02em] transition-[color,transform] duration-500 ease-[var(--ease-expo)] group-hover:translate-x-3 group-hover:text-lime">
                      {item.title}
                    </h3>
                    <p className="mt-5 max-w-md text-[1rem] leading-relaxed text-paper/75 md:text-[1.05rem]">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
