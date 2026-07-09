const Table = ({ children, className = '' }) => (
    <div className={`w-full overflow-x-auto ${className}`}>
        <table className="w-full min-w-max border-collapse" role="table">
            {children}
        </table>
    </div>
);

const THead = ({ children }) => (
    <thead className="border-b border-dark-700">
        {children}
    </thead>
);

const TBody = ({ children }) => (
    <tbody className="divide-y divide-dark-700/50">
        {children}
    </tbody>
);

const Th = ({ children, className = '', sortable = false, sorted, onSort }) => (
    <th
        className={`
      px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap
      ${sortable ? 'cursor-pointer select-none hover:text-gray-300 transition-colors' : ''}
      ${className}
    `}
        onClick={sortable ? onSort : undefined}
        aria-sort={sorted === 'asc' ? 'ascending' : sorted === 'desc' ? 'descending' : undefined}
    >
        <span className="flex items-center gap-1">
            {children}
            {sortable && (
                <span className="text-gray-600" aria-hidden="true">
                    {sorted === 'asc' ? '↑' : sorted === 'desc' ? '↓' : '↕'}
                </span>
            )}
        </span>
    </th>
);

const Td = ({ children, className = '' }) => (
    <td className={`px-4 py-3 text-sm text-gray-300 whitespace-nowrap ${className}`}>
        {children}
    </td>
);

const Tr = ({ children, className = '', highlighted = false }) => (
    <tr
        className={`
      transition-colors duration-150
      ${highlighted ? 'bg-primary-500/5 border-l-2 border-l-primary-500' : 'hover:bg-dark-700/30'}
      ${className}
    `}
    >
        {children}
    </tr>
);

Table.Head = THead;
Table.Body = TBody;
Table.Th = Th;
Table.Td = Td;
Table.Tr = Tr;

export default Table;
