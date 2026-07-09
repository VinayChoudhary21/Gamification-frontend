const SIZES = {
    xs: 'w-3 h-3 border',
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-2',
    xl: 'w-12 h-12 border-4',
};

const Spinner = ({ size = 'md', className = '', label = 'Loading...' }) => {
    return (
        <span
            role="status"
            aria-label={label}
            className={`
        inline-block rounded-full border-primary-500/20 border-t-primary-500 animate-spin
        ${SIZES[size] || SIZES.md}
        ${className}
      `}
        />
    );
};

export default Spinner;
