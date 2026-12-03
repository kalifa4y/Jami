import { formatPrice } from "@/utils/format";

interface OrderTotalProps {
  total: number;
}

export const OrderTotal = ({ total }: OrderTotalProps) => {
  return (
    <div className="border-t border-border pt-4">
      <div className="flex justify-between items-baseline">
        <p className="text-lg text-foreground">Total</p>
        <p className="num-brand text-3xl font-semibold text-accent leading-none">
          {formatPrice(total)}
        </p>
      </div>
    </div>
  );
};
