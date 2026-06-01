import React from 'react';
import LoadingSpinner from './LoadingSpinner';

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'btn-primary disabled:opacity-60',
  secondary:
    'glass-panel text-white border-[var(--glass-border)] hover:border-[var(--gold)] hover:text-[var(--gold)] active:bg-[var(--glass-hover)] focus:ring-[var(--gold)] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300',
  danger:
    'glass-panel text-red-400 border-red-500/30 hover:border-red-400 hover:text-red-300 hover:shadow-[0_0_20px_var(--red-glow)] active:bg-red-500/10 focus:ring-red-500 disabled:opacity-50 transition-all duration-300',
  ghost:
    'bg-transparent text-[var(--text-secondary)] hover:text-white hover:bg-[var(--glass)] active:bg-[var(--glass-hover)] focus:ring-[var(--gold)] disabled:opacity-50 transition-all duration-300',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm min-h-[36px] rounded-xl',
  md: 'px-6 py-3 text-sm min-h-[44px] rounded-xl',
  lg: 'px-8 py-4 text-base min-h-[52px] rounded-2xl',
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      disabled = false,
      children,
      className = '',
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        className={[
          'inline-flex items-center justify-center gap-2 font-medium',
          'transition-all duration-300 ease-out',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent',
          'disabled:cursor-not-allowed',
          'select-none',
          'cursor-pointer',
          variantClasses[variant],
          sizeClasses[size],
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...rest}
      >
        {loading && <LoadingSpinner size="sm" />}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
