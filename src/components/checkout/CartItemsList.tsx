
import { CartItem as CartItemType } from "@/types";
import { CartItemComponent } from "./CartItem";

interface CartItemsListProps {
  items: CartItemType[];
}

export const CartItemsList = ({ items }: CartItemsListProps) => {
  return (
    <div className="space-y-4 mb-6">
      {items.map((item) => (
        <CartItemComponent key={item.product.id} item={item} />
      ))}
    </div>
  );
};
