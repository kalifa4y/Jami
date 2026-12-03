import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useStore } from "@/store";
import { formatPrice } from "@/utils/format";
import { handleImageError } from "@/utils/imageLoader";

export const CartSidebar = () => {
  const { cart, cartOpen, toggleCart, setCartOpen, removeFromCart, updateQuantity } =
    useStore();
  const { toast } = useToast();
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  useEffect(() => {
    if (!cartOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCartOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [cartOpen, setCartOpen]);

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({
        title: "Panier vide",
        description:
          "Ajoutez des produits à votre panier avant de passer commande.",
        variant: "destructive",
      });
      return;
    }

    setCartOpen(false);
    navigate("/checkout");
  };

  if (!cartOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
        onClick={toggleCart}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
        className="fixed right-0 top-0 h-full w-full sm:w-96 bg-background border-l border-border shadow-xl z-50 p-6 flex flex-col justify-between overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
            <div className="flex items-center gap-2 text-foreground">
              <ShoppingBag className="h-5 w-5 text-accent" aria-hidden="true" />
              <h2 id="cart-drawer-title" className="font-brand text-2xl font-medium">
                Votre panier
              </h2>
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleCart}
              aria-label="Fermer le panier"
              className="h-11 w-11 rounded-full"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {cart.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground space-y-4">
              <p>Votre panier est vide.</p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setCartOpen(false);
                  navigate("/produits");
                }}
              >
                Parcourir le catalogue
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 border-b border-border pb-4"
                >
                  <div className="w-20 h-20 bg-muted rounded-sm overflow-hidden shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      width={80}
                      height={80}
                      onError={handleImageError}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-foreground text-base font-medium leading-snug truncate">
                      {item.product.name}
                    </h3>
                    <p className="num-brand text-lg font-semibold text-accent mb-2">
                      {formatPrice(item.product.price)}
                    </p>

                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 rounded-full"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        aria-label={`Diminuer la quantité de ${item.product.name}`}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </Button>
                      <span className="w-7 text-center text-foreground num-brand text-lg font-semibold">
                        {item.quantity}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        className="h-9 w-9 rounded-full"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.product.stock}
                        aria-label={`Augmenter la quantité de ${item.product.name}`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.product.id)}
                    aria-label={`Retirer ${item.product.name} du panier`}
                    className="h-10 w-10 text-muted-foreground hover:text-destructive shrink-0"
                  >
                    <Trash className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex justify-between items-baseline text-lg mb-4 text-foreground">
            <span>Total</span>
            <span className="num-brand text-2xl sm:text-3xl font-semibold text-accent leading-none">
              {formatPrice(total)}
            </span>
          </div>

          <Button
            type="button"
            className="w-full h-11 rounded-sm"
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            Simuler la commande
          </Button>
        </div>
      </aside>
    </>
  );
};
