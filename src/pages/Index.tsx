import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Hero } from "@/components/Hero";
import { ProductDetailDialog } from "@/components/ProductDetailDialog";
import { ProductsCarousel } from "@/components/ProductsCarousel";
import { CATEGORIES } from "@/data/demoConfig";
import { useStore } from "@/store";
import type { Product } from "@/types";
import { handleImageError } from "@/utils/imageLoader";

const Index = () => {
  const { products } = useStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const featuredProducts = products.filter((product) => product.featured);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-transition">
      <Hero
        title="Beauté Malienne Moderne"
        subtitle="Accessoires, bijoux artisanaux et cosmétiques pensés pour révéler l'éclat contemporain."
        buttonText="Découvrir la collection"
        buttonLink="/produits"
      />

      <ProductsCarousel
        title="Nos pièces populaires"
        products={featuredProducts.length ? featuredProducts : products.slice(0, 4)}
        onSelectProduct={setSelectedProduct}
      />

      <section className="py-20 bg-card border-y border-border">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-3xl md:text-4xl text-foreground">
              L'esprit de la maison Jami
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Imaginée pour une vitrine e-commerce portfolio, la collection Jami associe savoir-faire artisanal malien et lignes épurées : karité, laiton martelé et soie graphique.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-2xl md:text-3xl text-foreground">
              Nos catégories
            </h2>
            <Link
              to="/produits"
              className="text-sm text-accent hover:underline underline-offset-4"
            >
              Explorer tout le catalogue
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={`/produits?categorie=${category.id}`}
                className="group relative aspect-[4/3] rounded-md overflow-hidden border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <img
                  src={category.image}
                  alt={category.label}
                  width={800}
                  height={600}
                  loading="lazy"
                  onError={handleImageError}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120F0C]/85 via-[#120F0C]/30 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl text-[#FBF8F3]">{category.label}</h3>
                  <p className="text-sm text-[#F5EFE6]/85 mt-1 leading-snug">
                    {category.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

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

export default Index;
