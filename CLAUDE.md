# CLAUDE.md

« Les recettes de Camille » : app web de recettes, publiée par GitHub Pages sur https://cameux.github.io/carnet/ (branche `main`, racine du dépôt). Tout est en français ; répondre en français.

## Où modifier

| Fichier | Rôle |
|---|---|
| `source/recettes.html` | **la source de l'app** : interface, styles, logique (import, photos, échelle des quantités…). C'est presque toujours ici qu'on modifie. |
| `firebase.js` | branche l'app sur Firebase : connexion Google, Firestore (`recettes/<id>`, photos dans `photos/<id>`), Gemini (import par photo ou lien). Imite `window.claude.use()` pour que `source/recettes.html` tourne aussi hors de claude.ai. |
| `config.js` | configuration publique Firebase et modèles Gemini (`MODELE_IA`, `MODELE_SECOURS`). |
| `construire.py` | fabrique `index.html` à partir de `source/recettes.html` (en-tête, écran de connexion, chargement de `firebase.js`). |
| `index.html` | **fichier généré** : ne jamais le modifier à la main. |
| `manifest.webmanifest`, icônes | installation sur l'écran d'accueil. |

## Après chaque modification

1. `python3 construire.py` (régénère `index.html`).
2. Vérifier la syntaxe si Node est là : `node --check firebase.js`.
3. Commiter `index.html` avec la source. Une GitHub Action (`.github/workflows/construire.yml`) régénère aussi `index.html` à chaque push sur `main` si on l'a oublié.
4. Ce qui arrive sur `main` est en ligne environ une minute plus tard. Depuis une session cloud, pousser sur une branche, ouvrir une pull request, puis la fusionner (squash) pour publier : Camille a demandé que les modifications faites à sa demande soient fusionnées sans lui redemander. Lui dire ensuite ce qui est en ligne et ce qu'il reste à vérifier sur son téléphone.

## Règles

- Les données (recettes, photos) sont dans Firestore, jamais dans ce dépôt. Le dépôt est **public** : n'y mettre ni adresse e-mail, ni sauvegarde, ni recette.
- Les règles d'accès Firestore (compte Google de Camille seulement) se règlent dans la console Firebase, pas ici.
- Import par lien : une recette n'est acceptée que si Gemini a réellement lu la page (`urlContextMetadata` en SUCCESS) ; sinon message d'erreur. Ne jamais assouplir : Camille ne veut pas de recette inventée.
- Photos à l'import : photo d'aperçu de la page (microlink.io), sinon adresse donnée par Gemini, sinon découpage de la photo du plat (import par photo), sinon photo libre Wikimedia Commons avec crédit (`photoCredit`).
- Écran de chargement : fiches grises (`#sqGrid`) jusqu'à ce que les photos du haut de la liste soient prêtes (2,5 s au plus).
- Tester sur mobile (375 px de large) : c'est l'usage principal.
- `node source/test_echelle.js <dossier de recettes .json> <facteur>` teste le moteur de mise à l'échelle des quantités.
