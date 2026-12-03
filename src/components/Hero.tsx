import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { handleImageError } from "@/utils/imageLoader";

interface HeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  image?: string;
}

export const Hero = ({
  title,
  subtitle,
  buttonText,
  buttonLink,
  image = "/images/hero.webp",
}: HeroProps) => {
  return (
    <section className="relative min-h-[540px] h-[76vh] max-h-[820px] overflow-hidden bg-[#120F0C]">
      <div className="absolute inset-0">
        <img
          src={image}
          alt="Égérie Jami Beauté Malienne Moderne"
          width={1600}
          height={900}
          fetchPriority="high"
          onError={handleImageError}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#120F0C]/90 via-[#120F0C]/55 to-[#120F0C]/15" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 h-full flex flex-col justify-center">
        <div className="max-w-xl">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl text-[#FBF8F3] leading-[1.08] tracking-tight">
            {title}
          </h1>
          <p className="text-[#F5EFE6]/90 mt-5 text-base sm:text-lg leading-relaxed max-w-md">
            {subtitle}
          </p>
          <div className="mt-8">
            <Button
              asChild
              size="lg"
              className="bg-[#D9B05B] text-[#120F0C] hover:bg-[#E4C27A] px-8 h-12 text-base rounded-sm"
            >
              <Link to={buttonLink}>{buttonText}</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
