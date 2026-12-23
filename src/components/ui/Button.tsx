import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'peach' | 'deep-red' | 'outline' | 'outline-light';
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

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-red-brand text-ivory hover:bg-red-hover focus-visible:ring-red-brand focus-visible:ring-offset-white-canvas',
  peach:
    'bg-peach-accent text-ink hover:bg-peach-warm focus-visible:ring-peach-glow focus-visible:ring-offset-red-brand',
  'deep-red':
    'bg-red-deep text-peach-glow hover:bg-ink focus-visible:ring-peach-glow focus-visible:ring-offset-white-canvas',
  outline:
    'border border-red-brand/85 text-red-brand bg-transparent hover:bg-red-brand hover:text-ivory focus-visible:ring-red-brand focus-visible:ring-offset-white-canvas',
  'outline-light':
    'border border-peach-glow/80 text-peach-glow bg-transparent hover:bg-peach-glow/12 focus-visible:ring-peach-glow focus-visible:ring-offset-red-brand',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3 text-sm sm:text-base',
};

const BASE_CLASSES =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-sm font-sans font-medium tracking-[0.01em] transition-[color,background-color,border-color,transform] duration-200 active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50';

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className = '',
    children,
    ...rest
  } = props;

  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`.trim();

  if (typeof props.href === 'string') {
    const { href, ...anchorProps } = rest as Omit<LinkButtonProps, keyof BaseProps>;
    const isExternal =
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('tel:') ||
      href.startsWith('mailto:');

    if (isExternal) {
      const openNewTab = href.startsWith('http://') || href.startsWith('https://');
      return (
        <a
          href={href}
          className={classes}
          {...(openNewTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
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
