# Jami — Beauté Malienne Moderne (Démo Portfolio)

Vitrine e-commerce de démonstration réalisée pour le portfolio de Kalifa (Oshun Web Studio).

> **Avertissement :** Ce site est un projet de démonstration portfolio. Il ne s'agit pas d'une boutique commerciale active : aucune commande réelle n'est expédiée et aucun paiement réel n'est traité. Les coordonnées Orange Money et Wave affichées sont purement fictives.

## Stack technique

- **React 18** + **TypeScript** (mode strict)
- **Vite** + **Tailwind CSS**
- **React Router DOM** (chargement paresseux des routes)
- **Zustand** (panier et commandes simulées persistés localement)
- **Lucide React** + **Vitest** / **Testing Library**

## Fonctionnalités principales

- Bandeau permanent rappelant qu'il s'agit d'une démonstration portfolio
- Identité typographique éditoriale : `Bodoni Moda` pour le logotype `JAMI` et les grands titres, et `Jost` pour l'ensemble des textes courants, interfaces, ainsi que les prix, totaux et chiffres en grand format
- Catalogue filtrable par catégorie via l'URL (`/produits?categorie=...`), recherche instantanée et tri par prix
- Modale de fiche produit détaillée avec sélection de quantité et gestion du stock
- Panier latéral interactif, tunnel de commande simulé et récapitulatif de confirmation
- Thème sombre éditorial (obsidienne et or) avec contrastes conformes WCAG AA

## Commandes

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
```
