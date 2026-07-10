import {
  Target, GraduationCap, Sparkles, Users, Building2, Globe2, Landmark, Download,
  Navigation, HeartPulse, Radio, ShieldCheck, Truck, Quote, BookOpen,
  Lightbulb, Repeat2, Globe, MapPin, ChevronDown, Leaf, Accessibility,
  Settings, Brain, Star, CheckCircle, ArrowRight, Trophy,
  FlaskConical, Landmark as LandmarkIcon, Rocket, HandshakeIcon,
} from "lucide-react";
import { Eyebrow, SectionShell } from "./Layout";
import { MTIMark } from "./Marks";
import { domainData, partners } from "../data/domains";
import type { Lang } from "../types";
import touraHero from "../assets/touba-hero.jpg";
import presidentPhoto from "../assets/president-diomaye.jpg";
import mouhamedPhoto from "../assets/mouhamed-sene.jpg";
import registrationQr from "../assets/registration-qr.png";
import unchkLogo from "../assets/partners/unchk.png";

interface TrProps { lang: Lang; tr: (fr: string, en: string) => string; }

const REGISTRATION_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfSjmAwYtyR6jtcvYhlARWzwmy-DEQcjmmr-MAJtzeY-BViVQ/viewform?usp=preview";

/* ─────────────────────────────────────────────
   1. COUVERTURE
───────────────────────────────────────────── */
export function CoverSection({ tr }: TrProps) {
  return (
    <SectionShell id="cover" bg="bg-navy" dark center>
      <div className="absolute inset-0" style={{ backgroundImage: `url(${touraHero})`, backgroundSize: "cover", backgroundPosition: "center 65%" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #0E2A2680 0%, #0E2A2655 35%, #0E2A26AA 70%, #0E2A26EE 100%)" }} />

      <div className="relative z-10 max-w-4xl mx-auto fade-up w-full">
        <h1 className="font-display text-4xl md:text-6xl leading-tight mb-4">
          {tr("L'innovation au service des grands", "Innovation in service of major")}
          <br /><span className="text-gold">{tr("rassemblements religieux et culturels", "religious and cultural gatherings")}</span>
        </h1>

        <div className="inline-flex items-center gap-2 mt-4 mb-8 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm italic opacity-90">
          {tr(
            "Initiative accompagnée par l'Université Numérique Cheikh Hamidou Kane (UN-CHK)",
            "Initiative supported by Cheikh Hamidou Kane Digital University (UN-CHK)"
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-2">
          <a href="#registration" className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full bg-gold text-navy">
            {tr("S'inscrire au Challenge", "Join the Challenge")}
          </a>
          <a href="#about" className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full border border-white/30 text-cream">
            {tr("Découvrir MTI", "Discover MTI")} <ChevronDown size={16} />
          </a>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   2. CITATION DE MOUHAMED SÈNE
───────────────────────────────────────────── */
export function FounderQuoteSection({ tr }: TrProps) {
  return (
    <SectionShell id="founder-quote" bg="bg-navy" dark>
      <div className="max-w-3xl mx-auto fade-up">
        <div className="text-gold text-6xl font-serif mb-8 leading-none">"</div>
        <p className="font-display italic text-2xl md:text-3xl leading-relaxed mb-10 opacity-95">
          {tr(
            "Née d'une réflexion autour du Grand Magal de Touba, Magal Tech Initiative mobilise les talents et les technologies pour développer des solutions innovantes au service des grands rassemblements religieux et culturels.",
            "Born from reflection on the Grand Magal de Touba, Magal Tech Initiative mobilizes talent and technology to develop innovative solutions for major religious and cultural gatherings."
          )}
        </p>
        <div className="border-t border-gold/30 pt-6">
          <div className="font-bold tracking-wider text-gold-light text-sm uppercase">Mouhamed Sène</div>
          <div className="text-xs opacity-60 mt-1">{tr("Initiateur de Magal Tech Initiative", "Founder of Magal Tech Initiative")}</div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   3. NOTRE HISTOIRE
───────────────────────────────────────────── */
export function AboutSection({ tr }: TrProps) {
  return (
    <SectionShell id="about">
      <div className="max-w-5xl mx-auto w-full fade-up grid md:grid-cols-2 gap-10 items-stretch">
        <div>
          <Eyebrow>{tr("01 · Notre histoire", "01 · Our story")}</Eyebrow>
          <h2 className="font-display text-4xl md:text-5xl mb-6">
            {tr("Une réflexion née du Grand Magal de Touba", "A reflection born from the Grand Magal de Touba")}
          </h2>
          <p className="text-base opacity-80 mb-4 leading-relaxed">
            {tr(
              "Le Grand Magal de Touba est l'un des plus grands rassemblements religieux au monde, accueillant des millions de pèlerins venus du Sénégal et de nombreux autres pays.",
              "The Grand Magal de Touba is one of the world's largest religious gatherings, welcoming millions of pilgrims from Senegal and many other countries."
            )}
          </p>
          <p className="text-base opacity-80 leading-relaxed">
            {tr(
              "Au-delà de sa dimension spirituelle, l'événement mobilise une organisation humaine, logistique et technique exceptionnelle : déplacements, orientation, information, santé, sécurité, coordination des acteurs.",
              "Beyond its spiritual dimension, the event mobilizes exceptional human, logistical and technical organization: transportation, wayfinding, information, health, safety, coordination."
            )}
          </p>
        </div>
        <div className="bg-navy rounded-2xl p-8 flex flex-col justify-center">
          <div className="text-gold text-4xl font-serif mb-4">"</div>
          <div className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-4">
            {tr("La question fondatrice", "The founding question")}
          </div>
          <p className="font-display italic text-lg md:text-xl text-cream leading-relaxed mb-6 opacity-95">
            {tr(
              "Comment l'innovation et les technologies numériques peuvent-elles contribuer à améliorer l'organisation et l'expérience des grands rassemblements spirituels ?",
              "How can innovation and digital technology help improve the organization and experience of major spiritual gatherings?"
            )}
          </p>
          <div className="text-xs text-cream/50 italic">
            {tr("C'est de cette réflexion qu'est née Magal Tech Initiative (MTI).", "It is from this reflection that Magal Tech Initiative (MTI) was born.")}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   4. UNE VISION PLUS LARGE
───────────────────────────────────────────── */
export function WiderVisionSection({ tr }: TrProps) {
  return (
    <SectionShell id="wider-vision" bg="bg-cream">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("02 · Une vision plus large", "02 · A wider vision")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Née du Magal, ouverte à tous les rassemblements", "Born from the Magal, open to all gatherings")}
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white border border-navy/10">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center mb-4">
              <MapPin size={20} className="text-gold" />
            </div>
            <div className="font-bold mb-2 text-gold">{tr("L'origine", "The origin")}</div>
            <p className="text-sm opacity-80 leading-relaxed">
              {tr(
                "Le Grand Magal de Touba constitue l'origine et la source d'inspiration de Magal Tech Initiative.",
                "The Grand Magal de Touba is the origin and source of inspiration of Magal Tech Initiative."
              )}
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-navy/10">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center mb-4">
              <Lightbulb size={20} className="text-gold" />
            </div>
            <div className="font-bold mb-2 text-gold">{tr("Le constat", "The observation")}</div>
            <p className="text-sm opacity-80 leading-relaxed">
              {tr(
                "Les défis rencontrés lors du Magal se retrouvent dans de nombreux autres grands rassemblements religieux et culturels, au Sénégal comme ailleurs.",
                "The challenges encountered during the Magal are found in many other major religious and cultural gatherings, in Senegal and beyond."
              )}
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white border border-navy/10">
            <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center mb-4">
              <Globe size={20} className="text-gold" />
            </div>
            <div className="font-bold mb-2 text-gold">{tr("L'ambition", "The ambition")}</div>
            <p className="text-sm opacity-80 leading-relaxed">
              {tr(
                "MTI développe des solutions numériques durables, adaptables à différents contextes, en gardant le Grand Magal comme point de départ.",
                "MTI develops sustainable digital solutions, adaptable to different contexts, keeping the Grand Magal as the starting point."
              )}
            </p>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   5. DÉFINITION — QU'EST-CE QUE MTI ?
───────────────────────────────────────────── */
export function DefinitionSection({ tr }: TrProps) {
  const actors = [
    { icon: BookOpen, t: tr("Monde académique", "Academic world") },
    { icon: LandmarkIcon, t: tr("Institutions publiques", "Public institutions") },
    { icon: Building2, t: tr("Entreprises & startups", "Companies & startups") },
    { icon: FlaskConical, t: tr("Chercheurs & innovateurs", "Researchers & innovators") },
  ];
  return (
    <SectionShell id="definition" bg="bg-navy" dark>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("03 · Définition", "03 · Definition")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          {tr("Qu'est-ce que Magal Tech Initiative ?", "What is Magal Tech Initiative?")}
        </h2>
        <p className="text-base opacity-80 max-w-2xl mb-8">
          {tr(
            "Une initiative collaborative qui rassemble les talents, les compétences et les partenaires autour d'un objectif commun :",
            "A collaborative initiative bringing together talent, skills and partners around a shared goal:"
          )}
        </p>
        <div className="rounded-2xl bg-white/10 border border-gold/30 p-6 mb-10 max-w-2xl">
          <p className="font-display italic text-xl text-gold-light leading-relaxed">
            {tr(
              "Imaginer, développer, expérimenter et promouvoir des solutions technologiques au service des grands rassemblements religieux et culturels.",
              "Imagine, develop, experiment and promote technological solutions in service of major religious and cultural gatherings."
            )}
          </p>
        </div>
        <p className="text-sm opacity-70 mb-8">
          {tr(
            "Elle encourage la collaboration entre le monde académique, les institutions publiques, les entreprises, les startups, les chercheurs et les jeunes innovateurs.",
            "It encourages collaboration between academia, public institutions, companies, startups, researchers and young innovators."
          )}
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {actors.map((a) => (
            <div key={a.t} className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.06]">
              <a.icon size={22} className="text-gold flex-shrink-0" />
              <span className="text-sm font-medium">{a.t}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   6. CONTEXTE — POURQUOI CETTE INITIATIVE ?
───────────────────────────────────────────── */
export function ContextSection({ tr }: TrProps) {
  return (
    <SectionShell id="context">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("04 · Le contexte", "04 · Context")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Pourquoi cette initiative ?", "Why this initiative?")}
        </h2>
        <div className="grid md:grid-cols-2 gap-6 items-stretch">
          <div className="p-8 rounded-2xl bg-cream border border-navy/10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center">
                <Globe size={20} className="text-gold" />
              </div>
              <div className="text-[11px] uppercase tracking-widest text-navy font-bold">{tr("Le constat", "The observation")}</div>
            </div>
            <p className="text-base opacity-80 leading-relaxed">
              {tr(
                "Les grands rassemblements religieux mobilisent chaque année des millions de pèlerins. Cette échelle exceptionnelle exige une organisation humaine, logistique et technique sans faille, pour chaque participant, à chaque instant.",
                "Major religious gatherings mobilize millions of pilgrims every year. This exceptional scale requires flawless human, logistical and technical organization for every participant, at every moment."
              )}
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-navy text-cream">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
                <Lightbulb size={20} className="text-gold" />
              </div>
              <div className="text-[11px] uppercase tracking-widest text-gold font-bold">{tr("L'opportunité", "The opportunity")}</div>
            </div>
            <p className="text-base opacity-85 leading-relaxed mb-4">
              {tr(
                "Chaque contrainte devient un terrain d'innovation. C'est précisément ce terrain que Magal Tech Initiative se donne pour mission d'explorer : dix défis, dix chantiers numériques à inventer.",
                "Every constraint becomes a field for innovation. This is precisely the field that Magal Tech Initiative sets out to explore: ten challenges, ten digital projects to invent."
              )}
            </p>
            <div className="flex items-center gap-2 text-gold text-sm font-medium italic">
              <ArrowRight size={16} />
              {tr("Détail des dix défis dans les sections suivantes", "Details of the ten challenges in the following sections")}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   7. VISION & MISSION
───────────────────────────────────────────── */
export function VisionSection({ tr }: TrProps) {
  const mission = [
    tr("Développer des solutions innovantes", "Develop innovative solutions"),
    tr("Favoriser la recherche appliquée", "Promote applied research"),
    tr("Encourager l'entrepreneuriat technologique", "Encourage tech entrepreneurship"),
    tr("Créer un espace permanent de collaboration", "Create a permanent space for collaboration"),
    tr("Contribuer à la modernisation des grands rassemblements", "Contribute to modernizing major gatherings"),
  ];
  return (
    <SectionShell id="vision" bg="bg-navy" dark>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("05 · Vision & Mission", "05 · Vision & Mission")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Construire un écosystème d'innovation durable", "Building a sustainable innovation ecosystem")}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-8 rounded-2xl bg-white/[0.06]">
            <div className="flex items-center gap-3 mb-6">
              <Star size={22} className="text-gold" />
              <div className="text-[11px] uppercase tracking-widest text-gold font-bold">{tr("Notre vision", "Our vision")}</div>
            </div>
            <p className="text-base opacity-85 leading-relaxed mb-4">
              {tr(
                "Construire un écosystème d'innovation capable de développer des solutions technologiques durables au service des grands rassemblements religieux et culturels.",
                "Build an innovation ecosystem capable of developing sustainable technological solutions for major religious and cultural gatherings."
              )}
            </p>
            <p className="text-base opacity-85 leading-relaxed">
              {tr(
                "Faire du Grand Magal de Touba un laboratoire d'innovation dont les solutions pourront inspirer et bénéficier à d'autres rassemblements.",
                "Make the Grand Magal de Touba an innovation laboratory whose solutions can inspire and benefit other gatherings."
              )}
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-white/[0.06]">
            <div className="flex items-center gap-3 mb-6">
              <Target size={22} className="text-gold" />
              <div className="text-[11px] uppercase tracking-widest text-gold font-bold">{tr("Notre mission", "Our mission")}</div>
            </div>
            <ul className="space-y-3">
              {mission.map((m) => (
                <li key={m} className="flex items-start gap-3 text-sm opacity-85">
                  <CheckCircle size={16} className="text-gold mt-0.5 flex-shrink-0" />
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   8. OBJECTIFS
───────────────────────────────────────────── */
export function ObjectivesSection({ tr }: TrProps) {
  const objectives = (lang: string) => [
    lang === "fr" ? "Encourager l'innovation collaborative" : "Encourage collaborative innovation",
    lang === "fr" ? "Valoriser les compétences des jeunes" : "Develop youth skills",
    lang === "fr" ? "Développer des prototypes à fort impact" : "Develop high-impact prototypes",
    lang === "fr" ? "Faciliter la collaboration entre les acteurs" : "Facilitate stakeholder collaboration",
    lang === "fr" ? "Promouvoir la recherche et le développement" : "Promote research and development",
    lang === "fr" ? "Construire un réseau national d'innovation" : "Build a national innovation network",
    lang === "fr" ? "Développer des solutions reproductibles" : "Develop replicable solutions",
  ];
  return (
    <SectionShell id="objectives">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("06 · Nos objectifs", "06 · Our objectives")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Sept objectifs pour structurer l'impact", "Seven objectives to structure impact")}
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {objectives("fr").map((obj, i) => (
            <div key={i} className="flex items-center gap-4 p-5 rounded-2xl border border-navy/10 bg-white">
              <div className="w-8 h-8 rounded-full bg-gold text-navy flex items-center justify-center font-bold text-sm flex-shrink-0">
                {i + 1}
              </div>
              <div className="font-medium text-sm">{obj}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   9. DIX DÉFIS
───────────────────────────────────────────── */
export function ChallengesSection({ tr }: TrProps) {
  const items = [
    { icon: Navigation, t: tr("Mobilité", "Mobility") },
    { icon: MapPin, t: tr("Orientation", "Wayfinding") },
    { icon: HeartPulse, t: tr("Santé", "Health") },
    { icon: ShieldCheck, t: tr("Sécurité", "Safety") },
    { icon: Radio, t: tr("Information", "Information") },
    { icon: Truck, t: tr("Logistique", "Logistics") },
    { icon: Settings, t: tr("Coordination", "Coordination") },
    { icon: Leaf, t: tr("Environnement", "Environment") },
    { icon: Accessibility, t: tr("Accessibilité", "Accessibility") },
    { icon: Brain, t: tr("Intelligence artificielle", "Artificial intelligence") },
  ];
  return (
    <SectionShell id="challenges" bg="bg-navy" dark justifyStart>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("07 · Les défis que nous adressons", "07 · The challenges we address")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Dix défis, dix terrains d'innovation", "Ten challenges, ten fields of innovation")}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {items.map((c) => (
            <div key={c.t} className="rounded-2xl p-5 bg-white/[0.06] text-center hover:bg-white/10 transition-colors">
              <c.icon size={30} className="text-gold mx-auto mb-3" />
              <div className="text-sm font-medium">{c.t}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   10. APPROCHE PROGRESSIVE
───────────────────────────────────────────── */
export function ApproachSection({ tr }: TrProps) {
  const steps = [
    tr("Identifier les défis", "Identify challenges"),
    tr("Mobiliser les talents", "Mobilize talent"),
    tr("Imaginer les solutions", "Imagine solutions"),
    tr("Développer les prototypes", "Develop prototypes"),
    tr("Expérimenter", "Experiment"),
    tr("Améliorer", "Improve"),
    tr("Déployer progressivement", "Deploy progressively"),
  ];
  return (
    <SectionShell id="approach">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("08 · Notre approche", "08 · Our approach")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          {tr("Une démarche progressive", "A progressive approach")}
        </h2>
        <p className="text-sm opacity-60 mb-10 max-w-2xl">
          {tr(
            "Cette approche permet de construire des solutions réalistes, évolutives et adaptées aux besoins du terrain.",
            "This approach enables building realistic, scalable solutions adapted to field needs."
          )}
        </p>
        <div className="flex flex-wrap gap-3 items-center">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className="flex items-center gap-2 px-4 py-3 rounded-full bg-white border border-navy/10 text-sm font-medium">
                <span className="w-5 h-5 rounded-full bg-gold text-navy text-[11px] font-bold flex items-center justify-center flex-shrink-0">{i + 1}</span>
                {s}
              </div>
              {i < steps.length - 1 && <ArrowRight size={16} className="text-gold flex-shrink-0" />}
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   11. HACKATHON MTI
───────────────────────────────────────────── */
export function ChallengeSection({ lang, tr }: TrProps) {
  const roles = lang === "fr"
    ? [
        { icon: GraduationCap, t: "Étudiants" }, { icon: Sparkles, t: "Développeurs" },
        { icon: Users, t: "Designers" }, { icon: FlaskConical, t: "Chercheurs" },
        { icon: Rocket, t: "Entrepreneurs" }, { icon: Building2, t: "Startups" },
        { icon: Brain, t: "Professionnels" },
      ]
    : [
        { icon: GraduationCap, t: "Students" }, { icon: Sparkles, t: "Developers" },
        { icon: Users, t: "Designers" }, { icon: FlaskConical, t: "Researchers" },
        { icon: Rocket, t: "Entrepreneurs" }, { icon: Building2, t: "Startups" },
        { icon: Brain, t: "Professionals" },
      ];

  const themes = [
    { icon: Navigation, t: tr("Mobilité", "Mobility") },
    { icon: HeartPulse, t: tr("Santé", "Health") },
    { icon: ShieldCheck, t: tr("Sécurité", "Safety") },
    { icon: Radio, t: tr("Information", "Information") },
    { icon: Leaf, t: tr("Environnement", "Environment") },
  ];

  return (
    <SectionShell id="challenge" bg="bg-navy" dark justifyStart>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("09 · Le Hackathon MTI", "09 · The MTI Hackathon")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          {tr("La première activité majeure de MTI", "The first major activity of MTI")}
        </h2>
        <p className="text-base opacity-80 max-w-2xl mb-10">
          {tr(
            "Pendant plusieurs jours, les équipes travailleront ensemble pour concevoir des solutions répondant aux défis des grands rassemblements religieux et culturels.",
            "Over several days, teams will work together to design solutions addressing the challenges of major religious and cultural gatherings."
          )}
        </p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2">
            <div className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-4">{tr("Qui participe ?", "Who participates?")}</div>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {roles.map((c) => (
                <div key={c.t} className="rounded-2xl p-4 text-center bg-white/[0.06]">
                  <c.icon size={24} className="text-gold mx-auto mb-2" />
                  <div className="text-xs font-medium">{c.t}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-white/[0.06] p-6 flex flex-col justify-center">
            <Trophy size={28} className="text-gold mb-4" />
            <div className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-3">{tr("Objectif", "Objective")}</div>
            <p className="text-sm opacity-85 leading-relaxed">
              {tr(
                "Réunir en un même lieu tous les talents autour des défis de la mobilité, la santé, la sécurité, l'information et l'environnement lors des grands rassemblements.",
                "Bring together all talents around the challenges of mobility, health, safety, information and environment at major gatherings."
              )}
            </p>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gold/10 border border-gold/30">
          <div className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-3">
            {tr("10 · Les 5 thématiques du hackathon", "10 · The 5 hackathon themes")}
          </div>
          <div className="flex flex-wrap gap-3 mb-4">
            {themes.map((t) => (
              <div key={t.t} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-sm font-medium">
                <t.icon size={16} className="text-gold" /> {t.t}
              </div>
            ))}
          </div>
          <p className="text-sm opacity-75 italic">
            {tr(
              "Au-delà des thématiques, chaque équipe doit infuser sa solution d'une dimension résolument innovante, technologique et reproductible.",
              "Beyond the themes, each team must infuse their solution with a resolutely innovative, technological and replicable dimension."
            )}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   12. INSCRIPTION
───────────────────────────────────────────── */
export function RegistrationSection({ tr }: TrProps) {
  return (
    <SectionShell id="registration" bg="bg-cream" center>
      <div className="max-w-2xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Inscription", "Registration")}</Eyebrow>
        <h2 className="font-display text-3xl md:text-5xl mb-4">
          {tr("Rejoignez le Magal Tech Challenge", "Join the Magal Tech Challenge")}
        </h2>
        <p className="text-base opacity-80 mb-3 max-w-xl mx-auto">
          {tr(
            "Vous êtes étudiant, développeur, designer, entrepreneur, chercheur, professionnel ou startup ?",
            "Are you a student, developer, designer, entrepreneur, researcher, professional or startup?"
          )}
        </p>
        <div className="bg-white border border-navy/10 rounded-2xl p-6 inline-block shadow-sm mb-6">
          <img src={registrationQr} alt={tr("QR code du formulaire d'inscription", "Registration form QR code")} className="w-44 h-44 md:w-52 md:h-52 object-contain mx-auto" />
        </div>
        <div>
          <a href={REGISTRATION_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold px-7 py-3 rounded-full bg-gold text-navy text-sm">
            {tr("Accéder au formulaire d'inscription", "Open the registration form")}
          </a>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   13. DOMAINES D'INTERVENTION
───────────────────────────────────────────── */
export function DomainsSection({ tr }: TrProps) {
  return (
    <SectionShell id="domains" justifyStart>
      <div className="max-w-6xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Domaines d'intervention", "Focus areas")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-3">
          {tr("Huit chantiers d'innovation", "Eight innovation workstreams")}
        </h2>
        <p className="text-sm opacity-60 mb-10 max-w-2xl">
          {tr(
            "Conçues à partir des défis du Grand Magal de Touba, ces solutions ont vocation à être reproductibles pour tout grand rassemblement.",
            "Designed from the challenges of the Grand Magal de Touba, these solutions are meant to be replicable for any major gathering."
          )}
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {domainData.map((d) => (
            <div key={d.key} className="rounded-2xl overflow-hidden border border-navy/10 bg-white">
              <div className="h-36 w-full relative" style={{ backgroundImage: `url(${d.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
                <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 40%, #0E2A26CC 100%)" }} />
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

/* ─────────────────────────────────────────────
   14. PARTENAIRES
───────────────────────────────────────────── */
export function PartnersSection({ tr }: TrProps) {
  const categories = [
    { icon: FlaskConical, t: tr("Centres de recherche", "Research centers") },
    { icon: LandmarkIcon, t: tr("Institutions publiques", "Public institutions") },
    { icon: Building2, t: tr("Entreprises", "Companies") },
    { icon: Rocket, t: tr("Startups", "Startups") },
    { icon: Users, t: tr("Société civile", "Civil society") },
    { icon: Settings, t: tr("Partenaires techniques", "Technical partners") },
    { icon: Globe2, t: tr("Partenaires financiers", "Financial partners") },
    { icon: Sparkles, t: tr("Communautés d'innovation", "Innovation communities") },
  ];
  return (
    <SectionShell id="partners" bg="bg-navy" dark justifyStart>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("11 · Les partenaires", "11 · Partners")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Fédérer les forces vives de l'écosystème", "Bringing together the ecosystem's key players")}
        </h2>

        {/* UNCHK mise en avant */}
        <div className="flex items-center gap-6 p-6 rounded-2xl bg-white/[0.06] border border-gold/20 mb-8">
          <img src={unchkLogo} alt="UNCHK" className="h-16 object-contain flex-shrink-0" />
          <div>
            <div className="text-[11px] uppercase tracking-widest text-gold font-bold mb-2">
              {tr("Université Numérique Cheikh Hamidou Kane", "Cheikh Hamidou Kane Digital University")}
            </div>
            <p className="text-sm opacity-85 leading-relaxed">
              {tr(
                "Institution académique porteuse, elle accompagne la structuration de l'initiative et facilite les collaborations avec les différents acteurs.",
                "Lead academic institution, it accompanies the structuring of the initiative and facilitates collaboration with various stakeholders."
              )}
            </p>
          </div>
        </div>

        {/* Logos partenaires */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-4 mb-10">
          {partners.filter(p => p.name !== "UNCHK").map((p) => (
            <div key={p.name} className="aspect-square rounded-2xl border-2 border-dashed border-white/20 bg-white/[0.04] flex items-center justify-center p-4">
              {p.logo ? (
                <img src={p.logo} alt={p.name} className="w-full h-full object-contain" />
              ) : (
                <Landmark size={24} className="text-white/20" aria-label={p.name} />
              )}
            </div>
          ))}
        </div>

        {/* Catégories partenaires */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((c) => (
            <div key={c.t} className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.06]">
              <c.icon size={20} className="text-gold flex-shrink-0" />
              <span className="text-sm">{c.t}</span>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   15. POURQUOI DEVENIR PARTENAIRE ?
───────────────────────────────────────────── */
export function WhyPartnerSection({ tr }: TrProps) {
  const reasons = [
    { icon: Globe, t: tr("Soutenir l'innovation sénégalaise", "Support Senegalese innovation") },
    { icon: GraduationCap, t: tr("Accompagner les jeunes talents", "Support young talent") },
    { icon: Target, t: tr("Développer des solutions à fort impact social", "Develop high social impact solutions") },
    { icon: HandshakeIcon, t: tr("Renforcer la collaboration entre les acteurs", "Strengthen stakeholder collaboration") },
    { icon: Star, t: tr("Participer à une initiative porteuse d'avenir", "Be part of a forward-looking initiative") },
  ];
  return (
    <SectionShell id="why-partner">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("12 · Pourquoi devenir partenaire ?", "12 · Why become a partner?")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Rejoindre MTI, c'est contribuer à", "Joining MTI means contributing to")}
        </h2>
        <div className="space-y-4">
          {reasons.map((r) => (
            <div key={r.t} className="flex items-center gap-5 p-5 rounded-2xl bg-cream border border-navy/10">
              <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center flex-shrink-0">
                <r.icon size={20} className="text-gold" />
              </div>
              <div className="font-semibold">{r.t}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   16. IMPACT ATTENDU
───────────────────────────────────────────── */
export function ImpactSection({ tr }: TrProps) {
  const items = [
    { icon: Users, t: tr("Améliorer l'expérience des participants", "Improve participant experience") },
    { icon: Settings, t: tr("Renforcer l'efficacité organisationnelle", "Strengthen organizational efficiency") },
    { icon: Lightbulb, t: tr("Favoriser l'innovation locale", "Foster local innovation") },
    { icon: GraduationCap, t: tr("Promouvoir les talents sénégalais", "Promote Senegalese talent") },
    { icon: Sparkles, t: tr("Encourager les collaborations interdisciplinaires", "Encourage interdisciplinary collaboration") },
    { icon: Repeat2, t: tr("Développer des solutions reproductibles", "Develop replicable solutions") },
    { icon: Globe, t: tr("Contribuer au rayonnement du Sénégal dans l'innovation", "Contribute to Senegal's global innovation presence") },
  ];
  return (
    <SectionShell id="impact" bg="bg-navy" dark>
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("13 · Impact attendu", "13 · Expected impact")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">
          {tr("Sept impacts au service du Sénégal et au-delà", "Seven impacts for Senegal and beyond")}
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {items.map((c) => (
            <div key={c.t} className="flex items-center gap-4 p-5 rounded-2xl bg-cream/10">
              <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                <c.icon size={18} className="text-gold" />
              </div>
              <div className="font-medium text-sm">{c.t}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   17. REJOIGNEZ LE MOUVEMENT
───────────────────────────────────────────── */
export function JoinSection({ lang, tr }: TrProps) {
  const profiles = lang === "fr"
    ? ["Institution", "Entreprise", "Startup", "Chercheur", "Étudiant", "Organisation", "Partenaire technique", "Partenaire financier"]
    : ["Institution", "Company", "Startup", "Researcher", "Student", "Organization", "Technical partner", "Financial partner"];
  return (
    <SectionShell id="join" bg="bg-cream">
      <div className="max-w-5xl mx-auto w-full fade-up">
        <Eyebrow>{tr("14 · Rejoignez le mouvement", "14 · Join the movement")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-4">
          {tr("Construisons ensemble les solutions de demain", "Let's build tomorrow's solutions together")}
        </h2>
        <p className="text-base opacity-80 mb-10 max-w-2xl">
          {tr(
            "Vous êtes une institution, une entreprise, une startup, un chercheur, un étudiant, une organisation, un partenaire technique ou financier ?",
            "Are you an institution, company, startup, researcher, student, organization, technical or financial partner?"
          )}
        </p>
        <div className="flex flex-wrap gap-3 mb-10">
          {profiles.map((p) => (
            <div key={p} className="px-5 py-3 rounded-full border border-navy/20 bg-white text-sm font-medium">{p}</div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href={REGISTRATION_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 font-semibold px-7 py-3 rounded-full bg-navy text-cream">
            {tr("S'inscrire au Challenge", "Register for the Challenge")}
          </a>
          <a href="mailto:magaltechinitiation@gmail.com" className="inline-flex items-center justify-center gap-2 font-semibold px-7 py-3 rounded-full border border-navy/30 text-navy">
            {tr("Devenir partenaire", "Become a partner")}
          </a>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   CITATION DU PRÉSIDENT
───────────────────────────────────────────── */
export function PresidentQuoteSection({ tr }: TrProps) {
  return (
    <SectionShell id="president" bg="bg-cream">
      <div className="max-w-5xl mx-auto w-full fade-up grid md:grid-cols-[200px_1fr] gap-10 items-center">
        <div className="mx-auto md:mx-0">
          <img src={presidentPhoto} alt="S.E. Bassirou Diomaye Faye" className="w-40 md:w-full rounded-2xl shadow-lg object-cover" />
        </div>
        <div>
          <Quote size={32} className="text-gold mb-4" />
          <p className="font-display italic text-xl md:text-2xl leading-relaxed mb-6 text-navy">
            {tr(
              "Le Sénégal s'engage résolument sur la voie d'une nouvelle ère où le numérique se révèle être le moteur d'un développement inclusif et durable. Ma vision pour notre pays est claire : faire du Sénégal non seulement un pôle d'excellence technologique en Afrique de l'Ouest, mais aussi un hub incontournable sur l'ensemble du continent.",
              "Senegal is resolutely committed to a new era in which digital technology is the engine of inclusive and sustainable development. My vision for our country is clear: make Senegal not only a hub of technological excellence in West Africa, but also a key hub across the entire continent."
            )}
          </p>
          <div className="font-bold text-navy">S.E. Bassirou Diomaye Faye</div>
          <div className="text-sm opacity-60 mt-1">{tr("Président de la République du Sénégal", "President of the Republic of Senegal")}</div>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   CITATION DE L'INITIATEUR — Mouhamed Sène
   → Pour ajouter la vraie photo : importez-la dans src/assets/
     et remplacez la div placeholder par <img src={mouhamedPhoto} ... />
───────────────────────────────────────────── */
export function InitiatorSection({ tr }: TrProps) {
  return (
    <SectionShell id="initiator" bg="bg-navy" dark>
      <div className="max-w-5xl mx-auto w-full fade-up grid md:grid-cols-[220px_1fr] gap-10 items-center">

        <div className="mx-auto md:mx-0">
          <img
            src={mouhamedPhoto}
            alt="M. Mouhamed Sène"
            className="w-44 md:w-full rounded-2xl shadow-lg object-cover"
          />
        </div>

        <div>
          <div className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-2">
            {tr("L'initiateur", "The founder")}
          </div>
          <div className="font-bold text-xl mb-0.5 text-cream">M. Mouhamed Sène</div>
          <div className="text-sm text-gold-light mb-6">
            {tr(
              "Initiateur de Magal Tech Initiative · Digital Project Manager",
              "Founder of Magal Tech Initiative · Digital Project Manager"
            )}
          </div>
          <Quote size={28} className="text-gold mb-4" />
          <p className="font-display italic text-lg md:text-xl leading-relaxed text-cream opacity-95">
            {tr(
              "J'ai la conviction que les grands rassemblements religieux peuvent devenir de véritables laboratoires d'innovation. Avec Magal Tech Initiative, notre ambition est de rassembler les talents et les technologies afin de développer des solutions qui améliorent durablement l'organisation, l'expérience des participants et l'impact de ces événements.",
              "I am convinced that major religious gatherings can become true laboratories of innovation. With Magal Tech Initiative, our ambition is to bring together talent and technology to develop solutions that sustainably improve the organization, participant experience and impact of these events."
            )}
          </p>
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   MÉDIAS
───────────────────────────────────────────── */
const mediaItems: { src: string; caption: string; captionEn: string }[] = [];
export function MediaSection({ tr }: TrProps) {
  if (mediaItems.length === 0) return null;
  return (
    <SectionShell id="media" bg="bg-cream" justifyStart>
      <div className="max-w-6xl mx-auto w-full fade-up">
        <Eyebrow>{tr("Médias", "Media")}</Eyebrow>
        <h2 className="font-display text-4xl md:text-5xl mb-10">{tr("En images", "In pictures")}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {mediaItems.map((m, i) => (
            <div key={i} className="rounded-2xl overflow-hidden group relative">
              <img src={m.src} alt={tr(m.caption, m.captionEn)} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute inset-x-0 bottom-0 bg-navy/70 text-cream text-xs p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">{tr(m.caption, m.captionEn)}</div>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}

/* ─────────────────────────────────────────────
   CONCLUSION
───────────────────────────────────────────── */
export function ClosingSection({ tr, onPrint }: TrProps & { onPrint: () => void }) {
  return (
    <SectionShell id="closing" bg="bg-navy" dark center>
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `radial-gradient(circle at 50% 100%, #C8932B 0, transparent 50%)` }} />
      <div className="relative z-10 max-w-3xl mx-auto fade-up">
        <div className="flex items-center justify-center gap-6 mb-10">
          <MTIMark size={56} />
          <div className="w-px h-12 bg-white/20" />
          <img src={unchkLogo} alt="UNCHK" className="h-12 object-contain" />
        </div>
        <h2 className="font-display text-3xl md:text-5xl mb-4">
          {tr("MAGAL TECH INITIATIVE", "MAGAL TECH INITIATIVE")}
        </h2>
        <p className="text-base opacity-80 mb-2">
          {tr("Une vision née du Grand Magal de Touba.", "A vision born from the Grand Magal de Touba.")}
          <br />
          {tr("Pensée pour les grands rassemblements religieux et culturels.", "Designed for major religious and cultural gatherings.")}
        </p>
        <p className="font-display italic text-gold-light text-lg mt-4 mb-2">
          {tr("Construite par l'innovation. Portée par la collaboration.", "Built by innovation. Driven by collaboration.")}
        </p>
        <p className="text-xs opacity-50 italic mb-10">
          {tr(
            "Une initiative accompagnée par l'Université Numérique Cheikh Hamidou Kane (UN-CHK)",
            "An initiative supported by Cheikh Hamidou Kane Digital University (UN-CHK)"
          )}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href={REGISTRATION_FORM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full bg-gold text-navy">
            {tr("S'inscrire au Challenge", "Join the Challenge")}
          </a>
          <button onClick={onPrint} className="no-print inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-full border border-white/30 text-cream">
            <Download size={16} /> {tr("Télécharger le PDF", "Download PDF")}
          </button>
        </div>
      </div>
    </SectionShell>
  );
}
