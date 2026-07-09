import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { STREAK_STATS, NEXT_REWARD } from '../services/streaksData';
import { FaArrowUp } from 'react-icons/fa';

const StatCard = ({ stat }) => (
    <Card className="flex-1 min-w-0">
        <div className="flex items-center gap-3">
            <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-xl flex-shrink-0 shadow-md`}
                role="img" aria-label={stat.label}
            >
                {stat.icon}
            </div>
            <div className="min-w-0">
                <p className="text-2xl font-extrabold text-white leading-tight">
                    {stat.value}{stat.unit && <span className="text-sm font-semibold text-gray-400 ml-1">{stat.unit}</span>}
                </p>
                <p className="text-xs font-semibold text-gray-400 mt-0.5 leading-tight">{stat.label}</p>
                {stat.positive ? (
                    <div className="flex items-center gap-1 mt-0.5">
                        <FaArrowUp className="w-2.5 h-2.5 text-emerald-400" />
                        <span className="text-[10px] font-semibold text-emerald-400">{stat.sublabel}</span>
                    </div>
                ) : (
                    <p className="text-[10px] text-gray-600 mt-0.5">{stat.sublabel}</p>
                )}
            </div>
        </div>
    </Card>
);

const NextRewardCard = () => (
    <Card className="flex-shrink-0 min-w-[200px]">
        <div className="flex items-start gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-2xl flex-shrink-0">
                {NEXT_REWARD.icon}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[10px] text-gray-500 mb-0.5">Next Streak Reward</p>
                <p className="text-sm font-bold text-white leading-tight">{NEXT_REWARD.title}</p>
                <div className="flex flex-wrap gap-1.5 mt-1 mb-2">
                    {NEXT_REWARD.rewards.map((r) => (
                        <span key={r} className="text-[10px] text-primary-400 font-semibold">• {r}</span>
                    ))}
                </div>
                <ProgressBar value={NEXT_REWARD.current} max={NEXT_REWARD.target} size="xs" color="primary" />
                <p className="text-[10px] text-gray-500 mt-1">{NEXT_REWARD.current} / {NEXT_REWARD.target} Days</p>
            </div>
        </div>
    </Card>
);

const StreakStatsRow = () => (
    <div className="flex gap-3 flex-wrap">
        {Object.values(STREAK_STATS).map((stat) => (
            <StatCard key={stat.label} stat={stat} />
        ))}
        <NextRewardCard />
    </div>
);

export default StreakStatsRow;
