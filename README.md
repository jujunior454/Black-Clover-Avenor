# BLACK CLOVER AVENOR

Site web communautaire du serveur **GMod Black Clover RP** : vitrine immersive du projet + authentification Steam, candidatures/whitelist et profils joueurs.

Projet original : tous les textes, personnages, guildes, magies et illustrations (SVG) sont des créations originales — aucune ressource protégée n'est utilisée, et le projet n'est pas affilié aux détenteurs de la licence Black Clover.

## Architecture

```
├── index.html, src/          # Frontend : React 18 + Vite (SPA)
│   ├── context/AuthContext   # Session Steam (me / login / logout)
│   ├── pages/                # Vitrine + Connexion, Profil, Candidature
│   └── admin/Admin.jsx       # Console staff (candidatures)
├── server/                   # Backend : Node.js + Express
│   ├── src/steam.js          # Auth Steam OpenID 2.0 (sans dépendance externe)
│   ├── src/routes/auth.js    # /api/auth/steam, /return, /me, /logout
│   ├── src/routes/candidatures.js  # Whitelist : soumission, suivi, décisions
│   ├── src/db.js             # MySQL (prod) ou SQLite (dev/test)
│   ├── schema.sql            # Schéma MySQL / MariaDB à importer
│   └── test/integration.mjs  # Tests d'intégration (npm test)
└── start.cmd                 # Lancement local Windows (frontend)
```

Le build de production du frontend (`dist/`) est servi par le backend : un seul processus à déployer.

## Lancement en local

### Windows (script automatique)

Double-cliquez sur **`start.cmd`** : il vérifie Node.js/npm, installe les dépendances, puis démarre le frontend (http://localhost:5173) avec proxy API vers le backend.

### Manuel

```bash
# 1. Frontend
npm install
npm run dev            # http://localhost:5173

# 2. Backend (autre terminal)
cd server
cp .env.example .env   # puis remplir SESSION_SECRET au minimum
npm install
npm run dev            # API sur http://localhost:3000 (proxy Vite /api)
npm test               # tests d'intégration (SQLite automatique)
```

En dev, le frontend appelle `/api/...` qui est proxifié vers le backend. En production, le backend sert directement `dist/` : `cd server && npm start` (après `npm run build` à la racine).

## Authentification Steam

- **OpenID 2.0** : le site ne voit jamais votre mot de passe Steam ; Steam redirige vers `/api/auth/steam/return`, la réponse est vérifiée auprès de Steam (`check_authentication`), puis un compte local est créé/mis à jour (SteamID64) et une session cookie httpOnly est posée.
- **SteamID64 en** `ADMIN_STEAMIDS` (variables d'environnement) = rôle administrateur → accès à la console staff (`/administration`).
- **Clé Steam Web API** (optionnelle) : ajoute `STEAM_API_KEY` pour enrichir les profils (avatar, pseudo). Sans clé, tout fonctionne avec le SteamID64 seul. Obtenir la clé (gratuit, 2 min) : https://steamcommunity.com/dev/apikey → domaine du site.

## Variables d'environnement

### Frontend (racine, `.env`)

| Variable          | Rôle                                                    | Par défaut |
| ----------------- | ------------------------------------------------------- | ---------- |
| `VITE_API_BASE`   | URL de l'API si hébergée séparément (vide = même origine) | vide       |
| `VITE_DISCORD_URL`| Invitation Discord                                      | `#`        |
| `VITE_API_URL`    | API de contenu éditorial (future)                       | vide       |

### Backend (`server/.env`)

Voir `server/.env.example` : `SESSION_SECRET` (obligatoire), `PUBLIC_ORIGIN`, `FRONTEND_ORIGIN`, `DB_DRIVER` (`mysql` prod / `sqlite` dev), `DB_HOST/PORT/USER/PASSWORD/NAME`, `STEAM_API_KEY`, `ADMIN_STEAMIDS`.

## Base de données

```bash
mysql -u <user> -p <database> < server/schema.sql   # crée users + candidatures
```

- `users` : SteamID64, pseudo/avatar Steam (si clé API), rôle, dates.
- `candidatures` : formulaire whitelist (pseudo RP, âge, expérience, dispo, motivation), statut `pending/accepted/refused`, note staff.
- Le mode `sqlite` (dev/test) crée le même schéma automatiquement — ne pas l'utiliser en production.

## Déploiement (VPS + Cloudflare)

1. **VPS** : installer Node.js 20+, MySQL/MariaDB ; cloner le repo ; `npm run build` à la racine ; importer `server/schema.sql` ; remplir `server/.env` (`NODE_ENV=production`, `PUBLIC_ORIGIN=https://ton-domaine.fr`, `SESSION_SECRET`, `DB_DRIVER=mysql`, `ADMIN_STEAMIDS`) ; lancer avec **pm2** :
   ```bash
   npm install -g pm2
   cd server && npm install
   pm2 start src/index.js --name bca-site && pm2 save
   ```
2. **Cloudflare** : zone DNS du domaine → enregistrement `A` vers l'IP du VPS, **proxy activé** (nuage orange), SSL/TLS en mode **Full**. Le site reçoit alors HTTPS géré par Cloudflare (cookie de session en `Secure` automatiquement en production).
3. **Steam return URL** : Steam OpenID utilisera automatiquement `PUBLIC_ORIGIN` — rien à déclarer en avance.

## Ce qui est réel et testé

- Connexion Steam OpenID complète (génération d'URL, vérification serveur, sessions) — tests 8/8 sur les routes, incluant le rejet d'un `return_to` falsifié.
- Candidatures : validation serveur, anti-doublon (409), suivi joueur, décisions admin — tests 7/7 avec sessions simulées.
- Couche DB : création/maj utilisateur, rôles admin, cycle de vie candidature — tests 5/5.
- Vitrine : 8 pages + pages de détail, recherche/filtres, animations, responsive (tests 15/15 routes).

## Ce qui reste à connecter

- **Édition du contenu** (actualités, personnages, guildes, magies, grimoires) depuis la console admin : les endpoints d'écriture restent à créer côté API ; le frontend les consommera via `contentService.js` sans refonte.
- **Avatar/pseudo Steam** : actifs dès l'ajout de `STEAM_API_KEY`.
- **Statut du serveur GMod** (joueurs en ligne via A2S/query) : non implémenté.
