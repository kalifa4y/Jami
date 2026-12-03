interface PaymentInstructionsProps {
  paymentMethod: string;
}

export const PaymentInstructions = ({
  paymentMethod,
}: PaymentInstructionsProps) => {
  return (
    <div className="mt-6 p-4 bg-secondary/70 rounded-sm text-sm text-foreground/90 leading-relaxed">
      <p>
        Mode démonstration : la validation simule l'enregistrement d'une commande{" "}
        {paymentMethod} sans aucun prélèvement ni envoi réel.
      </p>
    </div>
  );
};
