import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { useDashboard } from '../pages/Dashboard';
import { RECENT_ACHIEVEMENTS } from '../services/dashboardData';

const BG_CONFIG = {
    1: 'bg-purple-50 text-purple-600 border-purple-100', // Code Master
    2: 'bg-amber-50 text-amber-600 border-amber-100', // Level up
    3: 'bg-sky-50 text-sky-600 border-sky-100', // Array Challenge
    4: 'bg-rose-50 text-rose-600 border-rose-100', // Streak
};

const AchievementRow = ({ item }) => {
    const configClass = BG_CONFIG[item.id] || 'bg-slate-50 text-slate-500 border-slate-100';

    return (
        <div className="flex items-center gap-3 select-none">
            {/* Round icon badge */}
            <div
                className={`w-9 h-9 rounded-full border flex items-center justify-center text-base flex-shrink-0 ${configClass}`}
                role="img"
                aria-label={item.title}
            >
                {item.icon}
            </div>

            {/* Labels info */}
            <div className="flex-1 min-w-0 leading-none">
                <h4 className="text-xs font-bold text-[#1D1D42] truncate mb-1">{item.title}</h4>
                <p className="text-[9.5px] text-gray-400 font-bold leading-none">{item.time}</p>
            </div>

            {/* XP Value */}
            <span className="text-[11px] font-black text-emerald-500 flex-shrink-0">{item.xp}</span>
        </div>
    );
};

const RecentAchievements = () => {
    const context = useDashboard();
    const achievementsList = context ? context.achievements : RECENT_ACHIEVEMENTS;

    return (
        <Card className="shadow-sm border border-slate-100/80 bg-white flex flex-col justify-between h-full gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-700/40 pb-2.5">
                <h2 className="text-xs font-extrabold text-[#1D1D42] uppercase tracking-wider">Recent Achievements</h2>
                <Link to="/achievements" className="text-[10px] text-primary-500 hover:text-primary-600 font-bold">
                    View All
                </Link>
            </div>

            {/* Log list */}
            <div className="space-y-3 flex-1">
                {achievementsList.map((item) => (
                    <AchievementRow key={item.id} item={item} />
                ))}
            </div>
        </Card>
    );
};

export default RecentAchievements;
