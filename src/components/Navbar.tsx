import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ShoppingBag, X } from "lucide-react";
import { DemoBanner } from "@/components/DemoBanner";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store";

const NAV_ITEMS = [
  { label: "Accueil", to: "/" },
  { label: "Produits", to: "/produits" },
  { label: "Contact", to: "/contact" },
] as const;

export const Navbar = () => {
  const { cart, toggleCart } = useStore();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 backdrop-blur-sm border-b border-border">
      <DemoBanner />

      <nav aria-label="Navigation principale" className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between py-3 sm:py-4 gap-4">
          <Link
            to="/"
            aria-label="Jami — Retour à l'accueil"
            className="font-brand uppercase text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-[0.14em] leading-none text-foreground hover:text-accent transition-colors shrink-0"
          >
            JAMI
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 text-base tracking-wide transition-colors ${
                    isActive
                      ? "text-accent after:scale-x-100"
                      : "text-foreground/85 hover:text-foreground after:scale-x-0 hover:after:scale-x-100"
                  } after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:bg-accent after:origin-left after:transition-transform after:duration-200`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleCart}
              aria-label={`Ouvrir le panier (${cartItemCount} ${
                cartItemCount > 1 ? "articles" : "article"
              })`}
              className="relative h-11 w-11 rounded-full"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItemCount > 0 && (
                <span className="absolute top-1 right-1 bg-accent text-accent-foreground rounded-full text-[11px] min-w-[1.25rem] h-5 px-1 flex items-center justify-center tabular-nums">
                  {cartItemCount}
                </span>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileMenuOpen}
              className="md:hidden h-11 w-11 rounded-full"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 animate-fade-in">
            <div className="flex flex-col space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-3 py-3 rounded-sm text-lg transition-colors ${
                      isActive
                        ? "bg-secondary text-accent"
                        : "text-foreground hover:bg-secondary/60"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
