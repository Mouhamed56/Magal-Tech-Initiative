import { Download, Menu, X } from "lucide-react";
import { MTIMark } from "./Marks";
import type { Lang, SectionId } from "../types";

const sections: SectionId[] = [
  "cover", "context", "vision", "president", "domains", "challenge",
  "solutions", "impact", "partners", "governance", "closing",
];

const labelsFr = ["Couverture", "Contexte", "Vision", "Président", "Domaines", "Challenge", "Solutions", "Impact", "Partenaires", "Gouvernance", "Conclusion"];
const labelsEn = ["Cover", "Context", "Vision", "President", "Focus areas", "Challenge", "Solutions", "Impact", "Partners", "Governance", "Closing"];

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
      <div className="no-print fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 bg-navy/90 backdrop-blur">
        <div className="flex items-center gap-3">
          <MTIMark size={36} />
          <span className="text-sm md:text-base font-semibold tracking-wide text-cream">
            Magal Tech Initiative
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          {labels.map((label, i) => (
            <button
              key={label}
              onClick={() => goTo(i)}
              className="text-[12px] px-3 py-2 rounded-full transition-colors"
              style={{
                color: active === i ? "#0E2A26" : "#F7F4EC",
                background: active === i ? "#C8932B" : "transparent",
                fontWeight: active === i ? 700 : 500,
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="hidden md:flex items-center text-[12px] font-semibold px-3 py-2 rounded-full border border-gold text-cream"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <button
            className="lg:hidden p-2 rounded-full bg-white/10"
            onClick={() => setNavOpen(!navOpen)}
          >
            {navOpen ? <X size={18} color="#F7F4EC" /> : <Menu size={18} color="#F7F4EC" />}
          </button>
        </div>
      </div>

      {navOpen && (
        <div className="no-print fixed inset-0 z-40 flex flex-col pt-20 px-8 bg-navy">
          {labels.map((label, i) => (
            <button
              key={label}
              onClick={() => goTo(i)}
              className="text-left py-4 text-lg border-b border-white/10 text-cream"
            >
              {label}
            </button>
          ))}
          <button
            onClick={toggleLang}
            className="mt-4 flex items-center justify-center gap-2 font-semibold px-4 py-3 rounded-full border border-gold text-cream"
          >
            {lang === "fr" ? "Switch to English" : "Passer en français"}
          </button>
          <button
            onClick={onPrint}
            className="mt-3 flex items-center justify-center gap-2 font-semibold px-4 py-3 rounded-full bg-gold text-navy"
          >
            <Download size={16} /> {tr("Télécharger le PDF", "Download PDF")}
          </button>
        </div>
      )}
    </>
  );
}

export { sections };
