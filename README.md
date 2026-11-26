# Portfolio — Benjamin Berthet

Site portfolio personnel construit avec **React**, **TypeScript**, **Vite** et **Material UI**.

## Développement

```bash
npm install
npm run dev
```

## Modifier le contenu

Tout le contenu (résumé, expériences, compétences, formation) se trouve dans
[`src/data/profile.ts`](src/data/profile.ts). Les couleurs sont dans [`src/theme.ts`](src/theme.ts).

## Déploiement sur GitHub Pages

Le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) build et publie le site
à chaque push sur `main`.

1. Créer un dépôt GitHub (ex. `<utilisateur>.github.io` pour une URL racine, ou `portfolio`).
2. Pousser le code sur la branche `main`.
3. Dans **Settings → Pages → Build and deployment**, choisir **Source : GitHub Actions**.

Le site est servi avec des chemins relatifs (`base: './'`), il fonctionne donc
dans les deux cas sans configuration supplémentaire.
