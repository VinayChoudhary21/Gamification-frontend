import { forwardRef } from 'react';

const VARIANTS = {
    primary: 'gradient-primary text-white glow-primary hover:opacity-90',
    secondary: 'bg-dark-700 text-white hover:bg-dark-600 border border-dark-600',
    outline: 'border border-primary-500 text-primary-400 hover:bg-primary-500/10',
    ghost: 'text-gray-400 hover:text-white hover:bg-dark-700',
    danger: 'bg-red-600 text-white hover:bg-red-700',
    success: 'bg-emerald-600 text-white hover:bg-emerald-700',
    gold: 'gradient-gold text-white hover:opacity-90',
};

const SIZES = {
    xs: 'px-2 py-1 text-xs rounded',
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2 text-sm rounded-lg',
    lg: 'px-6 py-3 text-base rounded-xl',
    xl: 'px-8 py-4 text-lg rounded-xl',
};

const Button = forwardRef(
    (
        {
            children,
            variant = 'primary',
            size = 'md',
            className = '',
            disabled = false,
            loading = false,
            type = 'button',
            fullWidth = false,
            leftIcon,
            rightIcon,
            onClick,
            ...rest
        },
        ref
    ) => {
        return (
            <button
                ref={ref}
                type={type}
                disabled={disabled || loading}
                onClick={onClick}
                aria-disabled={disabled || loading}
                className={`
          inline-flex items-center justify-center gap-2
          font-medium transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-dark-900
          disabled:opacity-50 disabled:cursor-not-allowed
          ${VARIANTS[variant] || VARIANTS.primary}
          ${SIZES[size] || SIZES.md}
          ${fullWidth ? 'w-full' : ''}
          ${className}
        `}
                {...rest}
            >
                {loading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                    leftIcon && <span aria-hidden="true">{leftIcon}</span>
                )}
                {children}
                {!loading && rightIcon && <span aria-hidden="true">{rightIcon}</span>}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
