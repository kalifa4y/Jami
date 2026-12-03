import { DEMO_BANNER_TEXT } from "@/data/demoConfig";

export const DemoBanner = () => {
  return (
    <div
      role="region"
      aria-label="Avertissement site de démonstration"
      className="bg-primary text-primary-foreground border-b border-border/40 px-4 py-2 text-center text-xs sm:text-sm font-medium tracking-wide"
    >
      <p className="container mx-auto leading-snug">{DEMO_BANNER_TEXT}</p>
    </div>
  );
};
