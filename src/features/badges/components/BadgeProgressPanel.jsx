import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { BADGE_PROGRESS, RECENT_BADGE_EARNED, HOW_TO_EARN_MORE } from '../services/badgesData';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { FaCheckCircle, FaCircle } from 'react-icons/fa';

/* ── Donut Progress Chart ── */
const BadgeProgressChart = () => {
    const { percentage, breakdown } = BADGE_PROGRESS;
    const donutData = [
        { value: percentage, color: '#5d72ff' },
        { value: 100 - percentage, color: '#1a1d2e' },
    ];

    return (
        <Card>
            <h2 className="text-sm font-bold text-white mb-4">Badge Progress</h2>

            {/* Donut */}
            <div className="relative w-36 h-36 mx-auto mb-4">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={donutData}
                            cx="50%"
                            cy="50%"
                            innerRadius={44}
                            outerRadius={66}
                            startAngle={90}
                            endAngle={-270}
                            dataKey="value"
                            strokeWidth={0}
                        >
                            {donutData.map((entry, i) => (
                                <Cell key={i} fill={entry.color} cornerRadius={i === 0 ? 4 : 0} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                {/* Center label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <p className="text-2xl font-extrabold text-white leading-none">{percentage}%</p>
                    <p className="text-[10px] text-gray-500 mt-0.5">Overall Progress</p>
                </div>
            </div>

            {/* Breakdown by rarity */}
            <div className="space-y-2">
                {breakdown.map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} aria-hidden="true" />
                            <span className="text-xs text-gray-400">{item.label}</span>
                        </div>
                        <span className="text-xs font-bold text-white">{item.count}</span>
                    </div>
                ))}
            </div>
        </Card>
    );
};

/* ── Recent Badge Earned ── */
const RecentBadgePanel = () => {
    const { badge, earnedAt } = RECENT_BADGE_EARNED;
    if (!badge) return null;

    return (
        <Card>
            <h2 className="text-sm font-bold text-white mb-3">Recent Badge Earned</h2>

            <div className="flex items-start gap-3 mb-4">
                {/* Mini hex */}
                <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 shadow-md"
                    style={{
                        background: `linear-gradient(135deg, ${badge.gradient[0]}, ${badge.gradient[1]})`,
                    }}
                    role="img"
                    aria-label={badge.name}
                >
                    {badge.icon}
                </div>
                <div className="min-w-0">
                    <p className="text-xs font-bold text-white leading-tight">{badge.name}</p>
                    <p className="text-[10px] text-gray-500 mt-0.5 leading-snug">{badge.desc}</p>
                    <p className="text-[10px] text-emerald-400 font-semibold mt-1">Earned on {earnedAt}</p>
                </div>
            </div>

            <Button variant="outline" size="sm" fullWidth>
                View All Earned Badges
            </Button>
        </Card>
    );
};

/* ── How to Earn More Badges ── */
const HowToEarnMorePanel = () => (
    <Card>
        <h2 className="text-sm font-bold text-white mb-3">How to Earn More Badges?</h2>
        <div className="space-y-2">
            {HOW_TO_EARN_MORE.map((item) => (
                <div key={item.id} className="flex items-center gap-2.5">
                    {item.checked ? (
                        <FaCheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    ) : (
                        <FaCircle className="w-3.5 h-3.5 text-dark-600 flex-shrink-0" />
                    )}
                    <span className={`text-xs ${item.checked ? 'text-gray-300' : 'text-gray-500'}`}>{item.text}</span>
                </div>
            ))}
        </div>
    </Card>
);

/* ── Combined right sidebar panel ── */
const BadgeProgressPanel = () => (
    <div className="flex flex-col gap-4 w-full">
        <BadgeProgressChart />
        <RecentBadgePanel />
        <HowToEarnMorePanel />
    </div>
);

export default BadgeProgressPanel;
