# BLACK CLOVER AVENOR

Site web communautaire inspiré des univers de fantasy magique. Projet original : tous les textes, personnages, guildes, magies et illustrations (SVG) sont des créations originales — aucune ressource protégée n'est utilisée, et le projet n'est pas affilié aux détenteurs de la licence Black Clover.

## Stack technique

- **Vite 5** — build et serveur de dev
- **React 18 + React Router 6** — SPA multipages avec transitions
- **CSS pur** — design system maison (tokens, cartes, effets), aucune dépendance UI

## Lancement

### Windows (script automatique)

Double-cliquez sur **`start.cmd`** (ou exécutez-le depuis un terminal) : il vérifie Node.js/npm, installe les dépendances au premier lancement, puis démarre le serveur de développement.

### Manuel (Windows / macOS / Linux)

```bash
npm install
npm run dev        # serveur de développement (http://localhost:5173)
npm run build      # build de production dans dist/
npm run preview    # sert le build de production (http://localhost:4173)
```

## Variables d'environnement

Copier `.env.example` vers `.env` :

| Variable            | Rôle                                                                 | Par défaut            |
| ------------------- | -------------------------------------------------------------------- | --------------------- |
| `VITE_API_URL`      | URL d'une future API de contenu. Si vide, les données locales de `src/data/` sont utilisées. | vide |
| `VITE_DISCORD_URL`  | Invitation du serveur Discord. Si vide, un message indique clairement comment configurer le lien. | `#` |

## Structure du projet

```
├── index.html                  # Entrée HTML (fonts, meta)
├── public/favicon.svg          # Favicon (trèfle original)
├── src/
│   ├── main.jsx                # Point d'entrée React + routeur
│   ├── App.jsx                 # Routes + layout + scroll-to-top
│   ├── styles/                 # Design system
│   │   ├── tokens.css          # Couleurs, typographies, ombres, rayons
│   │   ├── base.css            # Reset, fond, typographie, accessibilité
│   │   ├── components.css      # Boutons, cartes, filtres, états, stats
│   │   └── pages.css           # Header, hero, footer, news, CTA, admin
│   ├── data/                   # Contenus éditables (source unique)
│   │   ├── site.js             # Nom, accroche, nav, fonctionnalités
│   │   ├── univers.js          # Histoire, règles, lieux, glossaire
│   │   ├── grimoires.js        # Grimoires + catégories
│   │   ├── magies.js           # Magies + catégories
│   │   ├── guildes.js          # Guildes + membres
│   │   ├── personnages.js      # Personnages + catégories
│   │   └── actualites.js       # Actualités + catégories
│   ├── services/
│   │   └── contentService.js   # Couche d'accès aux contenus (seam API)
│   ├── hooks/
│   │   └── useContent.js       # Chargement async, reveal, header scroll
│   ├── components/
│   │   ├── layout/             # Header, Footer
│   │   ├── ui/                 # SectionHead, cartes, toolbar, états, stats
│   │   └── effects/            # Particules canvas, glyphes SVG originaux
│   ├── pages/                  # 8 pages + 6 pages de détail + 404
│   └── admin/Admin.jsx         # Espace admin (architecture, non fonctionnel)
```

## Fonctionnalités réellement implémentées et testées

- **8 pages** : Accueil (hero animé, particules, présentation, actualités, CTA), Univers (histoire, règles, lieux, glossaire), Grimoires, Magies, Guildes, Personnages, Actualités, Communauté.
- **6 pages de détail** (`/grimoires/:id`, `/magies/:id`, `/guildes/:id`, `/personnages/:id`, `/actualites/:id`) avec héros illustré, caractéristiques, barres de stats animées.
- **Recherche** dans grimoires, magies, guildes, personnages et actualités (nom, description, sorts, magie, guilde).
- **Filtres par catégorie** : magies, grimoires, personnages, actualités.
- **États de chargement / vide / erreur** élégants avec animation.
- **Animations** : révélations au scroll (IntersectionObserver), particules canvas (pause hors écran, respect de `prefers-reduced-motion`), transitions de pages, lueur au survol suivant le curseur, hero animé.
- **Responsive** : header burger plein écran sous 1080 px, grilles fluides, footer adaptatif.
- **Accessibilité** : lien d'évitement, focus visibles, aria-labels, contrastes soignés.
- **404** personnalisée.

## Ce qui reste à connecter (non simulé)

- **Espace administrateur** (`/administration`) : la route et l'architecture sont préparées, mais **aucune authentification ni aucun stockage ne sont opérationnels**. Aucun formulaire factice n'est affiché. Pour la rendre fonctionnelle : backend d'authentification (sessions/tokens), stockage persistant, endpoints d'écriture sécurisés, puis interface d'édition.
- **API de contenu** : renseigner `VITE_API_URL` pour servir les contenus depuis un backend au lieu de `src/data/` — aucune modification de page n'est nécessaire grâce à `contentService.js`.
- **Bouton Discord** : définir `VITE_DISCORD_URL` avec l'invitation réelle du serveur.

## Modifier les contenus

Tous les textes et fiches sont dans `src/data/*.js` : ajouter un objet dans le tableau correspondant suffit (l'id, en kebab-case, doit être unique — il sert d'URL de détail). Les catégories sont définies dans le même fichier (`magicCategories`, `grimoireCategories`, `characterCategories`, `newsCategories`) et alimentent automatiquement les filtres.
