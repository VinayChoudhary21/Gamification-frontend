import Card from '../../../components/ui/Card/Card';
import { BADGES_STATS } from '../services/badgesData';

const StatCard = ({ stat }) => (
    <Card className="flex-1 min-w-0">
        <div className="flex items-center gap-3">
            <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-2xl flex-shrink-0 shadow-md`}
                role="img"
                aria-label={stat.label}
            >
                {stat.icon}
            </div>
            <div>
                <p className="text-2xl font-extrabold text-white leading-tight">{stat.value}</p>
                <p className="text-xs font-semibold text-gray-400 mt-0.5">{stat.label}</p>
                <p className="text-[10px] text-gray-600 mt-0.5">{stat.sublabel}</p>
            </div>
        </div>
    </Card>
);

const BadgesStatsRow = () => (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.values(BADGES_STATS).map((stat) => (
            <StatCard key={stat.label} stat={stat} />
        ))}
    </div>
);

export default BadgesStatsRow;
