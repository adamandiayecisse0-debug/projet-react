# 📚 BiblioTech — Gestion de Bibliothèque

Application frontend complète — **React + TypeScript + Tailwind CSS**  
Projet Dev Frontend 2025-2026 | Prof. M. SOUMARE

---

## 🚀 Installation & Lancement

```bash
npm install       # Installer les dépendances
npm run dev       # Serveur de développement → http://localhost:5173
npm run build     # Build de production (dossier dist/)
npm run preview   # Prévisualiser le build
```

---

## 📁 Structure du projet

```
src/
├── types/
│   └── index.ts            # Interfaces TypeScript (Book, Membre, Emprunt…)
├── data/
│   └── mockData.ts         # Données simulées typées
├── components/
│   ├── Navbar.tsx           # Barre de navigation (Landing Page)
│   ├── Sidebar.tsx          # Menu latéral responsive (Dashboard)
│   ├── Badge.tsx            # Badge de statut coloré
│   ├── StatCard.tsx         # Carte de statistique
│   └── Modal.tsx            # Modale réutilisable (CRUD)
├── pages/
│   ├── LandingPage.tsx      # Page d'accueil
│   ├── AuthPage.tsx         # Login / Inscription / Réinitialisation
│   ├── Dashboard.tsx        # Layout Dashboard (<Outlet />)
│   ├── DashboardHome.tsx    # Tableau de bord principal
│   ├── Catalogue.tsx        # Catalogue + CRUD livres
│   ├── Emprunts.tsx         # Emprunts actifs + CRUD
│   ├── Historique.tsx       # Historique avec filtres
│   └── Membres.tsx          # Membres + CRUD
├── App.tsx                  # Routing principal (routes protégées)
├── main.tsx                 # Point d'entrée React
└── index.css                # Tailwind + styles globaux
```

---

## 🌐 Déploiement

### Vercel (recommandé)
```bash
# 1. Pusher sur GitHub
# 2. Importer sur vercel.com → New Project
# 3. Framework preset: Vite → Deploy ✅
```

### Netlify
```
Build command  : npm run build
Publish dir    : dist
```

---

## ✅ Fonctionnalités

| Feature | Détail |
|---|---|
| TypeScript strict | Interfaces, types, props typés |
| React Router v6 | Routes imbriquées, routes protégées |
| Landing Page responsive | Hero, features, CTA, footer |
| Auth (3 écrans) | Login, Inscription, Reset |
| Validation formulaires | Email regex, force mot de passe, champs requis |
| Dashboard avec Outlet | 5 sous-pages via `<Outlet />` |
| Sidebar responsive | Burger menu + overlay mobile |
| CRUD Catalogue | Ajouter, éditer, supprimer livres |
| CRUD Emprunts | Nouvel emprunt, marquer rendu |
| CRUD Membres | Ajouter, éditer, supprimer membres |
| Historique filtré | Filtres par statut + recherche |
| Composants réutilisables | Badge, StatCard, Modal, Sidebar, Navbar |

---

## 🎨 Charte graphique

| Élément | Valeur |
|---|---|
| Vert primaire | `#1a3a2a` |
| Vert clair | `#2d6a4f` |
| Or accent | `#d4a853` |
| Crème | `#faf8f3` |
| Titre | Playfair Display (serif) |
| Corps | DM Sans (sans-serif) |
