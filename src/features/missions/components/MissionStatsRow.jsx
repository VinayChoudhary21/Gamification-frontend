import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { MISSION_STATS, STREAK_DATA } from '../services/missionsData';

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
                <p className="text-2xl font-extrabold text-white leading-tight">{stat.value}</p>
                <p className="text-xs font-semibold text-gray-400 mt-0.5 leading-tight">{stat.label}</p>
                {stat.link ? (
                    <Link to="/rewards" className="text-[10px] text-primary-400 font-semibold hover:text-primary-300 transition-colors">
                        {stat.sublabel} →
                    </Link>
                ) : (
                    <p className="text-[10px] text-gray-600">{stat.sublabel}</p>
                )}
            </div>
        </div>
    </Card>
);

const StreakCard = () => (
    <Card className="flex-shrink-0">
        <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl gradient-gold flex items-center justify-center text-xl flex-shrink-0 shadow-md">
                🔥
            </div>
            <div>
                <p className="text-[10px] text-gray-500 mb-0.5">Current Streak</p>
                <p className="text-xl font-extrabold text-white leading-tight">{STREAK_DATA.days} Days</p>
                <p className="text-[10px] text-amber-400 font-semibold">{STREAK_DATA.label}</p>
                {/* Week dots */}
                <div className="flex items-center gap-1 mt-1.5">
                    {STREAK_DATA.weekDays.map((d, i) => (
                        <div key={i} className="flex flex-col items-center gap-0.5">
                            {d.active ? (
                                <span className="w-4 h-4 rounded-full bg-primary-500 flex items-center justify-center" aria-label={`${d.label} active`}>
                                    <span className="text-white text-[8px] font-bold">✓</span>
                                </span>
                            ) : (
                                <span className="w-4 h-4 rounded-full border border-dark-600" aria-label={`${d.label} inactive`} />
                            )}
                            <span className="text-[9px] text-gray-600">{d.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    </Card>
);

const MissionStatsRow = () => (
    <div className="flex gap-3 flex-wrap">
        {Object.values(MISSION_STATS).map((stat) => (
            <StatCard key={stat.label} stat={stat} />
        ))}
        <StreakCard />
    </div>
);

export default MissionStatsRow;
