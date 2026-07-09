import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const Pagination = ({
    currentPage,
    totalPages,
    onPageChange,
    totalItems,
    itemsPerPage,
    className = '',
}) => {
    const startItem = (currentPage - 1) * itemsPerPage + 1;
    const endItem = Math.min(currentPage * itemsPerPage, totalItems);

    // Build page number list with ellipsis
    const getPageNumbers = () => {
        const pages = [];
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            if (currentPage <= 4) {
                pages.push(1, 2, 3, 4, 5, '...', totalPages);
            } else if (currentPage >= totalPages - 3) {
                pages.push(1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages);
            } else {
                pages.push(1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages);
            }
        }
        return pages;
    };

    return (
        <div className={`flex items-center justify-between gap-4 flex-wrap ${className}`}>
            {/* Info */}
            <p className="text-xs text-gray-500">
                Showing {startItem} to {endItem} of {totalItems} entries
            </p>

            {/* Controls */}
            <div className="flex items-center gap-1" role="navigation" aria-label="Pagination">
                {/* Prev */}
                <PageBtn
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                >
                    <FaChevronLeft className="w-2.5 h-2.5" />
                </PageBtn>

                {/* Pages */}
                {getPageNumbers().map((page, i) =>
                    page === '...' ? (
                        <span key={`ellipsis-${i}`} className="px-2 text-gray-600 text-xs">…</span>
                    ) : (
                        <PageBtn
                            key={page}
                            active={page === currentPage}
                            onClick={() => onPageChange(page)}
                            aria-label={`Page ${page}`}
                            aria-current={page === currentPage ? 'page' : undefined}
                        >
                            {page}
                        </PageBtn>
                    )
                )}

                {/* Next */}
                <PageBtn
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                >
                    <FaChevronRight className="w-2.5 h-2.5" />
                </PageBtn>
            </div>
        </div>
    );
};

const PageBtn = ({ children, active, disabled, onClick, ...rest }) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`
      min-w-[28px] h-7 px-2 text-xs font-semibold rounded-lg transition-all duration-150
      flex items-center justify-center
      disabled:opacity-30 disabled:cursor-not-allowed
      ${active
                ? 'gradient-primary text-white shadow-sm glow-primary'
                : 'bg-dark-700 text-gray-400 hover:bg-dark-600 hover:text-white border border-dark-600'
            }
    `}
        {...rest}
    >
        {children}
    </button>
);

export default Pagination;
