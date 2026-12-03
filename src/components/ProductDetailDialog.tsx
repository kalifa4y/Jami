import { useEffect, useState } from "react";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { CATEGORIES } from "@/data/demoConfig";
import { useStore } from "@/store";
import type { Product } from "@/types";
import { formatPrice } from "@/utils/format";
import { handleImageError } from "@/utils/imageLoader";

interface ProductDetailDialogProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ProductDetailDialog = ({
  product,
  open,
  onOpenChange,
}: ProductDetailDialogProps) => {
  const { addToCart } = useStore();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id, open]);

  if (!product) return null;

  const categoryLabel =
    CATEGORIES.find((cat) => cat.id === product.category)?.label ??
    product.category;

  const handleAdd = () => {
    addToCart(product, quantity, true);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="aspect-[4/3] md:aspect-auto md:h-full bg-muted overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              width={700}
              height={700}
              onError={handleImageError}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">
                {categoryLabel}
              </p>
              <DialogHeader className="text-left space-y-2">
                <DialogTitle className="text-2xl font-medium leading-snug text-foreground">
                  {product.name}
                </DialogTitle>
                <p className="num-brand text-3xl sm:text-4xl font-semibold text-accent leading-none pt-1">
                  {formatPrice(product.price)}
                </p>
                <DialogDescription className="text-[15px] text-foreground/90 leading-relaxed pt-1">
                  {product.description}
                </DialogDescription>
              </DialogHeader>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {product.details}
              </p>

              <div className="pt-2 border-t border-border text-xs text-muted-foreground flex items-center justify-between gap-2">
                <span>Format : {product.format}</span>
                <span>
                  Stock démo :{" "}
                  <span className="num-brand text-sm font-semibold text-foreground">
                    {product.stock}
                  </span>{" "}
                  unités
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Quantité</span>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Diminuer la quantité"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-8 text-center num-brand text-xl font-semibold">
                    {quantity}
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    className="h-10 w-10 rounded-full"
                    onClick={() =>
                      setQuantity((q) => Math.min(product.stock, q + 1))
                    }
                    disabled={quantity >= product.stock}
                    aria-label="Augmenter la quantité"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Button
                type="button"
                onClick={handleAdd}
                disabled={product.stock <= 0}
                className="w-full h-11 gap-2 rounded-sm"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>Ajouter au panier</span>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
