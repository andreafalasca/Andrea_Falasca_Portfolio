import { useEffect, useRef, type CSSProperties, type ElementType, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/utils/cn";
import { tokenize, useInView } from "@/hooks";

export function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path d="M4 14 14 4M6 4h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Fade + rise on first entering the viewport. */
export function Reveal({
  as: Tag = "div",
  delay = 0,
  className,
  children,
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={cn("reveal", inView && "is-in", className)} style={{ "--d": `${delay}ms` }}>
      {children}
    </Tag>
  );
}

/** Word-by-word masked title. `*word*` renders in the serif italic accent. */
export function SplitTitle({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  id,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.2);
  const words = tokenize(text);
  const plain = words.map((w) => w.w + w.tail).join(" ");
  return (
    <Tag ref={ref} id={id} aria-label={plain} className={cn(inView && "is-in", className)}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="word">
            <span style={{ "--d": `${delay + i * 70}ms` } as CSSProperties}>
              <span className={w.em ? "em" : undefined}>{w.w}</span>
              {w.tail}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Section label row: “(01) — About” with a hairline. */
export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <Reveal className="mono mb-10 flex items-center gap-4 md:mb-16">
      <span aria-hidden="true">({index})</span>
      <span>{label}</span>
      <span className="h-px flex-1 bg-current opacity-25" aria-hidden="true" />
    </Reveal>
  );
}

interface CtaProps {
  href: string;
  variant?: "ink" | "line" | "lime";
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
  extraLabel?: string;
  className?: string;
}

export function Cta({ href, variant = "ink", external, onClick, children, extraLabel, className }: CtaProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  // light magnetic pull on fine pointers only
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) * 0.12;
      const y = (e.clientY - (r.top + r.height / 2)) * 0.2;
      el.style.transform = `translate(${x}px, ${y}px)`;
    };
    const leave = () => {
      el.style.transform = "";
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      className={cn("cta", `cta-${variant}`, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>
        {children}
        {external && extraLabel ? <span className="sr-only"> {extraLabel}</span> : null}
      </span>
      <span className="cta-icon" aria-hidden="true">
        <ArrowIcon />
        <ArrowIcon />
      </span>
    </a>
  );
}
