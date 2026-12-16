import { useCallback, useState } from "react";
import { LangProvider, useLang } from "@/i18n/LangContext";
import { useActiveSection, useReducedMotion } from "@/hooks";
import Intro from "@/components/Intro";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Approach from "@/components/Approach";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Beyond from "@/components/Beyond";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

function Site() {
  const { t } = useLang();
  const reduced = useReducedMotion();
  const [introDone, setIntroDone] = useState(false);
  const ready = reduced || introDone;
  const active = useActiveSection();
  const onReveal = useCallback(() => setIntroDone(true), []);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[110] -translate-y-24 rounded-full bg-lime px-5 py-3 font-mono text-sm text-ink transition-transform focus:translate-y-0"
      >
        {t.ui.skip}
      </a>
      {!reduced && <Intro onReveal={onReveal} />}
      <Header active={active} ready={ready} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Approach />
        <Services />
        <Work />
        <Beyond />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Site />
    </LangProvider>
  );
}
