import type { ComponentPropsWithRef, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ComponentPropsWithRef<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconOnly?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
}

/**
 * Museum Design System Button: strictly two variants (Primary & Outline).
 */
export function Button({
  variant = 'outline',
  size = 'md',
  iconOnly = false,
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  const classes = [
    'museum-btn',
    `museum-btn--${variant}`,
    iconOnly ? 'museum-btn--icon' : `museum-btn--${size}`,
    fullWidth ? 'museum-btn--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} {...rest}>
      {children}
    </button>
  );
}
