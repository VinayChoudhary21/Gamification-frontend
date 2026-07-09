import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import Table from '../../../components/ui/Table/Table';
import { LEADERBOARD_FILTERS, LEADERBOARD_LIST } from '../services/hallOfFameData';
import { FaChevronDown } from 'react-icons/fa';

const CountryFlag = ({ name }) => {
    if (name === 'India') {
        return (
            <div className="flex items-center gap-1.5 font-bold text-gray-400 select-none">
                {/* SVG India Flag */}
                <svg className="w-4 h-3 border border-dark-700/60 flex-shrink-0" viewBox="0 0 900 600" fill="none">
                    <rect width="900" height="600" fill="#ffffff" />
                    {/* Saffron */}
                    <rect width="900" height="200" fill="#FF9933" />
                    {/* Green */}
                    <rect y="400" width="900" height="200" fill="#128807" />
                    {/* Ashoka Chakra */}
                    <circle cx="450" cy="300" r="80" stroke="#000080" strokeWidth="10" />
                    <circle cx="450" cy="300" r="10" fill="#000080" />
                </svg>
                <span>India</span>
            </div>
        );
    }
    return <span>{name}</span>;
};

const RankBadge = ({ rank }) => {
    // Return golden, silver, bronze medals or number
    if (rank === 1) {
        return (
            <div className="w-6 h-6 rounded-full bg-amber-400 text-blue-950 font-black text-xs flex items-center justify-center border-2 border-amber-300 shadow-sm shadow-amber-400/25">
                1
            </div>
        );
    }
    if (rank === 2) {
        return (
            <div className="w-6 h-6 rounded-full bg-slate-300 text-slate-900 font-black text-xs flex items-center justify-center border-2 border-slate-200 shadow-sm shadow-slate-300/25">
                2
            </div>
        );
    }
    if (rank === 3) {
        return (
            <div className="w-6 h-6 rounded-full bg-amber-700 text-white font-black text-xs flex items-center justify-center border-2 border-amber-600 shadow-sm shadow-amber-700/25">
                3
            </div>
        );
    }
    return <span className="font-bold text-gray-500 pl-2">{rank}</span>;
};

const LearnerBadge = ({ type }) => {
    switch (type) {
        case 'Pro Learner':
            return (
                <span className="text-[8.5px] font-bold text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded border border-purple-500/15">
                    Pro Learner
                </span>
            );
        case 'Advanced Learner':
            return (
                <span className="text-[8.5px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/15">
                    Advanced Learner
                </span>
            );
        default:
            return (
                <span className="text-[8.5px] font-bold text-sky-400 bg-sky-500/10 px-1.5 py-0.5 rounded border border-sky-500/15">
                    Intermediate
                </span>
            );
    }
};

const LeaderboardTable = () => {
    const [filter, setFilter] = useState('xp');

    return (
        <Card className="flex flex-col gap-4">
            {/* Filter Tabs Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-dark-750 pb-2">
                <div className="flex flex-wrap items-center gap-1.5">
                    {LEADERBOARD_FILTERS.map((f) => {
                        const isActive = f.id === filter;

                        return (
                            <button
                                key={f.id}
                                onClick={() => setFilter(f.id)}
                                className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer
                                    ${isActive
                                        ? 'bg-primary-500 text-white shadow-sm shadow-primary-500/20'
                                        : 'hover:bg-dark-900/50 text-gray-400 hover:text-white border border-transparent hover:border-dark-700/60'
                                    }`}
                            >
                                {f.label}
                            </button>
                        );
                    })}
                </div>

                {/* Dropdown calendar period */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-900 border border-dark-700/60 rounded-xl text-gray-400 text-[10px] font-bold cursor-pointer hover:border-dark-600 select-none">
                    <span>This Month</span>
                    <FaChevronDown className="w-2.5 h-2.5" />
                </div>
            </div>

            {/* Leaderboard Table List */}
            <div className="border border-dark-700/40 rounded-xl overflow-hidden bg-dark-900/20">
                <Table>
                    <Table.Head>
                        <Table.Tr className="bg-dark-900/35">
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Rank</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Learner</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Level</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">XP Earned</Table.Th>
                            <Table.Th className="text-[10px] font-bold text-gray-500 py-2.5 px-3">Country</Table.Th>
                        </Table.Tr>
                    </Table.Head>
                    <Table.Body>
                        {LEADERBOARD_LIST.map((learner) => (
                            <Table.Tr key={learner.rank} className="border-b border-dark-700/30 text-xs">
                                {/* Rank cell */}
                                <Table.Td className="py-2.5 px-3">
                                    <RankBadge rank={learner.rank} />
                                </Table.Td>

                                {/* Learner profile image, name & badge */}
                                <Table.Td className="py-2.5 px-3">
                                    <div className="flex items-center gap-2.5">
                                        <img
                                            src={learner.avatarUrl}
                                            alt={learner.name}
                                            className="w-8 h-8 rounded-full object-cover border border-dark-700/50"
                                        />
                                        <div className="flex items-center gap-2 min-w-0">
                                            <span className="font-extrabold text-white truncate max-w-[130px]">
                                                {learner.name}
                                            </span>
                                            <LearnerBadge type={learner.badge} />
                                        </div>
                                    </div>
                                </Table.Td>

                                {/* Level */}
                                <Table.Td className="py-2.5 px-3 font-semibold text-sky-400">
                                    Lv. {learner.level}
                                </Table.Td>

                                {/* XP Earned */}
                                <Table.Td className="py-2.5 px-3 font-black text-gray-300">
                                    {learner.xp}
                                </Table.Td>

                                {/* Country */}
                                <Table.Td className="py-2.5 px-3">
                                    <CountryFlag name={learner.country} />
                                </Table.Td>
                            </Table.Tr>
                        ))}
                    </Table.Body>
                </Table>
            </div>

            {/* Bottom action link */}
            <div className="flex justify-center pt-2">
                <a
                    href="#full-leaderboard"
                    className="text-xs font-bold text-primary-400 hover:text-primary-300 transition-all flex items-center gap-1.5"
                >
                    <span>View Full Leaderboard</span>
                    <span>→</span>
                </a>
            </div>
        </Card>
    );
};

export default LeaderboardTable;
