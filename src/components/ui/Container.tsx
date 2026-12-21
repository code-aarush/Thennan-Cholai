import type { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  size?: 'default' | 'narrow';
  className?: string;
  as?: 'div' | 'section' | 'header' | 'footer';
}

export function Container({
  children,
  size = 'default',
  className = '',
  as: Component = 'div',
}: ContainerProps) {
  const maxWidth = size === 'narrow' ? 'max-w-3xl' : 'max-w-7xl';

  return (
    <Component
      className={`mx-auto w-full ${maxWidth} px-5 sm:px-8 lg:px-12 ${className}`.trim()}
    >
      {children}
    </Component>
  );
}

