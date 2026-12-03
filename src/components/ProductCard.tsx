import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";
import { handleImageError } from "@/utils/imageLoader";

interface ProductCardProps {
  product: Product;
  onSelect?: (product: Product) => void;
}

export const ProductCard = ({ product, onSelect }: ProductCardProps) => {
  const { addToCart } = useStore();

  return (
    <article className="card-product flex flex-col h-full">
      <button
        type="button"
        onClick={() => onSelect?.(product)}
        className="group relative aspect-[4/3] w-full overflow-hidden bg-muted text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Voir les détails de ${product.name}`}
      >
        <img
          src={product.image}
          alt={product.name}
          width={600}
          height={450}
          loading="lazy"
          onError={handleImageError}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </button>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex-1">
          <button
            type="button"
            onClick={() => onSelect?.(product)}
            className="text-left hover:text-accent transition-colors"
          >
            <h3 className="text-lg font-medium leading-snug text-foreground">
              {product.name}
            </h3>
          </button>
          <p className="num-brand text-2xl sm:text-[1.65rem] font-semibold tracking-tight text-accent mt-2 leading-none">
            {formatPrice(product.price)}
          </p>
          <p className="text-muted-foreground text-[15px] mt-2.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        <Button
          type="button"
          className="w-full mt-5 h-11 gap-2 rounded-sm"
          onClick={() => addToCart(product)}
          disabled={product.stock <= 0}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>
            {product.stock > 0 ? "Ajouter au panier" : "Rupture de stock"}
          </span>
        </Button>
      </div>
    </article>
  );
};
