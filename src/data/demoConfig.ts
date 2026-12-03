import { ProductCategory } from "@/types";

export const DEMO_BANNER_TEXT =
  "Ceci n'est pas un vrai site — C'est juste une démo.";

export const DEMO_PAYMENT_ACCOUNTS = {
  orangeMoney: {
    label: "Orange Money",
    number: "70-00-00-00",
    shortCode: "OM",
  },
  wave: {
    label: "Wave",
    number: "71-00-00-00",
    shortCode: "W",
  },
} as const;

export interface CategoryMeta {
  id: ProductCategory;
  label: string;
  subtitle: string;
  image: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "cosmetics",
    label: "Cosmétiques",
    subtitle: "Soins solaires, huiles au karité et pigments lumineux",
    image: "/images/cosmetics.webp",
  },
  {
    id: "jewelry",
    label: "Bijoux",
    subtitle: "Laiton doré et pièces tressées inspirées de l'artisanat malien",
    image: "/images/jewelry.webp",
  },
  {
    id: "accessories",
    label: "Accessoires",
    subtitle: "Étoffes en soie imprimée et finitions contemporaines",
    image: "/images/accessories.webp",
  },
];
