import Card from '../../../components/ui/Card/Card';
import { BRAIN_GYM_STATS } from '../services/brainGymData';
import { FaBrain, FaBullseye, FaCheckCircle, FaFire, FaTrophy } from 'react-icons/fa';

const StatIcon = ({ type, iconBg }) => {
    const ICON_MAP = {
        brain: <FaBrain className="w-5 h-5 text-white" />,
        workouts: <FaBullseye className="w-5 h-5 text-white" />,
        accuracy: <FaCheckCircle className="w-5 h-5 text-white" />,
        streak: <FaFire className="w-5 h-5 text-white" />,
        rank: <FaTrophy className="w-5 h-5 text-white" />,
    };

    return (
        <div
            className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${iconBg} flex items-center justify-center flex-shrink-0`}
            aria-hidden="true"
        >
            {ICON_MAP[type]}
        </div>
    );
};

const StatCard = ({ icon, iconBg, label, value, subLabel, valueColor = 'text-white' }) => (
    <Card className="flex-1 min-w-0">
        <div className="flex items-start gap-3">
            <StatIcon type={icon} iconBg={iconBg} />
            <div className="min-w-0">
                <p className="text-xs text-gray-500 mb-1">{label}</p>
                <p className={`text-xl font-extrabold leading-tight ${valueColor}`}>{value}</p>
                <p className="text-[10px] text-gray-600 mt-0.5">{subLabel}</p>
            </div>
        </div>
    </Card>
);

const BrainGymStatsRow = () => {
    const s = BRAIN_GYM_STATS;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Brain Points */}
            <StatCard
                icon="brain"
                iconBg="from-purple-500 to-indigo-600"
                label={s.brainPoints.label}
                value={s.brainPoints.value}
                subLabel={s.brainPoints.change}
                valueColor="text-purple-400"
            />

            {/* Workouts Completed */}
            <StatCard
                icon="workouts"
                iconBg="from-blue-500 to-sky-600"
                label={s.workoutsCompleted.label}
                value={s.workoutsCompleted.value}
                subLabel={s.workoutsCompleted.change}
                valueColor="text-sky-400"
            />

            {/* Accuracy Rate */}
            <StatCard
                icon="accuracy"
                iconBg="from-emerald-500 to-teal-600"
                label={s.accuracyRate.label}
                value={s.accuracyRate.value}
                subLabel={s.accuracyRate.change}
                valueColor="text-emerald-400"
            />

            {/* Day Streak */}
            <StatCard
                icon="streak"
                iconBg="from-amber-500 to-orange-600"
                label={s.dayStreak.label}
                value={s.dayStreak.value}
                subLabel={s.dayStreak.change}
                valueColor="text-amber-400"
            />

            {/* Global Rank */}
            <StatCard
                icon="rank"
                iconBg="from-indigo-500 to-purple-600"
                label={s.globalRank.label}
                value={s.globalRank.value}
                subLabel={s.globalRank.change}
                valueColor="text-indigo-400"
            />
        </div>
    );
};

export default BrainGymStatsRow;
