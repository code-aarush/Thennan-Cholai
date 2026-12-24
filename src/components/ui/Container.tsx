import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  size?: 'default' | 'narrow' | 'wide';
  className?: string;
  as?: 'div' | 'section' | 'header' | 'footer';
}

export function Container({
  children,
  size = 'default',
  className = '',
  as: Component = 'div',
}: ContainerProps) {
  const maxWidth =
    size === 'narrow'
      ? 'max-w-3xl'
      : size === 'wide'
        ? 'max-w-[1360px]'
        : 'max-w-[1280px]';

  return (
    <Component
      className={`mx-auto w-full ${maxWidth} px-5 sm:px-8 lg:px-12 ${className}`.trim()}
    >
      {children}
    </Component>
  );
}
