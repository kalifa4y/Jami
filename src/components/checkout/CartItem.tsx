import { formatPrice } from "@/utils/format";
import type { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
}

export const CartItemComponent = ({ item }: CartItemProps) => {
  return (
    <div className="flex justify-between gap-4">
      <div>
        <p className="text-foreground">{item.product.name}</p>
        <p className="text-sm text-muted-foreground tabular-nums">
          Quantité : {item.quantity}
        </p>
      </div>
      <p className="text-foreground tabular-nums shrink-0">
        {formatPrice(item.product.price * item.quantity)}
      </p>
    </div>
  );
};
