import { useState, useMemo } from 'react';
import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import Pagination from '../../../components/ui/Pagination/Pagination';
import {
    XP_HISTORY_ENTRIES,
    ACTIVITY_FILTER_OPTIONS,
    CATEGORY_VARIANT_MAP,
} from '../services/xpLevelData';
import { FaFilter, FaDownload, FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';

const ITEMS_PER_PAGE = 10;

/* Category pill */
const CategoryPill = ({ name }) => {
    const style = CATEGORY_VARIANT_MAP[name]?.color ||
        'text-gray-400 bg-dark-600 border border-dark-500';
    return (
        <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold ${style}`}>
            {name}
        </span>
    );
};

/* XP Change cell */
const XPChangeCell = ({ value }) => {
    const isPositive = value > 0;
    return (
        <span className={`font-bold text-sm ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
            {isPositive ? `+${value}` : value} XP
        </span>
    );
};

/* Sort helper */
const useSortState = () => {
    const [sort, setSort] = useState({ key: null, dir: null });

    const toggle = (key) => {
        setSort((prev) => {
            if (prev.key !== key) return { key, dir: 'asc' };
            if (prev.dir === 'asc') return { key, dir: 'desc' };
            return { key: null, dir: null };
        });
    };

    return [sort, toggle];
};

const XPHistoryTable = () => {
    const [filter, setFilter] = useState('All Activities');
    const [currentPage, setCurrentPage] = useState(1);
    const [sort, toggleSort] = useSortState();

    /* Filter */
    const filtered = useMemo(() => {
        if (filter === 'All Activities') return XP_HISTORY_ENTRIES;
        return XP_HISTORY_ENTRIES.filter((e) => e.category === filter);
    }, [filter]);

    /* Sort */
    const sorted = useMemo(() => {
        if (!sort.key) return filtered;
        return [...filtered].sort((a, b) => {
            const aVal = a[sort.key];
            const bVal = b[sort.key];
            const cmp = typeof aVal === 'string' ? aVal.localeCompare(bVal) : aVal - bVal;
            return sort.dir === 'asc' ? cmp : -cmp;
        });
    }, [filtered, sort]);

    /* Paginate */
    const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE);
    const paginated = sorted.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const handleFilterChange = (e) => {
        setFilter(e.target.value);
        setCurrentPage(1);
    };

    const SortIcon = ({ col }) => {
        if (sort.key !== col) return <FaSort className="w-2.5 h-2.5 text-gray-600 ml-1" />;
        return sort.dir === 'asc'
            ? <FaSortUp className="w-2.5 h-2.5 text-primary-400 ml-1" />
            : <FaSortDown className="w-2.5 h-2.5 text-primary-400 ml-1" />;
    };

    return (
        <Card padding={false} className="overflow-hidden">
            {/* Table header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-dark-700/60 flex-wrap">
                <h2 className="text-sm font-bold text-white">XP History</h2>
                <div className="flex items-center gap-2">
                    {/* Filter dropdown */}
                    <div className="relative flex items-center">
                        <FaFilter className="absolute left-2.5 w-3 h-3 text-gray-500 pointer-events-none" aria-hidden="true" />
                        <select
                            value={filter}
                            onChange={handleFilterChange}
                            aria-label="Filter activities"
                            className="pl-7 pr-8 py-1.5 bg-dark-700 border border-dark-600 text-xs text-gray-300 rounded-lg
                         focus:outline-none focus:border-primary-500 appearance-none cursor-pointer
                         hover:border-dark-500 transition-colors"
                        >
                            {ACTIVITY_FILTER_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>

                    {/* Download */}
                    <button
                        aria-label="Download XP history"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-700 border border-dark-600 text-xs text-gray-300
                       rounded-lg hover:border-primary-500/50 hover:text-white transition-all"
                    >
                        <FaDownload className="w-3 h-3" />
                        <span>Download</span>
                    </button>
                </div>
            </div>

            {/* Table */}
            <Table>
                <Table.Head>
                    <Table.Tr>
                        <Table.Th
                            sortable
                            sorted={sort.key === 'datetime' ? sort.dir : null}
                            onSort={() => toggleSort('datetime')}
                        >
                            Date &amp; Time <SortIcon col="datetime" />
                        </Table.Th>
                        <Table.Th
                            sortable
                            sorted={sort.key === 'activity' ? sort.dir : null}
                            onSort={() => toggleSort('activity')}
                        >
                            Activity <SortIcon col="activity" />
                        </Table.Th>
                        <Table.Th>Category</Table.Th>
                        <Table.Th
                            sortable
                            sorted={sort.key === 'xpChange' ? sort.dir : null}
                            onSort={() => toggleSort('xpChange')}
                        >
                            XP Change <SortIcon col="xpChange" />
                        </Table.Th>
                        <Table.Th
                            sortable
                            sorted={sort.key === 'totalXP' ? sort.dir : null}
                            onSort={() => toggleSort('totalXP')}
                        >
                            Total XP <SortIcon col="totalXP" />
                        </Table.Th>
                        <Table.Th>Source</Table.Th>
                        <Table.Th>Description</Table.Th>
                    </Table.Tr>
                </Table.Head>

                <Table.Body>
                    {paginated.length === 0 ? (
                        <Table.Tr>
                            <Table.Td className="text-center text-gray-500 py-10 col-span-7">
                                No activities found
                            </Table.Td>
                        </Table.Tr>
                    ) : (
                        paginated.map((entry) => (
                            <Table.Tr key={entry.id}>
                                {/* Date & Time */}
                                <Table.Td>
                                    <span className="text-gray-400 text-xs">{entry.datetime}</span>
                                </Table.Td>

                                {/* Activity */}
                                <Table.Td>
                                    <div className="flex items-center gap-2.5">
                                        <div
                                            className={`w-7 h-7 rounded-lg bg-gradient-to-br ${entry.activityColor}
                                  flex items-center justify-center text-sm flex-shrink-0`}
                                            role="img"
                                            aria-label={entry.activity}
                                        >
                                            {entry.activityIcon}
                                        </div>
                                        <span className="text-gray-200 text-xs font-medium">{entry.activity}</span>
                                    </div>
                                </Table.Td>

                                {/* Category */}
                                <Table.Td>
                                    <CategoryPill name={entry.category} />
                                </Table.Td>

                                {/* XP Change */}
                                <Table.Td>
                                    <XPChangeCell value={entry.xpChange} />
                                </Table.Td>

                                {/* Total XP */}
                                <Table.Td>
                                    <span className="text-white font-semibold text-xs">
                                        {entry.totalXP.toLocaleString()} XP
                                    </span>
                                </Table.Td>

                                {/* Source */}
                                <Table.Td>
                                    <span className="text-gray-400 text-xs">{entry.source}</span>
                                </Table.Td>

                                {/* Description */}
                                <Table.Td>
                                    <span className="text-gray-500 text-xs">{entry.description}</span>
                                </Table.Td>
                            </Table.Tr>
                        ))
                    )}
                </Table.Body>
            </Table>

            {/* Pagination */}
            <div className="px-4 py-3 border-t border-dark-700/60">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                    totalItems={sorted.length}
                    itemsPerPage={ITEMS_PER_PAGE}
                />
            </div>
        </Card>
    );
};

export default XPHistoryTable;
