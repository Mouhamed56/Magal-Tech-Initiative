import type { LucideIcon } from "lucide-react";

export type Lang = "fr" | "en";

export type SectionId =
  | "cover"
  | "context"
  | "vision"
  | "president"
  | "domains"
  | "challenge"
  | "solutions"
  | "impact"
  | "partners"
  | "governance"
  | "closing";

export interface DomainItem {
  key: string;
  icon: LucideIcon;
  title: string;
  titleEn: string;
  text: string;
  textEn: string;
  /** Chemin de l'image (import statique ou URL) */
  image: string;
}

export interface Partner {
  name: string;
  /** Chemin du logo. Laisser `null` pour afficher un cadre vide réservé. */
  logo: string | null;
}
