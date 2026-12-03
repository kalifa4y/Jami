import { useEffect } from "react";
import { SectionCard } from "@/components/common/SectionCard";
import { DEMO_PAYMENT_ACCOUNTS, DEMO_PAYMENT_WARNING } from "@/data/demoConfig";

const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-transition py-14 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <h1 className="text-3xl md:text-4xl text-foreground">
            Contact &amp; informations démo
          </h1>
          <p className="text-muted-foreground leading-relaxed">
            Cette page illustre la présentation des moyens de paiement locaux et horaires pour une boutique malienne. Toutes les coordonnées ci-dessous sont fictives dans le cadre de ce portfolio.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          <SectionCard>
            <h2 className="text-2xl text-foreground mb-6 text-center">
              Moyens de paiement (exemple démo)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="border border-border p-6 rounded-sm text-center bg-background">
                <div className="w-14 h-14 mx-auto mb-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-lg">
                  {DEMO_PAYMENT_ACCOUNTS.orangeMoney.shortCode}
                </div>
                <h3 className="text-lg text-foreground mb-1">
                  {DEMO_PAYMENT_ACCOUNTS.orangeMoney.label}
                </h3>
                <p className="num-brand text-2xl sm:text-3xl font-semibold text-accent">
                  {DEMO_PAYMENT_ACCOUNTS.orangeMoney.number}
                </p>
              </div>

              <div className="border border-border p-6 rounded-sm text-center bg-background">
                <div className="w-14 h-14 mx-auto mb-4 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-lg">
                  {DEMO_PAYMENT_ACCOUNTS.wave.shortCode}
                </div>
                <h3 className="text-lg text-foreground mb-1">
                  {DEMO_PAYMENT_ACCOUNTS.wave.label}
                </h3>
                <p className="num-brand text-2xl sm:text-3xl font-semibold text-accent">
                  {DEMO_PAYMENT_ACCOUNTS.wave.number}
                </p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-secondary/60 rounded-sm text-center text-sm text-foreground/90">
              {DEMO_PAYMENT_WARNING}
            </div>
          </SectionCard>

          <SectionCard>
            <h2 className="text-2xl text-foreground mb-3">
              Politique de retour (exemple)
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Dans un scénario commercial réel, les échanges ou remboursements s'appliquent en cas de défaut avéré à la réception du colis, après vérification avec le service client.
            </p>
          </SectionCard>

          <SectionCard>
            <h2 className="text-2xl text-foreground mb-4">
              Horaires indicatifs (Bamako)
            </h2>
            <dl className="space-y-2.5 text-sm sm:text-base">
              <div className="flex justify-between items-baseline gap-4 border-b border-border/60 pb-2">
                <dt className="text-foreground">Lundi - Vendredi</dt>
                <dd className="num-brand text-lg text-foreground">09h00 - 18h00</dd>
              </div>
              <div className="flex justify-between items-baseline gap-4 border-b border-border/60 pb-2">
                <dt className="text-foreground">Samedi</dt>
                <dd className="num-brand text-lg text-foreground">10h00 - 16h00</dd>
              </div>
              <div className="flex justify-between items-baseline gap-4">
                <dt className="text-foreground">Dimanche</dt>
                <dd className="text-muted-foreground">Fermé</dd>
              </div>
            </dl>
          </SectionCard>
        </div>
      </div>
    </div>
  );
};

export default Contact;
