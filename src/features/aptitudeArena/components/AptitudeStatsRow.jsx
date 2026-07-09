import Card from '../../../components/ui/Card/Card';
import { APTITUDE_STATS } from '../services/aptitudeArenaData';
import { FaBullseye, FaClipboardList, FaChartLine, FaTrophy, FaFire } from 'react-icons/fa';

const StatIcon = ({ type, iconBg }) => {
    const ICON_MAP = {
        points: <FaBullseye className="w-5 h-5 text-white" />,
        tests: <FaClipboardList className="w-5 h-5 text-white" />,
        accuracy: <FaChartLine className="w-5 h-5 text-white" />,
        rank: <FaTrophy className="w-5 h-5 text-white" />,
        streak: <FaFire className="w-5 h-5 text-white" />,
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

const StatCard = ({ icon, iconBg, label, value, subLabel, isPositive, valueColor = 'text-white' }) => (
    <Card className="flex-1 min-w-0">
        <div className="flex items-start gap-3">
            <StatIcon type={icon} iconBg={iconBg} />
            <div className="min-w-0">
                <p className="text-xs text-gray-500 mb-1">{label}</p>
                <p className={`text-xl font-extrabold leading-tight ${valueColor}`}>{value}</p>
                <p className={`text-[10px] font-semibold mt-0.5 ${isPositive ? 'text-emerald-400' : 'text-gray-600'}`}>
                    {subLabel}
                </p>
            </div>
        </div>
    </Card>
);

const AptitudeStatsRow = () => {
    const s = APTITUDE_STATS;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Total Points */}
            <StatCard
                icon="points"
                iconBg="from-purple-500 to-indigo-600"
                label={s.totalPoints.label}
                value={s.totalPoints.value}
                subLabel={s.totalPoints.change}
                isPositive={s.totalPoints.isPositive}
                valueColor="text-purple-400"
            />

            {/* Tests Attempted */}
            <StatCard
                icon="tests"
                iconBg="from-blue-500 to-sky-600"
                label={s.testsAttempted.label}
                value={s.testsAttempted.value}
                subLabel={s.testsAttempted.change}
                isPositive={s.testsAttempted.isPositive}
                valueColor="text-sky-400"
            />

            {/* Average Accuracy */}
            <StatCard
                icon="accuracy"
                iconBg="from-emerald-500 to-teal-600"
                label={s.averageAccuracy.label}
                value={s.averageAccuracy.value}
                subLabel={s.averageAccuracy.change}
                isPositive={s.averageAccuracy.isPositive}
                valueColor="text-emerald-400"
            />

            {/* Global Rank */}
            <StatCard
                icon="rank"
                iconBg="from-amber-500 to-orange-600"
                label={s.globalRank.label}
                value={s.globalRank.value}
                subLabel={s.globalRank.change}
                isPositive={s.globalRank.isPositive}
                valueColor="text-amber-400"
            />

            {/* Day Streak */}
            <StatCard
                icon="streak"
                iconBg="from-indigo-500 to-purple-600"
                label={s.dayStreak.label}
                value={s.dayStreak.value}
                subLabel={s.dayStreak.change}
                isPositive={s.dayStreak.isPositive}
                valueColor="text-indigo-400"
            />
        </div>
    );
};

export default AptitudeStatsRow;
