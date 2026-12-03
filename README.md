# Jami — Beauté Malienne Moderne

![Aperçu de la page d'accueil de Jami](./docs/preview.png)

Plateforme e-commerce dédiée à la beauté malienne contemporaine : cosmétiques solaires formulés autour du beurre de karité et de l'huile de baobab, bijoux en laiton doré façonnés à la main et accessoires en soie inspirés des motifs graphiques du Mali.

## Fonctionnalités

- **Accueil éditorial** : bannière plein cadre, carrousel des pièces populaires et accès direct aux trois univers (`Cosmétiques`, `Bijoux`, `Accessoires`).
- **Catalogue interactif (`/produits`)** : filtrage par catégorie synchronisé dans l'URL (`?categorie=`), recherche instantanée et tri par tarif croissant ou décroissant.
- **Fiches produits détaillées** : modale dédiée présentant la description complète, les matières ou ingrédients, le format, le stock disponible et un sélecteur de quantité.
- **Panier latéral persistant** : mise à jour des quantités bornée au stock, suppression d'articles, calcul du sous-total en FCFA et fermeture au clavier (`Escape`).
- **Tunnel de commande (`/checkout` → `/confirmation`)** : validation des coordonnées client, choix du règlement mobile (**Orange Money** ou **Wave**) et génération d'un récapitulatif de commande avec numéro de référence.

## Identité visuelle & typographie

- **Palette sombre obsidienne & or** : fond principal `#120F0C`, surfaces `#1D1814`, texte parchemin `#F7F3EC` et accent or `#D9B05B` calibrés pour des contrastes conformes WCAG AA.
- **Typographie** :
  - `Bodoni Moda` pour le logotype `JAMI` (en-tête et pied de page monumental) et les titres principaux.
  - `Jost` pour la lisibilité des textes courants, de la navigation, des formulaires ainsi que des prix, totaux et chiffres clés (`lining-nums tabular-nums`).

## Stack technique

- **React 18** + **TypeScript** (`strict: true`)
- **Vite** + **Tailwind CSS**
- **React Router DOM** (chargement paresseux des routes secondaires)
- **Zustand** (gestion et persistance locale du panier et des commandes)
- **Radix UI** (`Dialog`, `Toast`, `Label`, `Slot`) + **Lucide React**
- **Vitest** + **Testing Library** (`jsdom`)

## Structure du projet

```text
├── docs/
│   └── preview.png               # Capture de la page d'accueil (1440x900)
├── public/
│   ├── images/                   # Visuels éditoriaux et produits optimisés en WebP
│   ├── favicon.ico / favicon.svg # Icônes Jami
│   ├── og-image.png              # Aperçu OpenGraph / Twitter Card
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/               # Composants UI, panier latéral, modale produit, checkout
│   ├── data/                     # Catalogue produits et configuration des catégories
│   ├── hooks/                    # Hooks utilitaires (mobile, toasts)
│   ├── pages/                    # Index, Products, Checkout, Confirmation, Contact, NotFound
│   ├── store/                    # Store Zustand (panier et commandes)
│   ├── types/                    # Interfaces TypeScript
│   └── utils/                    # Formatage FCFA et repli d'images
└── index.html
```

## Installation et commandes

```bash
npm install
npm run dev
```

| Commande | Description |
|---|---|
| `npm run dev` | Lance le serveur de développement local (`http://localhost:8080`) |
| `npm run typecheck` | Vérifie le typage TypeScript en mode strict |
| `npm run lint` | Exécute ESLint sur l'ensemble des sources |
| `npm test` | Lance la suite de tests unitaires et d'intégration Vitest |
| `npm run build` | Génère le bundle de production optimisé dans `dist/` |
| `npm run preview` | Prévisualise localement le build de production |
