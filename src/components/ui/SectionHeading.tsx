type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, className = "" }: SectionHeadingProps) {
  return (
    <div className={`mb-8 ${className}`}>
      {eyebrow ? (
        <p className="mb-2 text-sm font-medium tracking-widest text-gold-deep">{eyebrow}</p>
      ) : null}
      <h2 className="font-serif-kr text-2xl font-semibold text-ink md:text-3xl">{title}</h2>
    </div>
  );
}
