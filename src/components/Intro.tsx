import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LangContext";

/** Short opening sequence: counter → curtain lift. Calls onReveal as the curtain starts to rise. */
export default function Intro({ onReveal }: { onReveal: () => void }) {
  const { t } = useLang();
  const [count, setCount] = useState(0);
  const [out, setOut] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    const start = performance.now();
    const dur = 1250;
    let raf = 0;
    let timer = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setOut(true);
        document.documentElement.style.overflow = ""; // unlock scrolling as soon as the curtain lifts
        onReveal();
        timer = window.setTimeout(() => setGone(true), 1100);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [onReveal]);

  if (gone) return null;

  return (
    <div
      role="status"
      aria-label={t.ui.loading}
      aria-hidden={out}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-lime p-5 text-ink transition-[transform,border-radius] duration-[1100ms] ease-[var(--ease-expo)] sm:p-8"
      style={{
        transform: out ? "translateY(-100%)" : "none",
        borderRadius: out ? "0 0 50% 50% / 0 0 12vw 12vw" : "0",
      }}
    >
      <div className="mono flex justify-between">
        <span>Andrea Falasca</span>
        <span>Digital Designer</span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <span
          className="h-display text-[clamp(6rem,32vw,24rem)] leading-[0.8] tabular-nums"
          style={{ fontVariationSettings: '"wdth" 80', fontWeight: 800 }}
          aria-hidden="true"
        >
          {String(count).padStart(2, "0")}
        </span>
        <span className="mono pb-2">%</span>
      </div>
    </div>
  );
}
