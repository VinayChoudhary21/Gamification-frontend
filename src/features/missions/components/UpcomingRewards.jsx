import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { UPCOMING_REWARDS } from '../services/missionsData';

const RewardItem = ({ reward }) => {
    const pct = Math.min(100, Math.round((reward.current / reward.total) * 100));
    const displayCurrent = reward.current.toLocaleString();
    const displayTotal = reward.total.toLocaleString();

    return (
        <div className="flex items-start gap-3 py-3 border-b border-dark-700/40 last:border-0">
            {/* Icon */}
            <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${reward.iconBg} flex items-center justify-center text-base flex-shrink-0`}
                role="img" aria-label={reward.title}
            >
                {reward.icon}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-0.5">
                    <p className="text-xs font-semibold text-gray-200 leading-tight">{reward.title}</p>
                    <span className={`text-xs font-bold flex-shrink-0 ml-2 ${reward.rewardColor}`}>
                        {reward.rewardIcon && <span className="mr-0.5">{reward.rewardIcon}</span>}
                        {reward.reward}
                    </span>
                </div>
                <p className="text-[10px] text-gray-600 mb-1.5">{reward.desc}</p>
                <div className="flex items-center gap-2">
                    <ProgressBar value={pct} max={100} size="xs" color={reward.color} className="flex-1" />
                    <span className="text-[10px] text-gray-600 flex-shrink-0 tabular-nums">
                        {displayCurrent}/{displayTotal}
                    </span>
                </div>
            </div>
        </div>
    );
};

const UpcomingRewards = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Upcoming Rewards</h2>
            <Link to="/rewards" className="text-xs text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
                View All Rewards →
            </Link>
        </div>
        <div>
            {UPCOMING_REWARDS.map((r) => (
                <RewardItem key={r.id} reward={r} />
            ))}
        </div>
    </Card>
);

export default UpcomingRewards;
