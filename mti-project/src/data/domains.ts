import {
  Recycle,
  Navigation,
  Radio,
  ShieldCheck,
  BookOpen,
  Truck,
  Wifi,
  HeartPulse,
} from "lucide-react";
import type { DomainItem, Partner } from "../types";

import dechetsImg from "../assets/domains/dechets.jpg";
import mobiliteImg from "../assets/domains/mobilite.jpg";
import informationImg from "../assets/domains/information.jpg";
import securiteImg from "../assets/domains/securite.jpg";
import educationImg from "../assets/domains/education.jpg";
import logistiqueImg from "../assets/domains/logistique.jpg";
import inclusionImg from "../assets/domains/inclusion.jpg";
import santeImg from "../assets/domains/sante.jpg";
import unchkLogo from "../assets/partners/unchk.png";

export const domainData: DomainItem[] = [
  {
    key: "dechets",
    icon: Recycle,
    title: "Gestion des déchets",
    titleEn: "Waste management",
    text: "Cartographie et signalement en temps réel des points de collecte pour un Magal plus propre.",
    textEn: "Real-time mapping and reporting of collection points for a cleaner Magal.",
    image: dechetsImg,
  },
  {
    key: "mobilite",
    icon: Navigation,
    title: "Orientation et mobilité",
    titleEn: "Wayfinding & mobility",
    text: "Itinéraires intelligents et information de circulation pour fluidifier les déplacements des pèlerins.",
    textEn: "Smart routes and traffic information to ease pilgrims' movements.",
    image: mobiliteImg,
  },
  {
    key: "information",
    icon: Radio,
    title: "Information et communication",
    titleEn: "Information & communication",
    text: "Diffusion fiable des annonces officielles et des alertes auprès de millions de pèlerins.",
    textEn: "Reliable distribution of official announcements and alerts to millions of pilgrims.",
    image: informationImg,
  },
  {
    key: "securite",
    icon: ShieldCheck,
    title: "Sécurité et surveillance",
    titleEn: "Safety & surveillance",
    text: "Outils de signalement et de coordination pour anticiper les risques et protéger les foules.",
    textEn: "Reporting and coordination tools to anticipate risks and protect crowds.",
    image: securiteImg,
  },
  {
    key: "education",
    icon: BookOpen,
    title: "Éducation",
    titleEn: "Education",
    text: "Sensibilisation et formation des jeunes pèlerins et bénévoles aux usages du numérique.",
    textEn: "Awareness and training of young pilgrims and volunteers in digital tools.",
    image: educationImg,
  },
  {
    key: "logistique",
    icon: Truck,
    title: "Logistique et coordination",
    titleEn: "Logistics & coordination",
    text: "Plateformes de coordination entre organisateurs, bénévoles et services d'urgence.",
    textEn: "Coordination platforms for organizers, volunteers and emergency services.",
    image: logistiqueImg,
  },
  {
    key: "inclusion",
    icon: Wifi,
    title: "Inclusion numérique",
    titleEn: "Digital inclusion",
    text: "Solutions accessibles pour connecter les pèlerins, y compris en zones à faible couverture.",
    textEn: "Accessible solutions to connect pilgrims, including in low-coverage areas.",
    image: inclusionImg,
  },
  {
    key: "sante",
    icon: HeartPulse,
    title: "Assistance santé",
    titleEn: "Health assistance",
    text: "Accès rapide aux dossiers médicaux d'urgence et orientation vers les postes de santé.",
    textEn: "Fast access to emergency medical records and guidance to health posts.",
    image: santeImg,
  },
];

/**
 * Partenaires potentiels. Pour insérer un logo, importez l'image en haut du
 * fichier (ex: `import unchkLogo from "../assets/partners/unchk.png"`) puis
 * remplacez `logo: null` par `logo: unchkLogo`. Tant que `logo` est `null`,
 * un cadre vide réservé est affiché.
 */
export const partners: Partner[] = [
  { name: "UNCHK", logo: unchkLogo },
  { name: "Ville de Touba", logo: null },
  { name: "Sonatel", logo: null },
  { name: "Orange Digital Center", logo: null },
  { name: "DER/FJ", logo: null },
  { name: "Ministère du Numérique", logo: null },
  { name: "Huawei", logo: null },
  { name: "GIZ", logo: null },
  { name: "ADEPME", logo: null },
];
