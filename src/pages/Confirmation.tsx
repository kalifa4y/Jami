import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { SectionCard } from "@/components/common/SectionCard";
import { Button } from "@/components/ui/button";
import { DEMO_PAYMENT_ACCOUNTS, DEMO_PAYMENT_WARNING } from "@/data/demoConfig";
import { useStore } from "@/store";
import type { Order } from "@/types";
import { formatPrice } from "@/utils/format";

interface ConfirmationLocationState {
  order?: Order;
}

const Confirmation = () => {
  const location = useLocation();
  const { orders } = useStore();
  const state = location.state as ConfirmationLocationState | null;
  const order = state?.order ?? orders[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-transition py-14 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionCard className="max-w-2xl mx-auto text-center space-y-6">
          <div className="flex justify-center">
            <CheckCircle className="h-14 w-14 text-accent" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl text-foreground">
              Commande simulée avec succès
            </h1>
            {order && (
              <p className="text-sm text-muted-foreground">
                Référence de démonstration :{" "}
                <span className="num-brand text-lg font-semibold text-accent">
                  #{order.id}
                </span>
              </p>
            )}
            <p className="text-muted-foreground leading-relaxed">
              Ce site est une démonstration portfolio. Aucune commande réelle n'a été transmise et aucun paiement ne doit être envoyé.
            </p>
          </div>

          {order && (
            <div className="text-left border border-border rounded-sm p-5 bg-background/60 space-y-3">
              <div className="flex flex-wrap justify-between gap-2 text-sm border-b border-border pb-3">
                <span className="text-muted-foreground">
                  Client : <span className="text-foreground">{order.customerName}</span>
                </span>
                <span className="text-muted-foreground">
                  Méthode : <span className="text-foreground">{order.paymentMethod}</span>
                </span>
              </div>
              <ul className="space-y-2.5 text-sm">
                {order.items.map((item) => (
                  <li
                    key={item.product.id}
                    className="flex justify-between items-baseline gap-4"
                  >
                    <span className="text-foreground">
                      {item.product.name} ×{" "}
                      <span className="num-brand text-base font-semibold">
                        {item.quantity}
                      </span>
                    </span>
                    <span className="num-brand text-base sm:text-lg font-semibold text-foreground shrink-0">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border pt-3 flex justify-between items-baseline text-base">
                <span className="text-foreground">Total simulé</span>
                <span className="num-brand text-2xl sm:text-3xl font-semibold text-accent leading-none">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>
          )}

          <div className="bg-secondary/60 p-6 rounded-sm space-y-4">
            <h2 className="text-lg text-foreground">
              Exemple d'instructions de paiement (fictives)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
              <div className="border border-border bg-card p-4 rounded-sm">
                <p className="text-sm text-foreground">
                  {DEMO_PAYMENT_ACCOUNTS.orangeMoney.label}
                </p>
                <p className="num-brand text-2xl font-semibold text-accent mt-1">
                  {DEMO_PAYMENT_ACCOUNTS.orangeMoney.number}
                </p>
              </div>
              <div className="border border-border bg-card p-4 rounded-sm">
                <p className="text-sm text-foreground">
                  {DEMO_PAYMENT_ACCOUNTS.wave.label}
                </p>
                <p className="num-brand text-2xl font-semibold text-accent mt-1">
                  {DEMO_PAYMENT_ACCOUNTS.wave.number}
                </p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              {DEMO_PAYMENT_WARNING}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <Button asChild variant="outline" className="h-11 px-6 rounded-sm">
              <Link to="/produits">Retour au catalogue</Link>
            </Button>
            <Button asChild className="h-11 px-6 rounded-sm">
              <Link to="/contact">Informations de contact</Link>
            </Button>
          </div>
        </SectionCard>
      </div>
    </div>
  );
};

export default Confirmation;
