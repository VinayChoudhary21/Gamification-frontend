import Card from '../../../components/ui/Card/Card';
import { PLACEMENT_STATS } from '../services/placementsData';
import { FaBriefcase, FaPaperPlane, FaCheckCircle, FaUsers, FaTrophy } from 'react-icons/fa';

const StatIcon = ({ type, iconBg }) => {
    const ICON_MAP = {
        opportunities: <FaBriefcase className="w-5 h-5 text-white" />,
        applied: <FaPaperPlane className="w-5 h-5 text-white" />,
        shortlisted: <FaCheckCircle className="w-5 h-5 text-white" />,
        interviews: <FaUsers className="w-5 h-5 text-white" />,
        offers: <FaTrophy className="w-5 h-5 text-white" />,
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
                <p className={`text-[10px] font-semibold mt-0.5 ${isPositive ? 'text-emerald-400' : isPositive === false ? 'text-rose-400' : 'text-gray-400'}`}>
                    {subLabel}
                </p>
            </div>
        </div>
    </Card>
);

const PlacementsStatsRow = () => {
    const s = PLACEMENT_STATS;

    return (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            {/* Total Opportunities */}
            <StatCard
                icon="opportunities"
                iconBg="from-purple-500 to-indigo-600"
                label={s.totalOpportunities.label}
                value={s.totalOpportunities.value}
                subLabel={s.totalOpportunities.change}
                isPositive={s.totalOpportunities.isPositive}
                valueColor="text-purple-400"
            />

            {/* Applications Applied */}
            <StatCard
                icon="applied"
                iconBg="from-blue-500 to-sky-600"
                label={s.applicationsApplied.label}
                value={s.applicationsApplied.value}
                subLabel={s.applicationsApplied.change}
                isPositive={s.applicationsApplied.isPositive}
                valueColor="text-sky-400"
            />

            {/* Shortlisted */}
            <StatCard
                icon="shortlisted"
                iconBg="from-emerald-500 to-teal-600"
                label={s.shortlisted.label}
                value={s.shortlisted.value}
                subLabel={s.shortlisted.change}
                isPositive={s.shortlisted.isPositive}
                valueColor="text-emerald-400"
            />

            {/* Interviews */}
            <StatCard
                icon="interviews"
                iconBg="from-amber-500 to-orange-600"
                label={s.interviews.label}
                value={s.interviews.value}
                subLabel={s.interviews.change}
                isPositive={s.interviews.isPositive}
                valueColor="text-amber-400"
            />

            {/* Offers Received */}
            <StatCard
                icon="offers"
                iconBg="from-indigo-500 to-purple-600"
                label={s.offersReceived.label}
                value={s.offersReceived.value}
                subLabel={s.offersReceived.change}
                isPositive={s.offersReceived.isPositive}
                valueColor="text-indigo-400"
            />
        </div>
    );
};

export default PlacementsStatsRow;
