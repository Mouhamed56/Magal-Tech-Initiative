import { useEffect, useRef, useState } from "react";
import { Nav, sections } from "./components/Nav";
import { useLang } from "./hooks/useLang";
import {
  CoverSection,
  ContextSection,
  VisionSection,
  PresidentQuoteSection,
  DomainsSection,
  ChallengeSection,
  SolutionsSection,
  ImpactSection,
  PartnersSection,
  GovernanceSection,
  ClosingSection,
} from "./components/Sections";

export default function App() {
  const [active, setActive] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const { lang, toggle: toggleLang, tr } = useLang();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = sections.indexOf(e.target.id as (typeof sections)[number]);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll("[data-slide], .slide").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const goTo = (idx: number) => {
    const el = document.getElementById(sections[idx]);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setNavOpen(false);
  };

  const handlePrint = () => window.print();

  return (
    <div ref={containerRef} className="relative font-sans">
      <Nav
        active={active}
        navOpen={navOpen}
        setNavOpen={setNavOpen}
        lang={lang}
        toggleLang={toggleLang}
        tr={tr}
        goTo={goTo}
        onPrint={handlePrint}
      />

      <CoverSection lang={lang} tr={tr} />
      <ContextSection lang={lang} tr={tr} />
      <VisionSection lang={lang} tr={tr} />
      <PresidentQuoteSection lang={lang} tr={tr} />
      <DomainsSection lang={lang} tr={tr} />
      <ChallengeSection lang={lang} tr={tr} />
      <SolutionsSection lang={lang} tr={tr} />
      <ImpactSection lang={lang} tr={tr} />
      <PartnersSection lang={lang} tr={tr} />
      <GovernanceSection lang={lang} tr={tr} />
      <ClosingSection lang={lang} tr={tr} onPrint={handlePrint} />
    </div>
  );
}
