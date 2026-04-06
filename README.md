# 🎨 Portfolio SAE 401 — Next.js + MUI Toolpad

Application web de gestion de portfolio professionnel développée dans le cadre de la SAE 401.

## 🛠 Stack technique

| Couche | Technologie |
|--------|------------|
| Framework | Next.js 14 (App Router) |
| Langage | TypeScript |
| UI Admin | MUI Toolpad Core (CRUD, DashboardLayout) |
| UI Public | CSS Modules custom (style Magic Portfolio) |
| Auth | JWT via `jose` + cookies httpOnly |
| Données | Store en mémoire (API Routes) |

---


## 🔐 Authentification

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Administrateur | `admin@portfolio.fr` | `admin123` |

> Pour changer les identifiants, créez un fichier `.env.local` :
> ```env
> ADMIN_EMAIL=votre@email.fr
> ADMIN_PASSWORD=votre_mot_de_passe
> JWT_SECRET=votre_secret_jwt_tres_long
> ```

---

## 📁 Structure du projet

```
src/
├── app/
│   ├── (portfolio)/          # Pages publiques du portfolio
│   │   ├── layout.tsx        # Navigation publique
│   │   ├── page.tsx          # Page d'accueil (Hero + Projets + Skills)
│   │   ├── work/page.tsx     # Liste complète des projets
│   │   └── about/page.tsx    # CV / À propos
│   │
│   ├── login/page.tsx        # Page de connexion admin
│   │
│   ├── admin/                # Interface d'administration
│   │   ├── layout.tsx        # DashboardLayout Toolpad Core
│   │   ├── page.tsx          # Dashboard avec statistiques
│   │   ├── projects/[[...segments]]/page.tsx    # CRUD Projets
│   │   ├── skills/[[...segments]]/page.tsx      # CRUD Compétences
│   │   ├── experiences/[[...segments]]/page.tsx # CRUD Expériences
│   │   ├── education/[[...segments]]/page.tsx   # CRUD Formations
│   │   └── profile/page.tsx  # Édition des infos personnelles
│   │
│   └── api/                  # API Routes (backend simulé)
│       ├── auth/login/       # POST — connexion
│       ├── auth/logout/      # POST — déconnexion
│       ├── projects/         # GET (liste), POST (créer)
│       ├── projects/[id]/    # GET, PUT, DELETE
│       ├── skills/           # GET, POST
│       ├── skills/[id]/      # GET, PUT, DELETE
│       ├── experiences/      # GET, POST
│       ├── experiences/[id]/ # GET, PUT, DELETE
│       ├── education/        # GET, POST
│       ├── education/[id]/   # GET, PUT, DELETE
│       └── profile/          # GET, PUT
│
├── lib/
│   ├── store.ts              # Store de données en mémoire
│   └── auth.ts               # Utilitaires JWT / session
│
└── middleware.ts             # Protection des routes /admin
```

---

## 🌐 Pages & Routes

### Portfolio public

| URL | Description |
|-----|-------------|
| `/` | Accueil : Hero, projets en vedette, aperçu skills |
| `/work` | Tous les projets |
| `/about` | CV : bio, expériences, formations, compétences |

### Administration

| URL | Description |
|-----|-------------|
| `/login` | Page de connexion |
| `/admin` | Dashboard avec statistiques |
| `/admin/projects` | Liste des projets |
| `/admin/projects/new` | Créer un projet |
| `/admin/projects/:id` | Voir un projet |
| `/admin/projects/:id/edit` | Modifier un projet |
| `/admin/skills` | Liste des compétences (idem pattern CRUD) |
| `/admin/experiences` | Liste des expériences |
| `/admin/education` | Liste des formations |
| `/admin/profile` | Éditer les informations personnelles |

---

## 🔧 Personnalisation

### Modifier le contenu initial

Éditez `src/lib/store.ts` pour modifier les données de démarrage (projets, compétences, etc.).

### Connecter une vraie base de données

Remplacez les méthodes du `store` dans `src/lib/store.ts` par des appels à votre ORM (Prisma, Drizzle...) ou API externe.

### Modifier le design public

Le CSS global est dans `src/app/globals.css` — toutes les variables de couleur/typographie sont en CSS custom properties dans `:root`.

---

## 🚢 Déploiement Vercel (BONUS)

1. Pushez votre code sur GitHub
2. Importez le repo sur [vercel.com](https://vercel.com/new)
3. Ajoutez les variables d'environnement dans les settings Vercel
4. Deploy !

---

## 👥 Auteurs

Projet réalisé dans le cadre de la **SAE 401**
