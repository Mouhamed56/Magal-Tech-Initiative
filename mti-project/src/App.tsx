import { useEffect, useRef, useState } from "react";
import { Nav, sections } from "./components/Nav";
import { useLang } from "./hooks/useLang";
import { Footer, SocialBar } from "./components/Footer";
import {
  CoverSection,
  FounderQuoteSection,
  AboutSection,
  WiderVisionSection,
  DefinitionSection,
  ContextSection,
  VisionSection,
  ObjectivesSection,
  ChallengesSection,
  ApproachSection,
  ChallengeSection,
  RegistrationSection,
  DomainsSection,
  PartnersSection,
  WhyPartnerSection,
  ImpactSection,
  JoinSection,
  PresidentQuoteSection,
  InitiatorSection,
  MediaSection,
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
      { threshold: 0.4 }
    );
    document.querySelectorAll(".slide").forEach((el) => obs.observe(el));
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
      <Nav active={active} navOpen={navOpen} setNavOpen={setNavOpen} lang={lang} toggleLang={toggleLang} tr={tr} goTo={goTo} onPrint={handlePrint} />
      <SocialBar />
      <CoverSection lang={lang} tr={tr} />
      <FounderQuoteSection lang={lang} tr={tr} />
      <AboutSection lang={lang} tr={tr} />
      <WiderVisionSection lang={lang} tr={tr} />
      <DefinitionSection lang={lang} tr={tr} />
      <ContextSection lang={lang} tr={tr} />
      <VisionSection lang={lang} tr={tr} />
      <ObjectivesSection lang={lang} tr={tr} />
      <ChallengesSection lang={lang} tr={tr} />
      <ApproachSection lang={lang} tr={tr} />
      <ChallengeSection lang={lang} tr={tr} />
      <RegistrationSection lang={lang} tr={tr} />
      <DomainsSection lang={lang} tr={tr} />
      <PresidentQuoteSection lang={lang} tr={tr} />
      <InitiatorSection lang={lang} tr={tr} />
      <PartnersSection lang={lang} tr={tr} />
      <WhyPartnerSection lang={lang} tr={tr} />
      <ImpactSection lang={lang} tr={tr} />
      <JoinSection lang={lang} tr={tr} />
      <MediaSection lang={lang} tr={tr} />
      <ClosingSection lang={lang} tr={tr} onPrint={handlePrint} />
      <Footer lang={lang} tr={tr} />
    </div>
  );
}
