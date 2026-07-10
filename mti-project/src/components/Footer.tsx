import { Mail } from "lucide-react";
import { MTIMark } from "./Marks";
import type { Lang } from "../types";

interface FooterProps {
  lang: Lang;
  tr: (fr: string, en: string) => string;
}

/* ── Icônes SVG des réseaux sociaux ── */
function TikTokIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.67a8.16 8.16 0 0 0 4.77 1.52V6.74a4.85 4.85 0 0 1-1-.05z"/>
    </svg>
  );
}
function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  );
}
function LinkedInIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}
function FacebookIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

const socials = [
  {
    name: "TikTok",
    icon: TikTokIcon,
    url: "https://www.tiktok.com/@magal.tech.initiative?_r=1&_t=ZS-97tshlxVB1I",
  },
  {
    name: "Instagram",
    icon: InstagramIcon,
    url: "https://www.instagram.com/magaltechinitiative?igsh=MWFoMnlzM25oZmtvZQ%3D%3D&utm_source=qr",
  },
  {
    name: "LinkedIn",
    icon: LinkedInIcon,
    url: "https://www.linkedin.com/company/magal-tech-initiative/",
  },
  {
    name: "Facebook",
    icon: FacebookIcon,
    url: "https://www.facebook.com/share/1LLmqgUdWP/?mibextid=wwXIfr",
  },
];

const EMAIL = "magaltechinitiation@gmail.com";

export function SocialBar() {
  return (
    <div className="no-print fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-3 hidden lg:flex">
      {socials.map((s) => (
        <a
          key={s.name}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          title={s.name}
          className="w-10 h-10 rounded-full bg-navy/80 hover:bg-gold transition-colors flex items-center justify-center text-cream hover:text-navy backdrop-blur"
        >
          <s.icon size={18} />
        </a>
      ))}
      <a
        href={`mailto:${EMAIL}`}
        title={EMAIL}
        className="w-10 h-10 rounded-full bg-navy/80 hover:bg-gold transition-colors flex items-center justify-center text-cream hover:text-navy backdrop-blur"
      >
        <Mail size={18} />
      </a>
    </div>
  );
}

export function Footer({ tr }: FooterProps) {
  return (
    <footer className="bg-navy text-cream py-12 px-6 md:px-20">
      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-10">

        {/* Logo + identité */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <MTIMark size={44} />
            <div>
              <div className="font-bold text-sm">Magal Tech Initiative</div>
              <div className="text-xs opacity-50">2026</div>
            </div>
          </div>
          <p className="text-xs opacity-60 leading-relaxed">
            {tr(
              "Né du Grand Magal de Touba. Ouvert à tous les grands rassemblements religieux et culturels.",
              "Born from the Grand Magal de Touba. Open to all major religious and cultural gatherings."
            )}
          </p>
        </div>

        {/* Contact & réseaux */}
        <div>
          <div className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-4">
            {tr("Contact & Réseaux", "Contact & Social")}
          </div>
          <a
            href={`mailto:${EMAIL}`}
            className="flex items-center gap-2 text-sm opacity-80 hover:opacity-100 hover:text-gold transition-colors mb-4"
          >
            <Mail size={15} /> {EMAIL}
          </a>
          <div className="flex flex-wrap gap-3 mt-2">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                title={s.name}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-navy transition-colors flex items-center justify-center text-cream"
              >
                <s.icon size={17} />
              </a>
            ))}
          </div>
        </div>

        {/* Porteurs */}
        <div>
          <div className="text-[11px] uppercase tracking-widest text-gold font-semibold mb-4">
            {tr("Porteur & Partenaire académique", "Lead & Academic partner")}
          </div>
          <div className="text-sm font-semibold mb-1">Sen Digital Innovation</div>
          <div className="text-xs opacity-60 mb-3">
            {tr("Porteur officiel", "Official lead")}
          </div>
          <div className="text-sm font-semibold mb-1">
            {tr("Université Numérique", "Cheikh Hamidou Kane")}
          </div>
          <div className="text-xs opacity-60">
            {tr("Cheikh Hamidou Kane — Partenaire académique", "Digital University — Academic partner")}
          </div>
        </div>

      </div>

      <div className="max-w-5xl mx-auto border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs opacity-40">
        <span>© 2026 Magal Tech Initiative · Sen Digital Innovation</span>
        <span>{tr("Tous droits réservés", "All rights reserved")}</span>
      </div>
    </footer>
  );
}
