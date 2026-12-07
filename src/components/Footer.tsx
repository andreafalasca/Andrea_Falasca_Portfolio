import { useLang } from "@/i18n/LangContext";
import { CONTACT, SECTION_IDS } from "@/i18n/content";
import { scrollToId } from "@/hooks";
import { LangSwitch } from "./Header";

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark relative bg-ink pb-8 pt-16 text-paper md:pt-24">
      <div className="wrap">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="h-display text-[clamp(2.25rem,5vw,4.5rem)]">Andrea Falasca</p>
            <p className="mono mt-3 text-lime">{f.role}</p>
            <p className="mt-6 max-w-xs text-paper/70">{t.hero.statement}</p>
          </div>

          <nav aria-label={t.ui.footerNav} className="md:col-span-3 md:col-start-7">
            <p className="mono mb-4 text-paper/60">{f.explore}</p>
            <ul>
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId(id);
                    }}
                    className="inline-flex min-h-11 items-center text-lg transition-colors hover:text-lime"
                  >
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="mono mb-4 text-paper/60">{f.reach}</p>
            <ul className="break-words">
              <li>
                <a className="inline-flex min-h-11 items-center text-lg transition-colors hover:text-lime [overflow-wrap:anywhere]" href={`mailto:${CONTACT.email}`}>
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a className="inline-flex min-h-11 items-center text-lg transition-colors hover:text-lime" href={CONTACT.phoneHref}>
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  className="inline-flex min-h-11 items-center text-lg transition-colors hover:text-lime"
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp<span className="sr-only"> {t.contact.newTab}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-paper/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono text-paper/60">
            © {year} Andrea Falasca. {f.rights}
            <span className="hidden sm:inline"> — {f.built}</span>
          </p>
          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <LangSwitch />
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("top");
              }}
              aria-label={t.ui.backToTop}
              className="group mono inline-flex min-h-11 items-center gap-3 rounded-full border border-paper/25 py-1 pl-4 pr-1 transition-colors hover:border-lime hover:text-lime"
            >
              {t.ui.backToTop}
              <span className="grid size-9 place-items-center rounded-full bg-lime text-ink transition-transform duration-500 ease-[var(--ease-expo)] group-hover:-translate-y-0.5">
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <path d="M9 15V3M4 8l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
