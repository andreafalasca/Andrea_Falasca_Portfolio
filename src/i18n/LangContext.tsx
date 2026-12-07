import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { content, SECTION_IDS, type Content, type Lang } from "./content";

interface LangCtx {
  lang: Lang;
  t: Content;
  setLang: (l: Lang) => void;
}

const Ctx = createContext<LangCtx | null>(null);
const KEY = "af-lang";

function detectLang(): Lang {
  try {
    const stored = localStorage.getItem(KEY);
    if (stored === "it" || stored === "en") return stored;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith("it") ? "it" : "en";
}

function setMeta(selector: string, value: string) {
  document.querySelector(selector)?.setAttribute("content", value);
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang);
  const anchor = useRef<{ id: string; offset: number } | null>(null);
  const t = content[lang];

  const setLang = useCallback((next: Lang) => {
    // remember which section the reader is in, so the layout can be re-anchored after the text swap
    const probe = window.innerHeight * 0.35;
    const ids = ["top", ...SECTION_IDS];
    for (const id of ids) {
      const el = document.getElementById(id);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) {
        anchor.current = { id, offset: r.top };
        break;
      }
    }
    setLangState(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  // keep the reader in the same section after the language swap (no jump, no reload)
  useLayoutEffect(() => {
    const a = anchor.current;
    anchor.current = null;
    if (!a) return;
    const el = document.getElementById(a.id);
    if (!el) return;
    const delta = el.getBoundingClientRect().top - a.offset;
    if (Math.abs(delta) > 1) window.scrollBy({ top: delta, behavior: "instant" as ScrollBehavior });
  }, [lang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.title);
    setMeta('meta[property="og:description"]', t.meta.ogDescription);
    setMeta('meta[property="og:locale"]', lang === "it" ? "it_IT" : "en_US");
    setMeta('meta[name="twitter:title"]', t.meta.title);
    setMeta('meta[name="twitter:description"]', t.meta.ogDescription);
  }, [lang, t]);

  const value = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useLang must be used inside LangProvider");
  return v;
}
