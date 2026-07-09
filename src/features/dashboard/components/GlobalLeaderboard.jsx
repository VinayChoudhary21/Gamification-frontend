import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Avatar from '../../../components/ui/Avatar/Avatar';
import Badge from '../../../components/ui/Badge/Badge';
import { LEADERBOARD } from '../services/dashboardData';

const RANK_MEDALS = { 1: '🥇', 2: '🥈', 3: '🥉' };

const LeaderboardRow = ({ entry }) => (
    <div
        className={`flex items-center gap-2.5 p-2 rounded-xl transition-all duration-150 border select-none
            ${entry.isYou
                ? 'bg-primary-50/30 border-primary-500/10 shadow-sm shadow-primary-500/5'
                : 'bg-white border-transparent hover:bg-slate-50/50 hover:border-slate-100'
            }`}
    >
        {/* Rank */}
        <div className="w-5 text-center flex-shrink-0">
            {RANK_MEDALS[entry.rank] ? (
                <span className="text-sm" aria-label={`Rank ${entry.rank}`}>{RANK_MEDALS[entry.rank]}</span>
            ) : (
                <span className="text-[10px] font-black text-gray-400">{entry.rank}</span>
            )}
        </div>

        {/* Avatar */}
        <Avatar name={entry.name} size="xs" className="flex-shrink-0" />

        {/* Info */}
        <div className="flex-1 min-w-0 leading-none">
            <div className="flex items-center gap-1.5 mb-1">
                <span className={`text-xs font-bold truncate ${entry.isYou ? 'text-primary-500' : 'text-[#1D1D42]'}`}>
                    {entry.name}
                </span>
                {entry.isYou && <Badge variant="primary" size="xs" className="px-1 text-[8.5px] uppercase tracking-wider font-extrabold">You</Badge>}
            </div>
            <p className="text-[9px] text-gray-400 font-bold leading-none">{entry.level}</p>
        </div>

        {/* XP */}
        <span className="text-[10.5px] font-black text-[#1D1D42] flex-shrink-0">{entry.xp}</span>
    </div>
);

const GlobalLeaderboard = () => {
    return (
        <Card className="shadow-sm border border-slate-100/80 bg-white flex flex-col justify-between h-full gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-700/40 pb-2.5">
                <h2 className="text-xs font-extrabold text-[#1D1D42] uppercase tracking-wider">Global Leaderboard</h2>
                <Link to="/leaderboards" className="text-[10px] text-primary-500 hover:text-primary-600 font-bold">
                    View All
                </Link>
            </div>

            {/* List */}
            <div className="space-y-1.5 flex-1">
                {LEADERBOARD.map((entry) => (
                    <LeaderboardRow key={entry.rank} entry={entry} />
                ))}
            </div>
        </Card>
    );
};

export default GlobalLeaderboard;
