const COLORS = {
    primary: 'from-primary-500 to-purple-500',
    success: 'from-emerald-400 to-emerald-600',
    warning: 'from-amber-400 to-orange-500',
    danger: 'from-red-400 to-red-600',
    info: 'from-sky-400 to-sky-600',
    gold: 'from-amber-400 to-yellow-500',
    pink: 'from-pink-400 to-rose-500',
    cyan: 'from-cyan-400 to-cyan-600',
};

const SIZES = {
    xs: 'h-1',
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
    xl: 'h-4',
};

const ProgressBar = ({
    value = 0,
    max = 100,
    color = 'primary',
    size = 'md',
    showLabel = false,
    label = '',
    animated = true,
    className = '',
    rounded = true,
}) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
        <div className={`w-full ${className}`} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max}>
            {(showLabel || label) && (
                <div className="flex justify-between items-center mb-1">
                    {label && <span className="text-xs text-gray-400">{label}</span>}
                    {showLabel && <span className="text-xs text-gray-400">{Math.round(percentage)}%</span>}
                </div>
            )}
            <div
                className={`
          w-full bg-dark-700 overflow-hidden
          ${SIZES[size] || SIZES.md}
          ${rounded ? 'rounded-full' : ''}
        `}
            >
                <div
                    className={`
            h-full bg-gradient-to-r
            ${COLORS[color] || COLORS.primary}
            ${rounded ? 'rounded-full' : ''}
            ${animated ? 'transition-all duration-700 ease-out' : ''}
          `}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

export default ProgressBar;
