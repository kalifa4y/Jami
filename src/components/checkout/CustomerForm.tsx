import { Button } from "@/components/ui/button";
import { FormTextField } from "@/components/common/FormTextField";
import { SectionCard } from "@/components/common/SectionCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import type { PaymentMethod } from "@/types";
import { PaymentMethodSection } from "./PaymentMethodSection";

interface CustomerFormProps {
  name: string;
  setName: (name: string) => void;
  phone: string;
  setPhone: (phone: string) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  errors?: {
    name?: string;
    phone?: string;
  };
  onSubmit: (e: React.FormEvent) => void;
}

export const CustomerForm = ({
  name,
  setName,
  phone,
  setPhone,
  paymentMethod,
  setPaymentMethod,
  errors,
  onSubmit,
}: CustomerFormProps) => {
  return (
    <form onSubmit={onSubmit} noValidate>
      <SectionCard>
        <SectionHeader title="Vos informations (démo)" />

        <FormTextField
          label="Nom complet"
          id="name"
          value={name}
          onChange={setName}
          placeholder="Ex. Aminata Traoré"
          autoComplete="name"
          error={errors?.name}
          required
        />

        <FormTextField
          label="Numéro de téléphone"
          id="phone"
          type="tel"
          value={phone}
          onChange={setPhone}
          placeholder="Ex. 70 00 00 00"
          autoComplete="tel"
          error={errors?.phone}
          required
        />

        <SectionHeader title="Méthode de paiement simulée" className="mt-6" />

        <PaymentMethodSection
          selectedMethod={paymentMethod}
          onMethodSelect={setPaymentMethod}
        />

        <Button type="submit" className="w-full h-11 rounded-sm">
          Simuler la confirmation de commande
        </Button>
      </SectionCard>
    </form>
  );
};
