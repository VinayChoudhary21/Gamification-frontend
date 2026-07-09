const SIZES = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
    '2xl': 'w-20 h-20 text-2xl',
};

const Avatar = ({
    src,
    alt = '',
    name = '',
    size = 'md',
    className = '',
    online = false,
    rank,
}) => {
    const initials = name
        ? name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
        : '?';

    return (
        <div className={`relative inline-flex flex-shrink-0 ${className}`}>
            {src ? (
                <img
                    src={src}
                    alt={alt || name}
                    className={`${SIZES[size]} rounded-full object-cover border border-slate-200/50`}
                />
            ) : (
                <div
                    className={`
            ${SIZES[size]} rounded-full
            gradient-primary flex items-center justify-center
            font-semibold text-white border border-slate-200/50
          `}
                    aria-label={name}
                >
                    {initials}
                </div>
            )}
            {online && (
                <span
                    className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-450 rounded-full border-2 border-white"
                    aria-label="Online"
                />
            )}
            {rank && (
                <span className="absolute -top-1 -left-1 w-5 h-5 bg-amber-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center border border-white">
                    {rank}
                </span>
            )}
        </div>
    );
};

export default Avatar;
