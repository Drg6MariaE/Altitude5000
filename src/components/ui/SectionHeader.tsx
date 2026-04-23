interface SectionHeaderProps {
  title: string;
  subtitle?: string;
}

export const SectionHeader = ({ title, subtitle }: SectionHeaderProps) => {
  return (
    <div style={{ marginBottom: "1rem" }}>
      <h2 className="section-title">{title}</h2>
      {subtitle ? <p className="text-muted" style={{ margin: 0 }}>{subtitle}</p> : null}
    </div>
  );
};
