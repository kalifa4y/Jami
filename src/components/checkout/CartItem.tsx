import { formatPrice } from "@/utils/format";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
}

export const CartItemComponent = ({ item }: CartItemProps) => {
  return (
    <div className="flex justify-between items-baseline gap-4">
      <div>
        <p className="text-foreground font-medium">{item.product.name}</p>
        <p className="text-sm text-muted-foreground">
          Quantité :{" "}
          <span className="num-brand text-base font-semibold text-foreground">
            {item.quantity}
          </span>
        </p>
      </div>
      <p className="num-brand text-lg sm:text-xl font-semibold text-accent shrink-0">
        {formatPrice(item.product.price * item.quantity)}
      </p>
    </div>
  );
};
