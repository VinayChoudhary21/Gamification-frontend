import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Avatar from '../../../components/ui/Avatar/Avatar';
import { ALL_LEARNERS, LEVEL_LABEL_COLORS } from '../services/leaderboardData';
import { FaArrowUp, FaArrowDown, FaMinus, FaChevronRight } from 'react-icons/fa';

const ChangeCell = ({ change }) => {
    if (change === 0) return <span className="text-gray-600 text-xs flex items-center gap-0.5"><FaMinus className="w-2 h-2" /></span>;
    return change > 0
        ? <span className="text-emerald-400 text-xs font-bold flex items-center gap-0.5"><FaArrowUp className="w-2.5 h-2.5" />{change}</span>
        : <span className="text-red-400 text-xs font-bold flex items-center gap-0.5"><FaArrowDown className="w-2.5 h-2.5" />{Math.abs(change)}</span>;
};

const LevelPill = ({ label }) => {
    const cls = LEVEL_LABEL_COLORS[label] || 'text-gray-400 bg-dark-600 border border-dark-500';
    return <span className={`px-2 py-0.5 rounded-md text-[10px] font-semibold ${cls}`}>{label}</span>;
};

const LeaderboardTable = () => (
    <Card padding={false}>
        {/* Header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-dark-700/60">
            <span className="text-sm" aria-hidden="true">👥</span>
            <h2 className="text-sm font-bold text-white">All Learners</h2>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
            <table className="w-full min-w-max" role="table">
                <thead>
                    <tr className="border-b border-dark-700/60">
                        {['Rank', 'Learner', 'Level', 'XP Earned', 'Country', 'Change'].map((h) => (
                            <th key={h} className="px-4 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                                {h}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-dark-700/40">
                    {ALL_LEARNERS.map((row) => (
                        <tr key={row.rank} className="hover:bg-dark-700/30 transition-colors">
                            <td className="px-4 py-3">
                                <span className="text-sm font-bold text-gray-400">{row.rank}</span>
                            </td>
                            <td className="px-4 py-3">
                                <div className="flex items-center gap-2.5">
                                    <Avatar name={row.name} size="sm" />
                                    <span className="text-xs font-semibold text-gray-200 whitespace-nowrap">{row.name}</span>
                                </div>
                            </td>
                            <td className="px-4 py-3">
                                <div className="flex items-center gap-1.5">
                                    <LevelPill label={row.levelLabel} />
                                    <span className="text-[10px] text-gray-600">Lv. {row.level}</span>
                                </div>
                            </td>
                            <td className="px-4 py-3">
                                <span className="text-xs font-bold text-white whitespace-nowrap">{row.xp}</span>
                            </td>
                            <td className="px-4 py-3">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-base" aria-hidden="true">{row.country}</span>
                                    <span className="text-xs text-gray-400">{row.countryName}</span>
                                </div>
                            </td>
                            <td className="px-4 py-3">
                                <ChangeCell change={row.change} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {/* Footer */}
        <div className="px-4 py-3 border-t border-dark-700/60 flex justify-center">
            <Link
                to="/leaderboards/full"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
            >
                View Full Leaderboard <FaChevronRight className="w-2.5 h-2.5" />
            </Link>
        </div>
    </Card>
);

export default LeaderboardTable;
