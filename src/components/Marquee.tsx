import { useLang } from "@/i18n/LangContext";

export default function Marquee() {
  const { t } = useLang();
  const words = t.services.items.map((i) => i.title);

  const Row = ({ hidden }: { hidden?: boolean }) => (
    <ul className={`flex shrink-0 items-center ${hidden ? "marquee-dup" : ""}`} aria-hidden={hidden || undefined}>
      {words.map((w) => (
        <li key={w} className="flex items-center">
          <span className="h-display whitespace-nowrap px-6 py-5 text-[clamp(1.5rem,3.6vw,3.25rem)] sm:px-9 sm:py-7">{w}</span>
          <span className="size-2.5 shrink-0 rounded-full bg-ink" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden bg-lime text-ink" role="region" aria-label={t.services.label}>
      <div className="marquee-track">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
