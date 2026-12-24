import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'accent' | 'gold' | 'outline' | 'outline-light';
type ButtonSize = 'md' | 'lg';

interface BaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & {
    href?: undefined;
  };

type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-burgundy text-ivory hover:bg-burgundy-hover active:bg-obsidian focus-visible:ring-gold',
  accent:
    'bg-obsidian text-ivory hover:bg-burgundy active:bg-burgundy-hover focus-visible:ring-gold',
  gold:
    'bg-gold text-obsidian hover:bg-gold-hover active:bg-peach-glow focus-visible:ring-ivory',
  outline:
    'border border-charcoal/40 text-charcoal bg-transparent hover:border-burgundy hover:bg-burgundy hover:text-ivory focus-visible:ring-burgundy',
  'outline-light':
    'border border-ivory/60 text-ivory bg-transparent hover:border-gold hover:text-gold focus-visible:ring-gold',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-6 py-2.5 text-sm',
  lg: 'min-h-[48px] px-8 py-3 text-sm sm:text-base',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-full font-sans font-medium tracking-[0.02em] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props;

  const classes =
    `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if (typeof props.href === 'string') {
    const { href, ...anchorProps } = rest as Omit<LinkButtonProps, keyof BaseProps>;
    const isExternal = href.startsWith('http://') || href.startsWith('https://');

    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = rest as Omit<NativeButtonProps, keyof BaseProps>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
