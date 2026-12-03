
interface SectionCardProps {
  children: React.ReactNode;
  className?: string;
}

export const SectionCard = ({ children, className }: SectionCardProps) => {
  return (
    <div className={`bg-card rounded-md shadow-sm p-6 border border-border ${className ?? ''}`}>
      {children}
    </div>
  );
};
