# Portfolio — Mahandry Hery RANDRIAMALALA (V4)

## Pages publiques
- `/` : Accueil
- `/apropos` : À propos
- `/competences` : Compétences
- `/projets` : Catalogue des projets
- `/projet-001` : Fiche détaillée MadBet
- `/projet-002` : Fiche détaillée MadaEarn
- `/contact` : Contact
- `/licence` : Licence

Les fichiers `.html` historiques sont conservés en parallèle. Les routes propres sont servies par des dossiers contenant `index.html`.

## Déploiement Cloudflare Workers
Le dossier `public/` contient les assets du site. Le fichier `wrangler.toml` garde le nom du Worker `mg`.
Depuis le dossier du projet, exécuter `npx wrangler deploy` après authentification Cloudflare.

## Notes
- Les statuts et descriptions des projets sont formulés selon les informations disponibles et doivent être mis à jour si leur avancement change.
- Le blocage de copie dans le navigateur n'est qu'une dissuasion légère, pas une protection technique.
