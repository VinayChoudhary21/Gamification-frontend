import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import { TRANSACTIONS, TRANSACTION_FILTER_OPTIONS } from '../services/coinsWalletData';
import { FaFilter, FaDownload, FaChevronRight } from 'react-icons/fa';

const PREVIEW_COUNT = 5;

/* Type badge */
const TypeBadge = ({ type }) => {
    const styles = {
        Earned: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
        Spent: 'bg-red-500/15 text-red-400 border border-red-500/30',
        Redeemed: 'bg-violet-500/15 text-violet-400 border border-violet-500/30',
    };
    const icons = { Earned: '⬆️', Spent: '⬇️', Redeemed: '🎁' };
    return (
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-semibold ${styles[type] || styles.Earned}`}>
            <span className="text-[10px]">{icons[type]}</span>
            {type}
        </span>
    );
};

/* Status badge */
const StatusBadge = ({ status }) => (
    <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
        {status}
    </span>
);

/* Coins change cell */
const CoinsCell = ({ value }) => {
    const isPositive = value > 0;
    return (
        <span className={`text-sm font-bold ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
            {isPositive ? `+${value}` : value}
        </span>
    );
};

const RecentTransactions = () => {
    const [filter, setFilter] = useState('All Transactions');

    const filtered = useMemo(() => {
        if (filter === 'All Transactions') return TRANSACTIONS;
        return TRANSACTIONS.filter((t) => t.type === filter);
    }, [filter]);

    const preview = filtered.slice(0, PREVIEW_COUNT);

    return (
        <Card padding={false} id="transactions">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-dark-700/60 flex-wrap">
                <h2 className="text-sm font-bold text-white">Recent Transactions</h2>
                <div className="flex items-center gap-2">
                    {/* Filter */}
                    <div className="relative flex items-center">
                        <FaFilter className="absolute left-2.5 w-3 h-3 text-gray-500 pointer-events-none" />
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            aria-label="Filter transactions"
                            className="pl-7 pr-7 py-1.5 bg-dark-700 border border-dark-600 text-xs text-gray-300 rounded-lg
                         focus:outline-none focus:border-primary-500 appearance-none cursor-pointer hover:border-dark-500 transition-colors"
                        >
                            {TRANSACTION_FILTER_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                    </div>

                    {/* Download */}
                    <button
                        aria-label="Download transactions"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-700 border border-dark-600 text-xs text-gray-300
                       rounded-lg hover:border-primary-500/50 hover:text-white transition-all"
                    >
                        <FaDownload className="w-3 h-3" />
                        Download
                    </button>
                </div>
            </div>

            {/* Table */}
            <Table>
                <Table.Head>
                    <Table.Tr>
                        <Table.Th>Date &amp; Time</Table.Th>
                        <Table.Th>Type</Table.Th>
                        <Table.Th>Description</Table.Th>
                        <Table.Th>Coins</Table.Th>
                        <Table.Th>Balance</Table.Th>
                        <Table.Th>Status</Table.Th>
                    </Table.Tr>
                </Table.Head>
                <Table.Body>
                    {preview.map((tx) => (
                        <Table.Tr key={tx.id}>
                            <Table.Td>
                                <span className="text-gray-400 text-xs">{tx.datetime}</span>
                            </Table.Td>
                            <Table.Td>
                                <TypeBadge type={tx.type} />
                            </Table.Td>
                            <Table.Td>
                                <span className="text-gray-200 text-xs">{tx.description}</span>
                            </Table.Td>
                            <Table.Td>
                                <CoinsCell value={tx.coins} />
                            </Table.Td>
                            <Table.Td>
                                <span className="text-white font-semibold text-xs">
                                    {tx.balance.toLocaleString()}
                                </span>
                            </Table.Td>
                            <Table.Td>
                                <StatusBadge status={tx.status} />
                            </Table.Td>
                        </Table.Tr>
                    ))}
                </Table.Body>
            </Table>

            {/* Footer: view all */}
            <div className="px-4 py-3 border-t border-dark-700/60 flex justify-center">
                <Link
                    to="#transactions"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All Transactions <FaChevronRight className="w-2.5 h-2.5" />
                </Link>
            </div>
        </Card>
    );
};

export default RecentTransactions;
