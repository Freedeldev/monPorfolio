# Portfolio Freedel AVOCE

Portfolio premium construit avec React, TypeScript, TailwindCSS, Framer Motion
et Lucide React. Le positionnement met en avant le développement web, Linux,
les systèmes, le cloud engineering et la cybersécurité.

## Architecture

```txt
src/
  App.tsx                      Assemblage des sections et logique de navigation
  data/portfolio.ts            Contenu éditable du portfolio
  components/TypewriterRoles.tsx
  components/portfolio/
    BackgroundFX.tsx           Fond animé discret et particules
    Navbar.tsx                 Navigation fixe, mobile menu, theme toggle
    LoadingScreen.tsx          Écran de chargement
    TerminalWindow.tsx         Terminal Linux animé
    SectionHeader.tsx          Titre réutilisable de section
    SkillMatrix.tsx            Cartes de compétences avec barres animées
    ProjectShowcase.tsx        Grille de projets
    JourneySection.tsx         Timeline de progression
    ContactSection.tsx         Formulaire mailto et réseaux sociaux
    FooterPremium.tsx          Footer
```

## Lancer en local

```bash
npm install
npm run dev
```

## Vérifier la production

```bash
npm run lint
npm run build
npm run preview
```

## Déployer sur Vercel

1. Importer le dossier `frontend` depuis GitHub dans Vercel.
2. Choisir le framework preset `Vite`.
3. Garder `npm run build` comme build command.
4. Garder `dist` comme output directory.
5. Déployer, puis mettre à jour les URL de production dans `index.html`,
   `public/sitemap.xml` et `src/data/portfolio.ts` si le domaine change.

Le fichier `vercel.json` contient déjà la réécriture SPA vers `index.html` et
des headers de cache pour les assets générés.
