interface SectionHeaderProps {
  title: string;
  className?: string;
}

export const SectionHeader = ({ title, className }: SectionHeaderProps) => {
  return (
    <h2 className={`text-xl text-foreground mb-5 ${className ?? ""}`}>
      {title}
    </h2>
  );
};
