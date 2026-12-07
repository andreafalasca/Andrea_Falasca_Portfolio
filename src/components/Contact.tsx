import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLang } from "@/i18n/LangContext";
import { CONTACT } from "@/i18n/content";
import { ArrowIcon, Cta, Reveal, SectionLabel, SplitTitle } from "./ui";

const bleed = { marginInline: "calc(-1 * clamp(0.75rem, 1.5vw, 1.5rem))" } as const;
const pad = { paddingInline: "clamp(0.75rem, 1.5vw, 1.5rem)" } as const;

function Row({
  href,
  label,
  value,
  external,
  extra,
  action,
}: {
  href: string;
  label: string;
  value: ReactNode;
  external?: boolean;
  extra?: string;
  action?: ReactNode;
}) {
  return (
    <div className="border-t border-ink/35 last:border-b">
    <div className="flex flex-wrap items-center sm:flex-nowrap" style={bleed}>
      <a
        href={href}
        className="row-fill group flex min-h-24 min-w-0 basis-full items-center justify-between gap-3 py-5 sm:flex-1 sm:basis-0 sm:gap-4 [--fill-fg:var(--color-lime)] [--fill:var(--color-ink)] md:py-7"
        style={pad}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        <span className="flex min-w-0 flex-col gap-1.5">
          <span className="mono opacity-70">{label}</span>
          <span className="h-display min-w-0 text-[clamp(0.82rem,4.4vw,1.05rem)] !tracking-[-0.02em] [overflow-wrap:anywhere] min-[500px]:text-[1.2rem] sm:text-[1.5rem] lg:text-[clamp(1.2rem,2.3vw,2.4rem)]">
            {value}
            {extra ? <span className="sr-only"> {extra}</span> : null}
          </span>
        </span>
        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-current sm:size-11 transition-transform duration-500 ease-[var(--ease-expo)] group-hover:rotate-45">
          <ArrowIcon />
        </span>
      </a>
      {action}
    </div>
    </div>
  );
}

export default function Contact() {
  const { t } = useLang();
  const c = t.contact;
  const [status, setStatus] = useState<"idle" | "ok" | "fail">("idle");
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      ok = true;
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = CONTACT.email;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    setStatus(ok ? "ok" : "fail");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2200);
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative bg-lime py-24 text-ink md:py-40">
      <div className="wrap">
        <SectionLabel index="05" label={c.label} />

        <SplitTitle
          id="contact-title"
          text={c.title}
          className="h-display text-[clamp(3.5rem,17vw,16rem)] !leading-[0.95]"
        />

        <div className="mt-14 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="max-w-md text-[1.15rem] leading-relaxed md:text-[1.3rem]">{c.text}</p>
            </Reveal>
            <Reveal delay={120} className="mt-10 flex flex-col items-stretch gap-4 sm:items-start">
              <Cta href={CONTACT.whatsapp} external extraLabel={c.newTab} className="w-full sm:w-auto">
                {c.ctaWhatsapp}
              </Cta>
              <Cta href={`mailto:${CONTACT.email}`} variant="line" className="w-full sm:w-auto">
                {c.ctaEmail}
              </Cta>
            </Reveal>
          </div>

          <Reveal delay={150} className="lg:col-span-7">
            <Row
              href={`mailto:${CONTACT.email}`}
              label={c.email}
              value={CONTACT.email}
              action={
                <button
                  type="button"
                  onClick={copy}
                  aria-label={c.copyAria}
                  className="mono mb-4 ml-3 inline-flex sm:mb-0 sm:mr-3 sm:ml-2 min-h-11 min-w-[5.5rem] shrink-0 cursor-pointer items-center justify-center rounded-full border border-ink/50 px-4 transition-colors duration-300 hover:bg-ink hover:text-lime"
                >
                  {status === "ok" ? c.copied : status === "fail" ? c.copyFail : c.copy}
                </button>
              }
            />
            <Row href={CONTACT.phoneHref} label={c.phone} value={CONTACT.phone} />
            <Row
              href={CONTACT.whatsapp}
              label={c.whatsapp}
              value={c.whatsappValue}
              external
              extra={c.newTab}
            />
            <p className="sr-only" role="status" aria-live="polite">
              {status === "ok" ? c.copiedStatus : status === "fail" ? c.copyFail : ""}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
