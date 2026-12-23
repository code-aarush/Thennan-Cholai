interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  as: HeadingTag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';
  const eyebrowColor = theme === 'dark' ? 'text-gold' : 'text-burgundy';
  const titleColor = theme === 'dark' ? 'text-ivory' : 'text-forest';
  const descriptionColor = theme === 'dark' ? 'text-ivory-muted' : 'text-muted';

  return (
    <div className={`max-w-2xl space-y-3 ${alignment} ${className}`.trim()}>
      <p
        className={`font-sans text-xs font-semibold uppercase tracking-[0.2em] ${eyebrowColor}`}
      >
        {eyebrow}
      </p>
      <HeadingTag
        className={`font-display text-3xl font-medium leading-[1.12] tracking-[-0.015em] sm:text-4xl lg:text-5xl ${titleColor}`}
      >
        {title}
      </HeadingTag>
      {description ? (
        <p className={`font-sans text-base leading-relaxed sm:text-lg ${descriptionColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

