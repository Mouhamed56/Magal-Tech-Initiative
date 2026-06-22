import { useState } from "react";
import type { Lang } from "../types";

export function useLang() {
  const [lang, setLang] = useState<Lang>("fr");
  const toggle = () => setLang((l) => (l === "fr" ? "en" : "fr"));
  const tr = (fr: string, en: string) => (lang === "fr" ? fr : en);
  return { lang, toggle, tr };
}
