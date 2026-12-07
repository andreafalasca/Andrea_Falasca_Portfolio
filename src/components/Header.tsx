import { useEffect, useRef, useState, type MouseEvent } from "react";
import { cn } from "@/utils/cn";
import { useLang } from "@/i18n/LangContext";
import { SECTION_IDS } from "@/i18n/content";
import { scrollToId, useRafScroll } from "@/hooks";
import { CONTACT } from "@/i18n/content";

export function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.ui.langLabel}
      className={cn("inline-flex rounded-full border border-paper/25 p-0.5 font-mono text-xs", className)}
    >
      {(["it", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={lang === l}
          onClick={() => setLang(l)}
          className={cn(
            "min-h-10 min-w-11 cursor-pointer rounded-full px-3 uppercase tracking-[0.14em] transition-colors duration-300",
            lang === l ? "bg-lime text-ink" : "text-paper/75 hover:text-paper"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export default function Header({ active, ready }: { active: string; ready: boolean }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useRafScroll(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    setScrolled(window.scrollY > 24);
  });

  // lock page scroll + Escape + focus management for the mobile menu
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    const id = window.setTimeout(() => firstLink.current?.focus({ preventScroll: true }), 350);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(id);
    };
  }, [open]);

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  const links = SECTION_IDS.map((id) => ({ id, label: t.nav[id] }));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 text-paper transition-[background-color,transform,opacity] duration-700 ease-[var(--ease-expo)]",
          scrolled || open ? "bg-ink/85 backdrop-blur-md" : "bg-transparent",
          ready ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        )}
      >
        <div className="wrap flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            onClick={go("top")}
            aria-label={t.ui.home}
            className="group flex min-h-11 items-center gap-3 font-semibold tracking-tight"
          >
            <span
              aria-hidden="true"
              className="grid size-9 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-[-18deg] group-hover:scale-110"
            >
              <svg width="18" height="18" viewBox="0 0 64 64" fill="none">
                <path d="M12 54 32 10l20 44M20 40h24" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="hidden text-[0.95rem] sm:inline">Andrea Falasca</span>
          </a>

          <nav aria-label={t.ui.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {links.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={go(l.id)}
                    aria-current={active === l.id ? "location" : undefined}
                    className={cn(
                      "mono relative inline-flex min-h-11 items-center transition-colors duration-300",
                      active === l.id ? "text-lime" : "text-paper/75 hover:text-paper"
                    )}
                  >
                    <span className="roll">
                      <span data-t={l.label}>{l.label}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-lime transition-transform duration-500 ease-[var(--ease-expo)]",
                        active === l.id ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitch />
            <button
              ref={menuBtn}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.ui.closeMenu : t.ui.openMenu}
              onClick={() => setOpen((o) => !o)}
              className="relative grid size-11 cursor-pointer place-items-center rounded-full border border-paper/25 transition-colors duration-300 hover:border-lime lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ease-[var(--ease-expo)]",
                    open ? "top-1/2 rotate-45" : "top-0"
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 h-[1.5px] w-full bg-current transition-all duration-500 ease-[var(--ease-expo)]",
                    open ? "top-1/2 -rotate-45" : "bottom-0"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
        <div
          ref={bar}
          aria-hidden="true"
          className="h-px origin-left scale-x-0 bg-lime"
          style={{ willChange: "transform" }}
        />
      </header>

      {/* Mobile / tablet menu */}
      <div
        id="mobile-menu"
        inert={!open}
        aria-hidden={!open}
        className={cn(
          "on-dark fixed inset-0 z-40 flex flex-col bg-ink text-paper lg:hidden",
          "transition-[clip-path,visibility] duration-[800ms] ease-[var(--ease-expo)]",
          open ? "visible [clip-path:circle(150%_at_calc(100%-2.5rem)_2rem)]" : "invisible [clip-path:circle(0%_at_calc(100%-2.5rem)_2rem)]"
        )}
      >
        <nav aria-label={t.ui.mainNav} className="wrap flex flex-1 flex-col justify-center pt-24 pb-6">
          <ul className="flex flex-col">
            {links.map((l, i) => (
              <li key={l.id} className="border-b border-paper/15 first:border-t">
                <a
                  ref={i === 0 ? firstLink : undefined}
                  href={`#${l.id}`}
                  onClick={go(l.id)}
                  aria-current={active === l.id ? "location" : undefined}
                  className="flex min-h-[4.25rem] items-baseline gap-4 py-3.5"
                  style={{
                    opacity: open ? 1 : 0,
                    transform: open ? "none" : "translateY(1.5rem)",
                    transition: `opacity .7s var(--ease-expo) ${150 + i * 70}ms, transform .9s var(--ease-expo) ${150 + i * 70}ms`,
                  }}
                >
                  <span className="mono w-7 text-paper/60" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "h-display text-[clamp(2rem,9.5vw,4.5rem)]",
                      active === l.id ? "text-lime" : "text-paper"
                    )}
                  >
                    {l.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap flex flex-col gap-1 pb-[max(1.5rem,env(safe-area-inset-bottom))] font-mono text-sm text-paper/80">
          <a className="min-h-11 py-2.5 hover:text-lime" href={`mailto:${CONTACT.email}`}>
            {CONTACT.email}
          </a>
          <a className="min-h-11 py-2.5 hover:text-lime" href={CONTACT.phoneHref}>
            {CONTACT.phone}
          </a>
        </div>
      </div>
    </>
  );
}
