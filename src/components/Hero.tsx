import type { CSSProperties } from "react";
import { cn } from "@/utils/cn";
import { useLang } from "@/i18n/LangContext";
import { scrollToId } from "@/hooks";
import { Cta } from "./ui";
import MobiusCanvas from "./MobiusCanvas";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function Hero({ ready }: { ready: boolean }) {
  const { t } = useLang();
  const h = t.hero;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper lg:block">
      {/* 3D ribbon */}
      <div
        className={cn(
          "relative mt-16 h-[40svh] min-h-[15rem] w-full transition-[opacity,transform] duration-[1800ms] ease-[var(--ease-expo)] lg:absolute lg:inset-y-0 lg:right-[-4%] lg:mt-0 lg:h-full lg:w-[64%]",
          ready ? "scale-100 opacity-100" : "scale-90 opacity-0"
        )}
      >
        <MobiusCanvas className="size-full" />
      </div>

      <div className="wrap relative z-10 flex flex-1 flex-col justify-end pb-6 pt-4 sm:pb-8 lg:min-h-[100svh] lg:pb-10 lg:pt-28">
        <p className={cn("reveal mono mb-4 flex items-center gap-3 text-paper/80 lg:mb-6", ready && "is-in")} style={d(900)}>
          <span className="relative flex size-2.5" aria-hidden="true">
            <span className="ping absolute inline-flex size-full rounded-full bg-lime opacity-75 [animation:ping_2s_cubic-bezier(0,0,0.2,1)_infinite]" />
            <span className="relative inline-flex size-2.5 rounded-full bg-lime" />
          </span>
          {h.availability}
        </p>

        <h1 id="hero-title" aria-label={`${h.name.join(" ")} — ${h.role}`} className={cn("text-[min(20vw,29svh)] leading-[0.86]", ready && "is-in")}>
          <span className="char-mask" aria-hidden="true">
            <span
              className="char font-extrabold tracking-[-0.02em]"
              style={{ ...d(250), fontVariationSettings: '"wdth" 86' }}
            >
              {h.name[0]}
            </span>
          </span>
          <span className="mt-[0.02em] block" aria-hidden="true">
            <span className="char-mask">
              <span className="char font-serif text-[1.12em] italic leading-[0.8] tracking-[-0.02em] text-lime" style={d(380)}>
                {h.name[1]}
              </span>
            </span>
            <span
              className={cn(
                "reveal mt-[0.18em] flex items-center gap-3 font-display text-[clamp(1.1rem,2.2vw,2rem)] font-medium tracking-[-0.01em] text-paper",
                ready && "is-in"
              )}
              style={d(1000)}
            >
              <svg className="star-spin size-[0.8em] shrink-0 text-lime [animation:star-spin_10s_linear_infinite]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0l2.4 9.6L24 12l-9.6 2.4L12 24l-2.4-9.6L0 12l9.6-2.4z" />
              </svg>
              {h.role}
            </span>
          </span>
        </h1>

        <div className="mt-8 grid items-end gap-8 sm:mt-10 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-6 xl:col-span-5">
            <p
              className={cn("reveal text-[clamp(1.35rem,2.1vw,2rem)] font-medium leading-[1.12] tracking-[-0.02em]", ready && "is-in")}
              style={d(1050)}
            >
              {h.statement}
            </p>
            <p className={cn("reveal mt-4 max-w-md text-[0.95rem] leading-relaxed text-paper/75", ready && "is-in")} style={d(1150)}>
              {h.sub}
            </p>
          </div>

          <div className={cn("reveal flex flex-wrap items-center justify-between gap-6 lg:col-span-6 lg:justify-end xl:col-span-7 xl:gap-10", ready && "is-in")} style={d(1250)}>
            <Cta
              href="#contact"
              variant="lime"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("contact");
              }}
            >
              {h.cta}
            </Cta>
            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("about");
              }}
              className="mono group flex min-h-11 items-center gap-4 text-paper/80 transition-colors hover:text-lime"
            >
              <span>{h.scroll}</span>
              <span className="relative h-14 w-px overflow-hidden bg-paper/25" aria-hidden="true">
                <span className="scroll-cue-line absolute inset-0 bg-lime [animation:scroll-cue_2.2s_var(--ease-expo)_infinite]" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
