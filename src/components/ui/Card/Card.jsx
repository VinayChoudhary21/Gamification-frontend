const Card = ({
    children,
    className = '',
    padding = true,
    hover = false,
    glass = false,
    onClick,
    style,
}) => {
    return (
        <div
            onClick={onClick}
            style={style}
            className={`
        rounded-2xl border border-dark-700/60
        ${glass ? 'bg-dark-800/50 backdrop-blur-sm' : 'bg-dark-800'}
        ${padding ? 'p-4' : ''}
        ${hover ? 'transition-all duration-200 hover:border-primary-500/40 hover:shadow-lg hover:shadow-primary-500/10 cursor-pointer' : ''}
        ${className}
      `}
        >
            {children}
        </div>
    );
};

export default Card;
