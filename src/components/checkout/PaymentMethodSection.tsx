import { DEMO_PAYMENT_ACCOUNTS, DEMO_PAYMENT_WARNING } from "@/data/demoConfig";
import type { PaymentMethod } from "@/types";
import { PaymentMethodOption } from "./PaymentMethodOption";

interface PaymentMethodSectionProps {
  selectedMethod: PaymentMethod;
  onMethodSelect: (method: PaymentMethod) => void;
}

export const PaymentMethodSection = ({
  selectedMethod,
  onMethodSelect,
}: PaymentMethodSectionProps) => {
  return (
    <div className="space-y-3 mb-6">
      <PaymentMethodOption
        method="Orange Money"
        phone={DEMO_PAYMENT_ACCOUNTS.orangeMoney.number}
        selected={selectedMethod === "Orange Money"}
        onSelect={() => onMethodSelect("Orange Money")}
      />
      <PaymentMethodOption
        method="Wave"
        phone={DEMO_PAYMENT_ACCOUNTS.wave.number}
        selected={selectedMethod === "Wave"}
        onSelect={() => onMethodSelect("Wave")}
      />
      <p className="text-xs text-muted-foreground pt-1">
        {DEMO_PAYMENT_WARNING}
      </p>
    </div>
  );
};
