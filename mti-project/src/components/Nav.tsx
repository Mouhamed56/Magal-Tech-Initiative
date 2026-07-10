import { Download, Menu, X } from "lucide-react";
import { MTIMark } from "./Marks";
import type { Lang, SectionId } from "../types";

const sections: SectionId[] = [
  "cover", "about", "definition", "context", "vision", "objectives",
  "challenges", "approach", "challenge", "registration", "domains",
  "partners", "impact", "join",
];

const labelsFr = ["Accueil", "Histoire", "Définition", "Contexte", "Vision", "Objectifs", "Défis", "Approche", "Hackathon", "Inscription", "Domaines", "Partenaires", "Impact", "Rejoindre"];
const labelsEn = ["Home", "Story", "Definition", "Context", "Vision", "Goals", "Challenges", "Approach", "Hackathon", "Register", "Domains", "Partners", "Impact", "Join"];

interface NavProps {
  active: number;
  navOpen: boolean;
  setNavOpen: (open: boolean) => void;
  lang: Lang;
  toggleLang: () => void;
  tr: (fr: string, en: string) => string;
  goTo: (idx: number) => void;
  onPrint: () => void;
}

export function Nav({ active, navOpen, setNavOpen, lang, toggleLang, tr, goTo, onPrint }: NavProps) {
  const labels = lang === "fr" ? labelsFr : labelsEn;

  return (
    <>
      <div className="no-print fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-3 bg-navy/95 backdrop-blur">
        <div className="flex items-center gap-3">
          <MTIMark size={30} />
          <span className="text-xs font-semibold tracking-wide text-cream hidden sm:block">MTI</span>
        </div>

        <div className="hidden 2xl:flex items-center gap-0.5 overflow-x-auto">
          {labels.map((label, i) => (
            <button key={label} onClick={() => goTo(i)} className="text-[10px] px-2 py-1.5 rounded-full transition-colors whitespace-nowrap"
              style={{ color: active === i ? "#0E2A26" : "#F7F4EC", background: active === i ? "#C8932B" : "transparent", fontWeight: active === i ? 700 : 500 }}>
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button onClick={toggleLang} className="flex items-center text-[11px] font-semibold px-3 py-1.5 rounded-full border border-gold text-cream">
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <button className="2xl:hidden p-2 rounded-full bg-white/10" onClick={() => setNavOpen(!navOpen)}>
            {navOpen ? <X size={16} color="#F7F4EC" /> : <Menu size={16} color="#F7F4EC" />}
          </button>
        </div>
      </div>

      {navOpen && (
        <div className="no-print fixed inset-0 z-40 flex flex-col pt-16 px-6 bg-navy overflow-y-auto">
          {labels.map((label, i) => (
            <button key={label} onClick={() => goTo(i)} className="text-left py-3 text-base border-b border-white/10 text-cream">
              {label}
            </button>
          ))}
          <button onClick={onPrint} className="mt-4 flex items-center justify-center gap-2 font-semibold px-4 py-3 rounded-full bg-gold text-navy">
            <Download size={16} /> {tr("Télécharger le PDF", "Download PDF")}
          </button>
        </div>
      )}
    </>
  );
}

export { sections };
