import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { UPCOMING_REWARDS } from '../services/dashboardData';

const COLOR_MAP = {
    'text-amber-400': 'text-amber-500',
    'text-purple-400': 'text-purple-500',
    'text-primary-400': 'text-primary-500',
};

const RewardItem = ({ reward }) => {
    const percentage = reward.reverse
        ? Math.max(0, 100 - Math.round((reward.current / reward.total) * 100))
        : Math.min(100, Math.round((reward.current / reward.total) * 100));

    const textTheme = COLOR_MAP[reward.color] || 'text-primary-500';

    return (
        <div className="space-y-1.5 select-none">
            <div className="flex items-center gap-2">
                <span className="text-lg flex-shrink-0" role="img" aria-hidden="true">{reward.icon}</span>
                <div className="flex-1 min-w-0 leading-none">
                    <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs font-bold ${textTheme}`}>{reward.title}</span>
                        <span className="text-[9.5px] text-[#1D1D42] font-black ml-2 flex-shrink-0">
                            {reward.current.toLocaleString()} / {reward.total.toLocaleString()}
                        </span>
                    </div>
                    <p className="text-[9px] text-gray-400 font-bold leading-none">{reward.description}</p>
                </div>
            </div>
            <ProgressBar value={percentage} max={100} size="xs" color="gold" />
        </div>
    );
};

const UpcomingRewards = () => {
    return (
        <Card className="shadow-sm border border-slate-100/80 bg-white flex flex-col justify-between h-full gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-700/40 pb-2.5">
                <h2 className="text-xs font-extrabold text-[#1D1D42] uppercase tracking-wider">Upcoming Rewards</h2>
                <Link to="/rewards" className="text-[10px] text-primary-500 hover:text-primary-600 font-bold">
                    View All
                </Link>
            </div>

            {/* Content items */}
            <div className="space-y-4 flex-1">
                {UPCOMING_REWARDS.map((reward) => (
                    <RewardItem key={reward.id} reward={reward} />
                ))}
            </div>
        </Card>
    );
};

export default UpcomingRewards;
