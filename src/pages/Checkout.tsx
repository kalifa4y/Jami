import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CustomerForm } from "@/components/checkout/CustomerForm";
import { OrderSummary } from "@/components/checkout/OrderSummary";
import { useToast } from "@/hooks/use-toast";
import { useStore } from "@/store";
import type { PaymentMethod } from "@/types";

interface FormErrors {
  name?: string;
  phone?: string;
}

const Checkout = () => {
  const { cart, addOrder } = useStore();
  const { toast } = useToast();
  const navigate = useNavigate();

  const isSubmittingRef = useRef(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>("Orange Money");
  const [errors, setErrors] = useState<FormErrors>({});

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (cart.length === 0 && !isSubmittingRef.current) {
      toast({
        title: "Panier vide",
        description:
          "Ajoutez des produits à votre panier avant de simuler une commande.",
        variant: "destructive",
      });
      navigate("/produits", { replace: true });
    }
  }, [cart.length, navigate, toast]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const nextErrors: FormErrors = {};

    if (trimmedName.length < 2) {
      nextErrors.name = "Veuillez saisir votre nom complet (au moins 2 caractères).";
    }
    if (trimmedPhone.replace(/\D/g, "").length < 8) {
      nextErrors.phone = "Veuillez saisir un numéro de téléphone valide (au moins 8 chiffres).";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalidId = nextErrors.name ? "name" : "phone";
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setErrors({});
    isSubmittingRef.current = true;

    const createdOrder = addOrder({
      items: cart,
      total,
      customerName: trimmedName,
      customerPhone: trimmedPhone,
      paymentMethod,
      status: "pending",
    });

    toast({
      title: "Commande démo enregistrée",
      description: `Référence ${createdOrder.id} générée localement (aucun paiement réel).`,
    });

    navigate("/confirmation", {
      state: { order: createdOrder },
      replace: true,
    });
  };

  if (cart.length === 0) {
    return null;
  }

  return (
    <div className="page-transition py-14 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <h1 className="text-3xl md:text-4xl text-foreground">
            Finaliser la commande (démo)
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Ce formulaire simule un passage en caisse portfolio : aucune donnée n'est envoyée à un serveur et aucun paiement réel n'est déclenché.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <CustomerForm
            name={name}
            setName={(value) => {
              setName(value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            phone={phone}
            setPhone={(value) => {
              setPhone(value);
              if (errors.phone) {
                setErrors((prev) => ({ ...prev, phone: undefined }));
              }
            }}
            paymentMethod={paymentMethod}
            setPaymentMethod={setPaymentMethod}
            errors={errors}
            onSubmit={handleSubmit}
          />
          <OrderSummary
            cart={cart}
            total={total}
            paymentMethod={paymentMethod}
          />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
