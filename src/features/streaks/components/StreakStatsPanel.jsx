import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { STREAK_DETAIL_STATS } from '../services/streaksData';
import { FaChevronRight } from 'react-icons/fa';

/* Semi-circle gauge */
const StreakGauge = ({ value, max = 45 }) => {
    const pct = Math.min(value / max, 1);
    const angle = pct * 180; // 0 = left, 180 = right

    // SVG arc parameters
    const cx = 80, cy = 80, r = 60;
    const startAngle = 180, endAngle = startAngle + angle;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const x1 = cx + r * Math.cos(toRad(startAngle));
    const y1 = cy + r * Math.sin(toRad(startAngle));
    const x2 = cx + r * Math.cos(toRad(endAngle));
    const y2 = cy + r * Math.sin(toRad(endAngle));
    const largeArc = angle > 180 ? 1 : 0;

    return (
        <div className="flex justify-center mb-2">
            <svg width="160" height="90" viewBox="0 0 160 90" aria-label={`${value} day streak`}>
                {/* Track */}
                <path
                    d={`M ${cx - r},${cy} A ${r},${r} 0 0,1 ${cx + r},${cy}`}
                    fill="none" stroke="#2a2d4a" strokeWidth="10" strokeLinecap="round"
                />
                {/* Progress arc */}
                {angle > 0 && (
                    <path
                        d={`M ${x1},${y1} A ${r},${r} 0 ${largeArc},1 ${x2},${y2}`}
                        fill="none" stroke="url(#gaugeGrad)" strokeWidth="10" strokeLinecap="round"
                    />
                )}
                <defs>
                    <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f97316" />
                        <stop offset="100%" stopColor="#ef4444" />
                    </linearGradient>
                </defs>
                {/* Center icon + value */}
                <text x={cx} y={cy - 4} textAnchor="middle" className="fill-orange-400" fontSize="18" fontWeight="900" fill="#f97316">🔥</text>
                <text x={cx} y={cy + 16} textAnchor="middle" fontSize="22" fontWeight="900" fill="white">{value}</text>
                <text x={cx} y={cy + 30} textAnchor="middle" fontSize="10" fill="#6b7280">Days</text>
            </svg>
        </div>
    );
};

const StreakStatsPanel = () => (
    <Card className="flex flex-col gap-3">
        <h2 className="text-sm font-bold text-white">Streak Stats</h2>

        {/* Gauge */}
        <StreakGauge value={21} max={45} />
        <p className="text-xs text-gray-500 text-center -mt-2 mb-1">Current Streak</p>

        {/* Stats */}
        <div className="space-y-2">
            {STREAK_DETAIL_STATS.map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="text-sm flex-shrink-0" aria-hidden="true">{stat.icon}</span>
                        <span className="text-xs text-gray-400">{stat.label}</span>
                    </div>
                    <div className="text-right">
                        <span className={`text-xs font-bold ${stat.color}`}>{stat.value}</span>
                        {stat.sublabel && (
                            <p className="text-[10px] text-emerald-400 font-semibold leading-tight">{stat.sublabel}</p>
                        )}
                    </div>
                </div>
            ))}
        </div>

        <Button variant="primary" size="sm" fullWidth rightIcon={<FaChevronRight className="w-3 h-3" />}>
            View Streak History
        </Button>
    </Card>
);

export default StreakStatsPanel;
