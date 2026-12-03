
import { CartItem } from "@/types";
import { SectionCard } from "@/components/common/SectionCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CartItemsList } from "./CartItemsList";
import { OrderTotal } from "./OrderTotal";
import { PaymentInstructions } from "./PaymentInstructions";

interface OrderSummaryProps {
  cart: CartItem[];
  total: number;
  paymentMethod: string;
}

export const OrderSummary = ({ cart, total, paymentMethod }: OrderSummaryProps) => {
  return (
    <SectionCard>
      <SectionHeader title="Récapitulatif de votre commande" />
      <CartItemsList items={cart} />
      <OrderTotal total={total} />
      <PaymentInstructions paymentMethod={paymentMethod} />
    </SectionCard>
  );
};
