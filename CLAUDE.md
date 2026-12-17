# alexislam25 — notes for Claude

- Live at https://alexislam25.com (GitHub Pages, branch `main`, root; `CNAME` holds the domain — keep it).
- DNS is at Porkbun (4 A records to GitHub Pages + `www` CNAME to anthodupre.github.io). Nothing to change there.
- The owner reads everything as a Safari web app on iPhone: design and test for iOS Safari / WebKit first.
  No zoom, no sideways sliding: the page must stay exactly screen-wide.
- The owner has no coding experience: explain steps one at a time, in plain words.
- Push to `main` to publish (the site updates about a minute later).
- DEV code: BURGER (every page: gear button > DEV).

## Site « Coach » (depuis le 17 déc. 2026)
- `index.html` : accueil avec 3 liens. Petit menu Training / Meal prep / Recettes en haut de chaque page.
- `training/` : Coach gym maison, 20 semaines, 100 % visuel. React 18 + htm, sans build. Code dans `training/app.js`.
  Sauvegarde localStorage `coach-gym-v1`. Source d'origine : artifact claude.ai « Coach gym maison ».
- `repas/` : meal prep en 3 étapes (1 « + Ajouter » ses repas, 2 cocher les jours dans Épicerie, jours vides grisés, 3 liste), JS simple. Sauvegarde localStorage `repas-semaine-v2`.
- `recettes/` : seulement les recettes du menu (lu dans `repas-semaine-v2`) jusqu’à « Nouvelle semaine », DEV peut montrer toutes les recettes, recherche, ouvert/fermé gardé dans localStorage `recettes-v1`.
- `assets/recettes-data.js` : données partagées par repas et recettes (épicerie `I`, catégories `CAT`, recettes `R`, choix `SL`).
- `assets/repas.css` : style partagé repas + recettes. `assets/vendor/` : React, ReactDOM, htm hébergés ici (pas de CDN).
- Tout est sauvegardé par appareil/navigateur, pas synchronisé entre le téléphone et l'ordi.
- Retiré : l'ancienne page « Dupes vs originaux » et son icône flacon (dans l'historique git, commit a6ab976).
  L'ancien outil `/dameur/` aussi (commit 2466197).

## Suivi (hors de ce repo)

Le lien « Suivi » du menu pointe vers l'artifact Claude « Suivi Coach » (https://claude.ai/artifact/Jo8KAyqgJQ3hpcY75VC1e9). Sa base de données : collection `jours` (un document par date AAAA-MM-JJ : seance, marche, pas, ressenti 1-5, poids, note) et document `reglages/plan` (debut = lundi de la semaine 1). Lecture et écriture réservées au propriétaire. Ne jamais mettre de jeton ou de clé dans le code de ce site.
