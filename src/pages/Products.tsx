import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailDialog } from "@/components/ProductDetailDialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CATEGORIES } from "@/data/demoConfig";
import { useStore } from "@/store";
import type { Product, ProductCategory } from "@/types";

type SortOption = "default" | "price-asc" | "price-desc";

const VALID_CATEGORIES = new Set<ProductCategory>([
  "cosmetics",
  "jewelry",
  "accessories",
]);

const Products = () => {
  const { products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<SortOption>("default");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const rawCategory = searchParams.get("categorie");
  const activeCategory: ProductCategory | null =
    rawCategory && VALID_CATEGORIES.has(rawCategory as ProductCategory)
      ? (rawCategory as ProductCategory)
      : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleCategoryChange = (category: ProductCategory | null) => {
    if (category === null) {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ categorie: category }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((product) => {
      const matchesCategory =
        activeCategory === null || product.category === activeCategory;
      const matchesQuery =
        query === "" ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortOrder === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, activeCategory, searchQuery, sortOrder]);

  return (
    <div className="page-transition py-14 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <h1 className="text-3xl md:text-4xl text-foreground">
            Nos produits
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Découvrez notre sélection de cosmétiques, bijoux artisanaux et accessoires façonnés avec soin. Cliquez sur un article pour consulter sa fiche complète.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          <div
            className="flex flex-wrap justify-center lg:justify-start gap-2"
            role="group"
            aria-label="Filtrer par catégorie"
          >
            <Button
              type="button"
              variant={activeCategory === null ? "default" : "outline"}
              onClick={() => handleCategoryChange(null)}
              className="h-11 px-5 rounded-sm"
            >
              Tous
            </Button>
            {CATEGORIES.map((category) => (
              <Button
                key={category.id}
                type="button"
                variant={activeCategory === category.id ? "default" : "outline"}
                onClick={() => handleCategoryChange(category.id)}
                className="h-11 px-5 rounded-sm"
              >
                {category.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit..."
                aria-label="Rechercher un produit"
                className="pl-9 pr-9 h-11 bg-background"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Effacer la recherche"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="sr-only">Trier par</span>
              <select
                aria-label="Trier les produits"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as SortOption)}
                className="h-11 px-3 rounded-sm border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="default">Tri : Par défaut</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16 space-y-4">
            <p className="text-muted-foreground">
              Aucun produit ne correspond à votre recherche.
            </p>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                handleCategoryChange(null);
              }}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </div>

      <ProductDetailDialog
        product={selectedProduct}
        open={Boolean(selectedProduct)}
        onOpenChange={(open) => {
          if (!open) setSelectedProduct(null);
        }}
      />
    </div>
  );
};

export default Products;
