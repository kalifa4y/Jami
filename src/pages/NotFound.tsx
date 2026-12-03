import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="py-24 px-4 flex items-center justify-center bg-background text-foreground">
      <div className="text-center max-w-md space-y-5">
        <p className="font-brand text-6xl sm:text-7xl text-accent tabular-nums">
          404
        </p>
        <h1 className="text-2xl sm:text-3xl text-foreground">
          Page introuvable
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          La page demandée n'existe pas ou a été déplacée dans cette démonstration portfolio.
        </p>
        <div className="pt-2">
          <Button asChild className="h-11 px-6 rounded-sm">
            <Link to="/">Retour à l'accueil</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
