import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import type { Product } from "@/types";

interface ProductsCarouselProps {
  title: string;
  products: Product[];
  onSelectProduct?: (product: Product) => void;
}

export const ProductsCarousel = ({
  title,
  products,
  onSelectProduct,
}: ProductsCarouselProps) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScrollability = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10);
  };

  useEffect(() => {
    checkScrollability();
    window.addEventListener("resize", checkScrollability);
    return () => window.removeEventListener("resize", checkScrollability);
  }, [products]);

  const scrollByAmount = (delta: number) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: delta, behavior: "smooth" });
    window.setTimeout(checkScrollability, 400);
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between gap-4 mb-8">
          <h2 className="text-2xl md:text-3xl text-foreground">{title}</h2>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={() => scrollByAmount(-320)}
              disabled={!canScrollLeft}
              aria-label="Produits précédents"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-11 w-11 rounded-full"
              onClick={() => scrollByAmount(320)}
              disabled={!canScrollRight}
              aria-label="Produits suivants"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div
          ref={carouselRef}
          onScroll={checkScrollability}
          className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product) => (
            <div key={product.id} className="flex-none w-72 sm:w-80">
              <ProductCard product={product} onSelect={onSelectProduct} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
