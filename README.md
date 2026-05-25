# Portfolio Freedel AVOCE

Portfolio React + TypeScript prêt pour Vercel, avec SEO statique, assets sociaux, sitemap, robots.txt et configuration de rewrite SPA.

## Lancer en local

```bash
npm install
npm run dev
```

## Vérifier la production

```bash
npm run build
npm run preview
```

## Déploiement Vercel

1. Importer ce dossier `frontend` dans Vercel.
2. Build command : `npm run build`
3. Output directory : `dist`
4. Framework preset : `Vite`

## Données réelles

Le contenu principal se trouve dans `src/data/portfolio.ts`. Les champs `email`, `phone` et `whatsapp` sont volontairement vides pour ne pas inventer de contact. Une fois les vraies coordonnées disponibles, les renseigner dans ce fichier et mettre à jour l’URL de production dans :

- `index.html`
- `public/robots.txt`
- `public/sitemap.xml`
- `src/data/portfolio.ts`
