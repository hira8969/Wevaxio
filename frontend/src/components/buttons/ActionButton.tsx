import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';

export type ActionButtonVariant = 'primary' | 'secondary' | 'text';

interface BaseProps {
  variant?: ActionButtonVariant;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
  };

type ButtonAsLink = BaseProps &
  Omit<LinkProps, 'className' | 'children'> & {
    to: string;
  };

export type ActionButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ActionButtonVariant, string> = {
  primary: 'wvx-btn-primary px-5 py-3 text-sm',
  secondary: 'wvx-btn-secondary px-5 py-3 text-sm',
  text: 'wvx-btn-text text-sm',
};

/**
 * Shared action button supporting both `<button>` and React Router `<Link>`.
 */
export function ActionButton({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: ActionButtonProps) {
  const classes = `${VARIANT_CLASSES[variant]} ${className}`.trim();

  if ('to' in rest && typeof rest.to === 'string') {
    const { to, ...linkProps } = rest;
    return (
      <Link to={to} className={classes} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={classes}
      {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}

