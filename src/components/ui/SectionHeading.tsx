interface SectionHeadingProps {
  eyebrow: string;
  tamilLabel?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  tamilLabel,
  title,
  description,
  align = 'left',
  theme = 'light',
  as: HeadingTag = 'h2',
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left';
  const dotAlignment = align === 'center' ? 'justify-center' : 'justify-start';
  const kickerColor = theme === 'dark' ? 'text-peach-glow' : 'text-red-brand';
  const titleColor = theme === 'dark' ? 'text-ivory' : 'text-ink';
  const descriptionColor = theme === 'dark' ? 'text-peach-muted' : 'text-ink-muted';

  return (
    <div className={`max-w-2xl space-y-3 ${alignment} ${className}`.trim()}>
      <div className={`flex flex-wrap items-center gap-2.5 ${dotAlignment}`}>
        <span
          aria-hidden="true"
          className={`h-2 w-2 rotate-45 ${
            theme === 'dark' ? 'bg-peach-accent' : 'bg-red-brand'
          }`}
        />
        {tamilLabel ? (
          <span className={`font-tamil text-sm font-medium ${kickerColor}`}>
            {tamilLabel}
          </span>
        ) : null}
        {tamilLabel ? (
          <span
            aria-hidden="true"
            className={`text-xs ${
              theme === 'dark' ? 'text-peach-glow/55' : 'text-red-brand/45'
            }`}
          >
            /
          </span>
        ) : null}
        <p className={`font-display text-base font-semibold italic tracking-wide ${kickerColor}`}>
          {eyebrow}
        </p>
      </div>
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
