import {
  Target, GraduationCap, Sparkles, Users, Building2, Globe2, Landmark, Download,
  Navigation, Recycle, HeartPulse, Radio, ShieldCheck, Truck, Quote,
} from "lucide-react";
import { Eyebrow, SectionShell } from "./Layout";
import { MTIMark } from "./Marks";
import { domainData, partners } from "../data/domains";
import type { Lang } from "../types";
import touraHero from "../assets/touba-hero.jpg";
import presidentPhoto from "../assets/president-diomaye.jpg";

interface TrProps {
  lang: Lang;
  tr: (fr: string, en: string) => string;
}

export function CoverSection({ tr }: TrProps) {
  return (
    <SectionShell id="cover" bg="bg-navy" dark center>
      <div
        className="absolute inset-0"
        style={{ backgroundImage: `url(${touraHero})`, backgroundSize: "cover", backgroundPosition: "center 65%" }}
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #0E2A26E6 0%, #0E2A26CC 35%, #0E2A26F2 75%, #0E2A26 100%)" }}
      />
      <div className="relative z-10 max-w-3xl mx-auto fade-up">
        <Eyebrow>Grand Magal de Touba · 2026</Eyebrow>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.05] mb-6">
          Magal Tech<br /><span className="text-gold">Initiative</span>
        </h1>
        <p className="text-lg md:text-xl opacity-85 max-w-xl mx-auto font-display italic">
          {tr("L'innovation au service du Grand Magal de Touba.", "Innovation in service of the Grand Magal de Touba.")}
        </p>
      </div>
    </SectionShell>
  );
}

export function ContextSection({ lang, tr }: TrProps) {
  const cards = lang === "fr"
    ? [
        { icon: Navigation, t: "Mobilité", d: "Flux massifs et déplacements complexes à coordonner." },
        { icon: Recycle, t: "Déchets", d: "Volumes considérables à gérer sur un temps très court." },
        { icon: HeartPulse, t: "Santé", d: "Besoin d'accès rapide aux soins et à l'information médicale." },
        { icon: Radio, t: "Information", d: "Diffusion d'annonces fiables à grande échelle." },
        { icon: ShieldCheck, t: "Sécurité", d: "Anticipation des risques liés aux grands rassemblements." },
        { icon: Truck, t: "Logistique", d: "Coordination entre organisateurs et bénévoles sur le terrain." },
      ]
    : [
        { icon: Navigation, t: "Mobility", d: "Massive flows and complex movements to coordinate." },
        { icon: Recycle, t: "Waste", d: "Considerable volumes to manage in a very short time." },
        { icon: HeartPulse, t: "Health", d: "Need for fast access to care and medical information." },
        { icon: Radio, t: "Information", d: "Reliable announcements distributed at large scale." },
        { icon: ShieldCheck, t: "Safety", d: "Anticipating risks tied to large gatherings." },
        { icon: Truck, t: "Logistics", d: "Coordination between organizers and volunteers on the ground." },
      ];

  return (
    <SectionShell id="context">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Contexte", "Context")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-6">
          {tr("Un rassemblement de millions, des défis multiples", "A gathering of millions, multiple challenges")}
        </h2>
        <p className="text-base md:text-lg max-w-2xl mb-12 opacity-80">
          {tr(
            "Chaque année, le Grand Magal de Touba réunit des millions de pèlerins venus du Sénégal et du monde entier. Cette mobilisation exceptionnelle révèle des défis structurels que la technologie peut aider à résoudre.",
            "Every year, the Grand Magal de Touba brings together millions of pilgrims from Senegal and around the world. This exceptional mobilization reveals structural challenges that technology can help solve."
          )}
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div key={c.t} className="p-6 rounded-2xl border border-navy/10 bg-white">
              <c.icon size={26} className="text-gold mb-3" />
              <div className="font-semibold mb-1">{c.t}</div>
              <div className="text-sm opacity-70">{c.d}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function PresidentQuoteSection({ tr }: TrProps) {
  return (
    <SectionShell id="president" bg="bg-cream">
      <div className="max-w-5xl mx-auto w-full fade-up grid md:grid-cols-[260px_1fr] gap-10 items-center">
        <div className="mx-auto md:mx-0">
          <img
            src={presidentPhoto}
            alt="S.E. Bassirou Diomaye Faye, Président de la République du Sénégal"
            className="w-48 md:w-full rounded-2xl shadow-lg object-cover"
          />
        </div>
        <div>
          <Quote size={32} className="text-gold mb-4" />
          <p className="font-display italic text-xl md:text-2xl leading-relaxed mb-6">
            {tr(
              "« Le Sénégal s'engage résolument sur la voie d'une nouvelle ère où le numérique se révèle être le moteur d'un développement inclusif et durable. Ma vision pour notre pays est claire : faire du Sénégal non seulement un pôle d'excellence technologique en Afrique de l'Ouest, mais aussi un hub incontournable sur l'ensemble du continent. »",
              "“Senegal is resolutely committed to a new era in which digital technology proves to be the engine of inclusive and sustainable development. My vision for our country is clear: make Senegal not only a hub of technological excellence in West Africa, but also a key digital hub across the entire continent.”"
            )}
          </p>
          <div className="font-semibold">S.E. Bassirou Diomaye Faye</div>
          <div className="text-sm opacity-70">
            {tr("Président de la République du Sénégal", "President of the Republic of Senegal")}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

export function VisionSection({ tr }: TrProps) {
  return (
    <SectionShell id="vision" bg="bg-emerald" dark center>
      <div className="relative z-10 max-w-3xl mx-auto fade-up">
        <Eyebrow>{tr("Notre vision", "Our vision")}</Eyebrow>
        <Target size={36} className="text-gold mx-auto mb-6" />
        <h2 className="font-display text-3xl md:text-5xl leading-tight">
          {tr(
            "Faire du Grand Magal un laboratoire d'innovation sociale et technologique.",
            "Turning the Grand Magal into a laboratory of social and technological innovation."
          )}
        </h2>
      </div>
    </SectionShell>
  );
}

export function DomainsSection({ tr }: TrProps) {
  return (
    <SectionShell id="domains" justifyStart>
      <div className="max-w-6xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Domaines d'intervention", "Focus areas")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Huit chantiers d'innovation", "Eight innovation workstreams")}
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {domainData.map((d) => (
            <div key={d.key} className="rounded-2xl overflow-hidden border border-navy/10 bg-white">
              <div
                className="h-36 w-full relative"
                style={{ backgroundImage: `url(${d.image})`, backgroundSize: "cover", backgroundPosition: "center" }}
              >
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(180deg, transparent 40%, #0E2A26CC 100%)" }}
                />
                <div className="absolute bottom-2 left-2 w-9 h-9 rounded-full flex items-center justify-center bg-gold">
                  <d.icon size={18} className="text-navy" />
                </div>
              </div>
              <div className="p-5">
                <div className="font-semibold mb-1 text-sm">{tr(d.title, d.titleEn)}</div>
                <div className="text-xs opacity-70 leading-relaxed">{tr(d.text, d.textEn)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function ChallengeSection({ lang, tr }: TrProps) {
  const roles = lang === "fr"
    ? [
        { icon: GraduationCap, t: "Étudiants" }, { icon: Sparkles, t: "Développeurs" },
        { icon: Users, t: "Designers" }, { icon: Building2, t: "Entrepreneurs" },
      ]
    : [
        { icon: GraduationCap, t: "Students" }, { icon: Sparkles, t: "Developers" },
        { icon: Users, t: "Designers" }, { icon: Building2, t: "Entrepreneurs" },
      ];

  return (
    <SectionShell id="challenge" bg="bg-navy" dark>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Événement phare", "Flagship event")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-6">Magal Tech Challenge</h2>
        <p className="text-base md:text-lg opacity-80 max-w-2xl mb-12">
          {tr(
            "Un hackathon d'innovation qui réunit les forces vives du numérique sénégalais autour des enjeux du Grand Magal.",
            "An innovation hackathon bringing together Senegal's digital talent around the challenges of the Grand Magal."
          )}
        </p>
        <div className="grid md:grid-cols-4 gap-5">
          {roles.map((c) => (
            <div key={c.t} className="rounded-2xl p-6 text-center bg-white/[0.06]">
              <c.icon size={28} className="text-gold mx-auto mb-3" />
              <div className="text-sm font-medium">{c.t}</div>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-2xl p-6 text-center bg-white/[0.06]">
          <Globe2 size={24} className="text-gold mx-auto mb-2" />
          <div className="text-sm font-medium">{tr("+ Chercheurs", "+ Researchers")}</div>
        </div>
      </div>
    </SectionShell>
  );
}

export function SolutionsSection({ lang, tr }: TrProps) {
  const items = lang === "fr"
    ? ["Applications mobiles", "Plateformes web", "Intelligence artificielle", "Cartographie", "QR Codes", "Solutions santé"]
    : ["Mobile apps", "Web platforms", "Artificial intelligence", "Mapping", "QR codes", "Health solutions"];

  return (
    <SectionShell id="solutions">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Solutions attendues", "Expected solutions")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Des réponses concrètes, testées sur le terrain", "Concrete answers, field-tested")}
        </h2>
        <div className="grid md:grid-cols-3 gap-5">
          {items.map((s) => (
            <div key={s} className="flex items-center gap-4 p-5 rounded-2xl border border-navy/10 bg-white">
              <div className="font-medium">{s}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function ImpactSection({ lang, tr }: TrProps) {
  const items = lang === "fr"
    ? [
        { t: "Expérience pèlerins", d: "Un Magal plus fluide, plus sûr et mieux informé pour chaque pèlerin." },
        { t: "Mobilisation de la jeunesse", d: "Des centaines de jeunes talents engagés autour d'une cause nationale." },
        { t: "Innovation locale", d: "Des solutions pensées et construites par et pour le Sénégal." },
        { t: "Transformation numérique", d: "Un ancrage durable du numérique dans la gestion des grands événements religieux." },
      ]
    : [
        { t: "Pilgrim experience", d: "A smoother, safer and better-informed Magal for every pilgrim." },
        { t: "Youth mobilization", d: "Hundreds of young talents engaged around a national cause." },
        { t: "Local innovation", d: "Solutions designed and built by and for Senegal." },
        { t: "Digital transformation", d: "A lasting digital footprint in the management of major religious events." },
      ];

  return (
    <SectionShell id="impact" bg="bg-emerald" dark>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Impact attendu", "Expected impact")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Un effet durable, au-delà du Magal", "A lasting effect, beyond the Magal")}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {items.map((c) => (
            <div key={c.t} className="p-6 rounded-2xl bg-white/[0.06]">
              <div className="font-semibold mb-2 text-gold-light">{c.t}</div>
              <div className="text-sm opacity-85 leading-relaxed">{c.d}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function PartnersSection({ tr }: TrProps) {
  return (
    <SectionShell id="partners">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Partenaires potentiels", "Potential partners")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-3">
          {tr("Une alliance institutionnelle et privée", "An institutional and private alliance")}
        </h2>
        <p className="text-sm opacity-60 mb-10">
          {tr("Emplacements réservés pour les logos partenaires.", "Reserved placeholders for partner logos.")}
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4">
          {partners.map((p) => (
            <div
              key={p.name}
              className="aspect-square rounded-2xl border-2 border-dashed border-navy/[0.18] bg-white flex flex-col items-center justify-center gap-2 p-3 text-center"
            >
              {p.logo ? (
                <img src={p.logo} alt={p.name} className="max-h-12 max-w-[80%] object-contain" />
              ) : (
                <Landmark size={24} className="text-navy/25" aria-label={p.name} />
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

export function GovernanceSection({ tr }: TrProps) {
  return (
    <SectionShell id="governance" bg="bg-navy" dark>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Gouvernance", "Governance")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Une structure claire, des rôles définis", "A clear structure, defined roles")}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white/[0.06]">
            <div className="text-[11px] uppercase tracking-wide opacity-60 mb-2">{tr("Porteur", "Lead organization")}</div>
            <div className="font-semibold text-lg text-gold-light">Sen Digital Innovation</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.06]">
            <div className="text-[11px] uppercase tracking-wide opacity-60 mb-2">{tr("Équipe", "Team")}</div>
            <div className="font-semibold text-lg text-gold-light">Magal Tech Initiative</div>
          </div>
          <div className="p-6 rounded-2xl bg-white/[0.06]">
            <div className="text-[11px] uppercase tracking-wide opacity-60 mb-2">{tr("Partenaires", "Partners")}</div>
            <div className="font-semibold text-lg text-gold-light">
              {tr("Universités, entreprises, institutions", "Universities, companies, institutions")}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

export function ClosingSection({ tr, onPrint }: TrProps & { onPrint: () => void }) {
  return (
    <SectionShell id="closing" bg="bg-emerald" dark center>
      <div className="relative z-10 max-w-2xl mx-auto fade-up">
        <MTIMark size={56} />
        <h2 className="font-display text-3xl md:text-5xl mt-8 mb-4 italic">
          {tr("« L'innovation au service du", "“Innovation in service of the")}<br />
          {tr("Grand Magal de Touba »", "Grand Magal de Touba”")}
        </h2>
        <p className="text-sm opacity-70 mt-6">Magal Tech Initiative · Sen Digital Innovation · UNCHK</p>
        <button
          onClick={onPrint}
          className="no-print mt-10 inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full bg-gold text-navy"
        >
          <Download size={16} /> {tr("Télécharger le PDF", "Download PDF")}
        </button>
      </div>
    </SectionShell>
  );
}
