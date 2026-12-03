import { Product } from "@/types";

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Rouge à lèvres doré",
    description:
      "Ce rouge à lèvres longue tenue offre une finition métallique dorée qui capte la lumière pour un éclat raffiné.",
    details:
      "Formule enrichie en beurre de karité du Mali et cires végétales pour préserver l'hydratation des lèvres tout au long de la journée.",
    format: "Tube 3,8 g",
    price: 8500,
    image: "/images/lipstick.webp",
    category: "cosmetics",
    featured: true,
    stock: 15,
    createdAt: "2026-01-15T10:00:00.000Z",
  },
  {
    id: "2",
    name: "Bracelet tressé traditionnel",
    description:
      "Bracelet tressé à la main avec des motifs traditionnels maliens, pensé pour sublimer vos tenues quotidiennes.",
    details:
      "Laiton doré travaillé par tressage souple, bordures polies à la main et ouverture ajustable sans fermoir fragile.",
    format: "Taille ajustable — largeur 1,6 cm",
    price: 5000,
    image: "/images/bracelet.webp",
    category: "jewelry",
    featured: true,
    stock: 20,
    createdAt: "2026-01-16T10:00:00.000Z",
  },
  {
    id: "3",
    name: "Huile scintillante pour le corps",
    description:
      "Cette huile nourrissante laisse un voile satiné et lumineux sur la peau pour un éclat naturel immédiat.",
    details:
      "Mélange d'huile de baobab pressée à froid, sésame doré et nacres minérales fines sans effet gras.",
    format: "Flacon verre 100 ml",
    price: 12000,
    image: "/images/oil.webp",
    category: "cosmetics",
    featured: true,
    stock: 10,
    createdAt: "2026-01-17T10:00:00.000Z",
  },
  {
    id: "4",
    name: "Boucles d'oreilles spirales",
    description:
      "Boucles d'oreilles en laiton doré au motif spirale inspiré des parures peules et mandingues.",
    details:
      "Métal léger martelé à la main pour un porté confortable toute la journée avec tige hypoallergénique.",
    format: "Paire — hauteur 4,5 cm",
    price: 7500,
    image: "/images/earrings.webp",
    category: "jewelry",
    featured: true,
    stock: 12,
    createdAt: "2026-01-18T10:00:00.000Z",
  },
  {
    id: "5",
    name: "Foulard en soie imprimé",
    description:
      "Foulard en soie aux motifs géométriques ocre, ivoire et bronze, idéal en nouage tête ou autour du cou.",
    details:
      "Twill de soie fluide à bords roulottés, inspiré des rythmes graphiques du bogolan contemporain.",
    format: "Carré 90 × 90 cm",
    price: 9000,
    image: "/images/scarf.webp",
    category: "accessories",
    featured: false,
    stock: 8,
    createdAt: "2026-01-19T10:00:00.000Z",
  },
  {
    id: "6",
    name: "Palette de fards à paupières",
    description:
      "Palette de 12 teintes allant des tons neutres satinés aux ocres et bronzes intenses haute pigmentation.",
    details:
      "Textures poudre-crème faciles à estomper au doigt ou au pinceau, adaptées à toutes les carnations.",
    format: "12 × 1,4 g avec miroir",
    price: 15000,
    image: "/images/palette.webp",
    category: "cosmetics",
    featured: false,
    stock: 7,
    createdAt: "2026-01-20T10:00:00.000Z",
  },
];
