import type { LucideIcon } from "lucide-react";
export type Lang = "fr" | "en";
export type SectionId =
  | "cover" | "founder-quote" | "about" | "wider-vision" | "definition"
  | "context" | "vision" | "objectives" | "challenges" | "approach"
  | "challenge" | "registration" | "domains" | "president" | "initiator" | "partners"
  | "why-partner" | "impact" | "join" | "media" | "closing";
export interface DomainItem {
  key: string; icon: LucideIcon;
  title: string; titleEn: string;
  text: string; textEn: string;
  image: string;
}
export interface Partner { name: string; logo: string | null; }
