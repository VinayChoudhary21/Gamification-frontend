const VARIANTS = {
    primary: 'bg-primary-500/20 text-primary-400 border border-primary-500/30',
    success: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/30',
    info: 'bg-sky-500/20 text-sky-400 border border-sky-500/30',
    purple: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
    gold: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
    gray: 'bg-dark-600 text-gray-400 border border-dark-500',
};

const SIZES = {
    xs: 'px-1.5 py-0.5 text-[10px] rounded',
    sm: 'px-2 py-0.5 text-xs rounded-md',
    md: 'px-2.5 py-1 text-xs rounded-md',
    lg: 'px-3 py-1.5 text-sm rounded-lg',
};

const Badge = ({ children, variant = 'primary', size = 'sm', className = '', dot = false }) => {
    return (
        <span
            className={`
        inline-flex items-center gap-1 font-medium
        ${VARIANTS[variant] || VARIANTS.primary}
        ${SIZES[size] || SIZES.sm}
        ${className}
      `}
        >
            {dot && (
                <span className={`w-1.5 h-1.5 rounded-full bg-current`} aria-hidden="true" />
            )}
            {children}
        </span>
    );
};

export default Badge;
