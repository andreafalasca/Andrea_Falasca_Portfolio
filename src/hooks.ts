import { useEffect, useRef, useState } from "react";
import { SECTION_IDS } from "@/i18n/content";

export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/** One-shot visibility observer: flips to true when the element enters the viewport. */
export function useInView<T extends Element>(threshold = 0.15, rootMargin = "0px 0px -8% 0px") {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, inView] as const;
}

/** Runs `cb` on scroll/resize, throttled with requestAnimationFrame. */
export function useRafScroll(cb: () => void, deps: unknown[] = []) {
  const saved = useRef(cb);
  saved.current = cb;
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      saved.current();
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    on();
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Returns the id of the section currently crossing the middle of the viewport. */
export function useActiveSection() {
  const [active, setActive] = useState<string>("top");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ids = ["top", ...SECTION_IDS];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView();
  if (history.replaceState) history.replaceState(null, "", id === "top" ? window.location.pathname : `#${id}`);
}

export function tokenize(text: string) {
  const out: { w: string; em: boolean; tail: string }[] = [];
  const segs = text.split("*");
  segs.forEach((seg, i) => {
    const parts = seg.split(/\s+/).filter(Boolean);
    parts.forEach((w, j) => {
      // punctuation glued right after an emphasised word (e.g. "*better*.") stays attached to it
      const glued = i > 0 && j === 0 && out.length > 0 && !/^\s/.test(seg) && !/\s$/.test(segs[i - 1]);
      if (glued) out[out.length - 1].tail += w;
      else out.push({ w, em: i % 2 === 1, tail: "" });
    });
  });
  return out;
}
