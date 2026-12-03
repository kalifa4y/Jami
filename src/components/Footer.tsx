import { Link } from "react-router-dom";
import { CATEGORIES, DEMO_PAYMENT_ACCOUNTS, DEMO_PAYMENT_WARNING } from "@/data/demoConfig";

export const Footer = () => {
  return (
    <footer className="bg-card/80 border-t border-border pt-14 pb-2">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10">
          <div className="space-y-3">
            <h2 className="font-sans text-base uppercase tracking-[0.08em] font-medium text-foreground">
              Maison Jami — Démo Portfolio
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Accessoires, bijoux artisanaux et cosmétiques inspirés de l'élégance malienne. Ce site est une vitrine de démonstration portfolio et ne traite aucune vente réelle.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-sans text-base uppercase tracking-[0.08em] font-medium text-foreground">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="text-muted-foreground hover:text-accent transition-colors inline-block py-0.5"
                >
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  to="/produits"
                  className="text-muted-foreground hover:text-accent transition-colors inline-block py-0.5"
                >
                  Tous les produits
                </Link>
              </li>
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/produits?categorie=${category.id}`}
                    className="text-muted-foreground hover:text-accent transition-colors inline-block py-0.5"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/contact"
                  className="text-muted-foreground hover:text-accent transition-colors inline-block py-0.5"
                >
                  Contact &amp; informations
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="font-sans text-base uppercase tracking-[0.08em] font-medium text-foreground">
              Paiement simulé
            </h2>
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <p>
                {DEMO_PAYMENT_ACCOUNTS.orangeMoney.label} :{" "}
                <span className="num-brand text-lg font-semibold text-foreground">
                  {DEMO_PAYMENT_ACCOUNTS.orangeMoney.number}
                </span>
              </p>
              <p>
                {DEMO_PAYMENT_ACCOUNTS.wave.label} :{" "}
                <span className="num-brand text-lg font-semibold text-foreground">
                  {DEMO_PAYMENT_ACCOUNTS.wave.number}
                </span>
              </p>
              <p className="text-xs text-muted-foreground/90 pt-1">
                {DEMO_PAYMENT_WARNING}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border/80 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-muted-foreground">
          <p>
            © <span className="num-brand text-sm">{new Date().getFullYear()}</span>{" "}
            Jami — Projet de démonstration portfolio.
          </p>
          <p>Bamako, Mali</p>
        </div>
      </div>

      <div className="border-t border-border/70 pt-6 pb-4 sm:pb-6 overflow-hidden">
        <div className="container mx-auto px-2 sm:px-6">
          <Link
            to="/"
            aria-label="Jami — Retour en haut de la page d'accueil"
            className="block w-full text-center font-brand uppercase font-semibold text-foreground/95 hover:text-accent transition-colors leading-[0.84] tracking-[0.06em] text-[clamp(4.75rem,23vw,21rem)] select-none"
          >
            JAMI
          </Link>
        </div>
      </div>
    </footer>
  );
};
