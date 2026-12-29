# Portfolio — Mahandry Hery RANDRIAMALALA

## Structure publiée
Le site est servi depuis `public/` uniquement (déclaré dans `wrangler.toml`).
Il n'existe qu'une seule copie des ressources communes :
- `public/style.css`
- `public/app.js`
- `public/index.html`

Les pages sont chacune servies depuis leur dossier :
- `/` → `public/index.html`
- `/apropos` → `public/apropos/index.html`
- `/competences` → `public/competences/index.html`
- `/projets` → `public/projets/index.html`
- `/projet-001` → `public/projet-001/index.html`
- `/projet-002` → `public/projet-002/index.html`
- `/contact` → `public/contact/index.html`
- `/licence` → `public/licence/index.html`

## URL sans extension
`public/_redirects` redirige explicitement les anciennes URL `.html` vers les URL propres.
`html_handling = "drop-trailing-slash"` configure aussi les routes de dossiers sans slash final.

## Déploiement
Depuis la racine de ce dossier :
1. `npx wrangler login`
2. `npx wrangler deploy`

Le Worker ciblé est `mg` et les fichiers publiés proviennent exclusivement de `public/`.
