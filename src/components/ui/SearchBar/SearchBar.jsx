import { FiSearch, FiX } from 'react-icons/fi';

const SearchBar = ({
    placeholder = 'Search...',
    value,
    onChange,
    onClear,
    shortcut,
    className = '',
    size = 'md',
}) => {
    const SIZES = {
        sm: 'h-8 text-sm pl-8 pr-3',
        md: 'h-10 text-sm pl-10 pr-10',
        lg: 'h-12 text-base pl-12 pr-12',
    };

    const ICON_SIZES = {
        sm: 'left-2 w-4 h-4',
        md: 'left-3 w-4 h-4',
        lg: 'left-3.5 w-5 h-5',
    };

    return (
        <div className={`relative ${className}`}>
            <FiSearch
                className={`absolute top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none ${ICON_SIZES[size] || ICON_SIZES.md}`}
                aria-hidden="true"
            />
            <input
                type="search"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                aria-label={placeholder}
                className={`
          w-full bg-slate-50/50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400
          focus:outline-none focus:bg-white focus:border-primary-500/50 transition-all duration-200
          ${SIZES[size] || SIZES.md}
        `}
            />
            {shortcut && !value && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-slate-400 bg-white border border-slate-200 px-1.5 py-0.5 rounded-lg pointer-events-none">
                    {shortcut === 'Ctrl+/' ? 'Ctrl + /' : shortcut}
                </span>
            )}
            {value && onClear && (
                <button
                    type="button"
                    onClick={onClear}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                >
                    <FiX className="w-4 h-4" />
                </button>
            )}
        </div>
    );
};

export default SearchBar;
