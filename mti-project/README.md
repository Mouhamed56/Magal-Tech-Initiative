# Magal Tech Initiative — Vite + React + TypeScript

Vrai projet front-end, avec build optimisé (Vite), typage strict (TypeScript)
et Tailwind CSS compilé.

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```
puis ouvrir l'URL affichée dans le terminal (en général http://localhost:5173).

## Build de production

```bash
npm run build
npm run preview   # pour tester le build localement
```
Le résultat compilé est généré dans `dist/`, prêt à déployer (Netlify, Vercel,
GitHub Pages, ou tout hébergeur statique).

## Structure

```
src/
  assets/             images (logo, photo de couverture, 8 visuels de domaines)
  components/
    Layout.tsx        Eyebrow + SectionShell (cadre générique de section)
    Marks.tsx          logos MTI / Sen Digital Innovation
    Nav.tsx            barre de navigation + bouton FR/EN + export PDF
    Sections.tsx       les 10 sections de la présentation
  data/
    domains.ts         contenu des 8 domaines + liste des partenaires
  hooks/
    useLang.ts          gestion de la langue (FR/EN)
  App.tsx               assemblage des sections
  main.tsx               point d'entrée React
  index.css              Tailwind + animations
types.ts                  types partagés (DomainItem, Partner, Lang...)
```

## Insérer les logos des partenaires

Ouvrez `src/data/domains.ts`, en haut ajoutez vos imports :

```ts
import unchkLogo from "../assets/partners/unchk.png";
```

puis dans le tableau `partners`, remplacez `logo: null` par `logo: unchkLogo` :

```ts
export const partners: Partner[] = [
  { name: "UNCHK", logo: unchkLogo },
  ...
];
```

Placez les fichiers logo dans `src/assets/partners/`.

## Export PDF

Le bouton « Télécharger le PDF » déclenche l'impression du navigateur
(`window.print()`), avec une mise en page imprimable déjà configurée
(`@media print` dans `index.css`).
