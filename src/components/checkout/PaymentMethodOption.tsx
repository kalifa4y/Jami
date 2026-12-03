import type { PaymentMethod } from "@/types";

interface PaymentMethodOptionProps {
  method: PaymentMethod;
  phone: string;
  selected: boolean;
  onSelect: () => void;
}

export const PaymentMethodOption = ({
  method,
  phone,
  selected,
  onSelect,
}: PaymentMethodOptionProps) => {
  return (
    <label
      className={`flex items-center p-3.5 border rounded-sm cursor-pointer transition-colors ${
        selected
          ? "border-accent bg-secondary/70"
          : "border-border hover:bg-secondary/40"
      }`}
    >
      <input
        type="radio"
        name="paymentMethod"
        checked={selected}
        onChange={onSelect}
        className="mr-3 h-4 w-4 accent-current"
      />
      <div className="flex-1 flex items-center justify-between gap-2">
        <span className="text-foreground font-medium">{method}</span>
        <span className="text-sm text-muted-foreground">
          <span className="num-brand text-base sm:text-lg font-semibold text-foreground">
            {phone}
          </span>{" "}
          (Démo)
        </span>
      </div>
    </label>
  );
};
