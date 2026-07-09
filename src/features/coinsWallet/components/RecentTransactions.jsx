import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import { TRANSACTIONS, TRANSACTION_FILTER_OPTIONS } from '../services/coinsWalletData';
import { FaFilter, FaDownload } from 'react-icons/fa';

const PREVIEW_COUNT = 5;

/* Type badge */
const TypeBadge = ({ type }) => {
    if (type === 'Earned') {
        return (
            <div className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-full bg-[#22C55E] flex items-center justify-center flex-shrink-0 text-white font-extrabold text-[10px]">
                    ↑
                </span>
                <span className="text-xs font-bold text-[#1D1D42]">{type}</span>
            </div>
        );
    }
    if (type === 'Spent' || type === 'Redeemed') {
        const bg = type === 'Spent' ? 'bg-[#EF4444]' : 'bg-[#8B5CF6]';
        const icon = type === 'Spent' ? '↓' : '🎁';
        return (
            <div className="flex items-center gap-2">
                <span className={`w-5 h-5 rounded-full ${bg} flex items-center justify-center flex-shrink-0 text-white font-extrabold text-[10px]`}>
                    {icon}
                </span>
                <span className="text-xs font-bold text-[#1D1D42]">{type}</span>
            </div>
        );
    }
    return <span className="text-xs font-bold text-[#1D1D42]">{type}</span>;
};

/* Status badge */
const StatusBadge = ({ status }) => (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-extrabold bg-[#E8F5E9] text-[#2E7D32] border border-[#C8E6C9]/40">
        {status}
    </span>
);

/* Coins change cell */
const CoinsCell = ({ value }) => {
    const isPositive = value > 0;
    return (
        <span className={`text-[13px] font-black ${isPositive ? 'text-[#15803D]' : 'text-[#E11D48]'}`}>
            {isPositive ? `+${value.toLocaleString()}` : value.toLocaleString()}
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
        <Card padding={false} id="transactions" className="bg-white border border-dark-700/60">
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-gray-100 flex-wrap">
                <h2 className="text-sm font-black text-[#1D1D42] uppercase tracking-wider">Recent Transactions</h2>
                <div className="flex items-center gap-2">
                    {/* Filter */}
                    <div className="relative flex items-center">
                        <FaFilter className="absolute left-2.5 w-3 h-3 text-[#5E6E8E] pointer-events-none" />
                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            aria-label="Filter transactions"
                            className="pl-8 pr-8 py-1.5 bg-white border border-gray-200 text-xs font-bold text-[#1D1D42] rounded-lg
                                 focus:outline-none focus:border-[#6C3EF4] appearance-none cursor-pointer hover:border-gray-300 transition-colors"
                        >
                            {TRANSACTION_FILTER_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>
                        <span className="absolute right-2.5 text-[#5E6E8E] pointer-events-none text-[8px] font-black">▼</span>
                    </div>

                    {/* Download */}
                    <button
                        aria-label="Download transactions"
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 text-xs font-bold text-[#1D1D42]
                               rounded-lg hover:border-[#6C3EF4] hover:text-[#6C3EF4] transition-all cursor-pointer"
                    >
                        <FaDownload className="w-3 h-3 text-[#1D1D42]" />
                        Download
                    </button>
                </div>
            </div>

            {/* Table */}
            <Table>
                <Table.Head>
                    <Table.Tr className="border-b border-gray-100 bg-slate-50/50">
                        <Table.Th className="text-[#5E6E8E] font-bold text-xs uppercase tracking-wider">Date &amp; Time</Table.Th>
                        <Table.Th className="text-[#5E6E8E] font-bold text-xs uppercase tracking-wider">Type</Table.Th>
                        <Table.Th className="text-[#5E6E8E] font-bold text-xs uppercase tracking-wider">Description</Table.Th>
                        <Table.Th className="text-[#5E6E8E] font-bold text-xs uppercase tracking-wider">Coins</Table.Th>
                        <Table.Th className="text-[#5E6E8E] font-bold text-xs uppercase tracking-wider">Balance</Table.Th>
                        <Table.Th className="text-[#5E6E8E] font-bold text-xs uppercase tracking-wider">Status</Table.Th>
                    </Table.Tr>
                </Table.Head>
                <Table.Body className="divide-y divide-gray-100">
                    {preview.map((tx) => (
                        <Table.Tr key={tx.id} className="hover:bg-slate-50/30 border-b border-gray-100 last:border-0">
                            <Table.Td>
                                <span className="text-[#1D1D42] font-semibold text-xs">{tx.datetime}</span>
                            </Table.Td>
                            <Table.Td>
                                <TypeBadge type={tx.type} />
                            </Table.Td>
                            <Table.Td>
                                <span className="text-[#1D1D42] font-bold text-xs">{tx.description}</span>
                            </Table.Td>
                            <Table.Td>
                                <CoinsCell value={tx.coins} />
                            </Table.Td>
                            <Table.Td>
                                <span className="text-[#1D1D42] font-bold text-xs">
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
            <div className="px-4 py-3 border-t border-gray-100 flex justify-center">
                <Link
                    to="#transactions"
                    className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-[#6C3EF4] hover:text-[#5b32cc] transition-colors mt-1"
                >
                    <span>View All Transactions</span>
                    <span className="text-[9px] font-black">&gt;</span>
                </Link>
            </div>
        </Card>
    );
};

export default RecentTransactions;
