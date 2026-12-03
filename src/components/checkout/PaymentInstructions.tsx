interface PaymentInstructionsProps {
  paymentMethod: string;
}

export const PaymentInstructions = ({
  paymentMethod,
}: PaymentInstructionsProps) => {
  return (
    <div className="mt-6 p-4 bg-secondary/70 rounded-sm text-sm text-foreground/90 leading-relaxed">
      <p>
        Après avoir confirmé votre commande, effectuez votre règlement via{" "}
        {paymentMethod} puis contactez-nous sur WhatsApp avec votre référence
        pour organiser la livraison.
      </p>
    </div>
  );
};
