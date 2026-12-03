import { formatPrice } from "@/utils/format";

interface OrderTotalProps {
  total: number;
}

export const OrderTotal = ({ total }: OrderTotalProps) => {
  return (
    <div className="border-t border-border pt-4">
      <div className="flex justify-between items-center">
        <p className="text-lg text-foreground">Total</p>
        <p className="text-xl text-accent tabular-nums">{formatPrice(total)}</p>
      </div>
    </div>
  );
};
