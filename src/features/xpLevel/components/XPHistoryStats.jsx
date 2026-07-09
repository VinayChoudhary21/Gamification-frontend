import Card from '../../../components/ui/Card/Card';
import { XP_HISTORY_STATS } from '../services/xpLevelData';
import { FaArrowUp, FaArrowDown, FaCalendarAlt, FaChartBar } from 'react-icons/fa';

/* Icon renderer */
const StatIcon = ({ type, iconBg }) => {
    const ICON_MAP = {
        xp: <span className="text-white font-extrabold text-base leading-none">XP</span>,
        up: <FaArrowUp className="w-5 h-5 text-white" />,
        down: <FaArrowDown className="w-5 h-5 text-white" />,
        cal: <FaCalendarAlt className="w-5 h-5 text-white" />,
        bar: <FaChartBar className="w-5 h-5 text-white" />,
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

const XPHistoryStats = () => {
    const s = XP_HISTORY_STATS;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Total XP */}
            <StatCard
                icon="xp"
                iconBg="gradient-primary"
                label="Total XP"
                value={s.totalXP.value}
                subLabel={s.totalXP.label}
            />

            {/* XP Earned */}
            <StatCard
                icon="up"
                iconBg="from-emerald-500 to-teal-600"
                label="XP Earned"
                value={s.xpEarned.value}
                subLabel={s.xpEarned.label}
                valueColor="text-emerald-400"
            />

            {/* XP Deducted */}
            <StatCard
                icon="down"
                iconBg="from-red-500 to-rose-600"
                label="XP Deducted"
                value={s.xpDeducted.value}
                subLabel={s.xpDeducted.label}
                valueColor="text-red-400"
            />

            {/* Daily Average */}
            <StatCard
                icon="cal"
                iconBg="from-sky-500 to-blue-600"
                label="Daily Average"
                value={s.dailyAverage.value}
                subLabel={s.dailyAverage.label}
                valueColor="text-sky-400"
            />

            {/* Best Day */}
            <StatCard
                icon="bar"
                iconBg="from-amber-500 to-orange-600"
                label="Best Day"
                value={s.bestDay.value}
                subLabel={s.bestDay.label}
                valueColor="text-amber-400"
            />
        </div>
    );
};

export default XPHistoryStats;
