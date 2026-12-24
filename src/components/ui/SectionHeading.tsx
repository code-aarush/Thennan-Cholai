interface SectionHeadingProps {
  title: string;
  highlightWord?: string;
  tamilLabel?: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  size?: 'default' | 'editorial' | 'hero';
  className?: string;
}

function renderHighlightedTitle(
  title: string,
  highlightWord: string | undefined,
  accentClass: string
) {
  if (!highlightWord) return title;
  const idx = title.toLowerCase().indexOf(highlightWord.toLowerCase());
  if (idx === -1) return title;
  const before = title.slice(0, idx);
  const match = title.slice(idx, idx + highlightWord.length);
  const after = title.slice(idx + highlightWord.length);

  return (
    <>
      {before}
      <span className={accentClass}>{match}</span>
      {after}
    </>
  );
}

export function SectionHeading({
  title,
  highlightWord,
  tamilLabel,
  description,
  align = 'left',
  theme = 'light',
  as: HeadingTag = 'h2',
  size = 'default',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';
  const titleColor = theme === 'dark' ? 'text-ivory' : 'text-charcoal';
  const accentColor = theme === 'dark' ? 'text-gold' : 'text-burgundy';
  const tamilColor = theme === 'dark' ? 'text-peach-glow' : 'text-burgundy';
  const descriptionColor = theme === 'dark' ? 'text-ivory-muted' : 'text-muted';

  const sizeClasses =
    size === 'hero'
      ? 'text-[clamp(2.9rem,6vw,5.25rem)] leading-[1.03] tracking-[-0.02em]'
      : size === 'editorial'
        ? 'text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.1] tracking-[-0.015em]'
        : 'text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] tracking-[-0.015em]';

  return (
    <div className={`max-w-2xl space-y-4 ${alignment} ${className}`.trim()}>
      {tamilLabel ? (
        <p className={`font-tamil text-sm font-medium sm:text-base ${tamilColor}`}>
          {tamilLabel}
        </p>
      ) : null}
      <HeadingTag className={`font-display font-medium ${sizeClasses} ${titleColor}`}>
        {renderHighlightedTitle(title, highlightWord, accentColor)}
      </HeadingTag>
      {description ? (
        <p className={`font-sans text-base leading-relaxed sm:text-[17px] ${descriptionColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
