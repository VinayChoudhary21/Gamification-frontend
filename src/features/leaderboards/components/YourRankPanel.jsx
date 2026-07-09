import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { YOUR_RANK, LEADERBOARD_STATS, RISING_STARS } from '../services/leaderboardData';
import { FaArrowUp, FaChartLine } from 'react-icons/fa';

/* ── Your Rank Card ── */
const YourRankCard = () => {
    const { rank, change, xp, level, levelLabel, progress, max, nextLevel } = YOUR_RANK;

    return (
        <div className="bg-gradient-to-br from-primary-900/80 to-dark-800 border border-primary-500/30 rounded-2xl p-4">
            <p className="text-xs font-semibold text-gray-400 mb-3">Your Rank</p>

            <div className="flex items-center justify-between gap-3 mb-4">
                {/* Rank number */}
                <div>
                    <div className="flex items-center gap-2">
                        <span className="text-4xl font-extrabold text-white leading-none">#{rank}</span>
                        {change > 0 && (
                            <div className="flex items-center gap-0.5">
                                <FaArrowUp className="w-3 h-3 text-emerald-400" />
                                <span className="text-xs font-bold text-emerald-400">{change}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Level hex badge */}
                <div
                    className="w-16 h-16 flex items-center justify-center flex-shrink-0"
                    style={{
                        clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                        background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                    }}
                    aria-label={`Level ${level}`}
                >
                    <div className="flex flex-col items-center">
                        <span className="text-white font-extrabold text-xl leading-none">{level}</span>
                        <span className="text-white/70 text-[8px] leading-tight">PRO</span>
                    </div>
                </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="bg-dark-900/50 rounded-xl p-2.5">
                    <p className="text-[9px] text-gray-600 mb-0.5">Your XP</p>
                    <p className="text-xs font-bold text-white">{xp}</p>
                </div>
                <div className="bg-dark-900/50 rounded-xl p-2.5">
                    <p className="text-[9px] text-gray-600 mb-0.5">Level</p>
                    <p className="text-xs font-bold text-white">{level}</p>
                </div>
            </div>

            {/* XP Progress */}
            <div className="mb-1">
                <div className="flex justify-between mb-1">
                    <span className="text-[9px] text-gray-600">Next Level ({nextLevel})</span>
                    <span className="text-[9px] text-gray-500">{progress.toLocaleString()} / {max.toLocaleString()} XP</span>
                </div>
                <ProgressBar value={progress} max={max} size="sm" color="gold" />
            </div>

            <Button variant="outline" size="sm" fullWidth leftIcon={<FaChartLine className="w-3 h-3" />} className="mt-3">
                View My Progress
            </Button>
        </div>
    );
};

/* ── Leaderboard Stats ── */
const LeaderboardStats = () => (
    <Card>
        <h2 className="text-sm font-bold text-white mb-3">Leaderboard Stats</h2>
        <div className="grid grid-cols-2 gap-2">
            {LEADERBOARD_STATS.map((stat) => (
                <div key={stat.label} className="bg-dark-900/60 rounded-xl p-2.5 text-center">
                    <span className="text-xl block mb-1" aria-hidden="true">{stat.icon}</span>
                    <p className="text-sm font-extrabold text-white leading-tight">{stat.value}</p>
                    <p className="text-[10px] text-gray-600 mt-0.5 leading-tight">{stat.label}</p>
                </div>
            ))}
        </div>
    </Card>
);

/* ── Rising Stars ── */
const RisingStars = () => (
    <Card>
        <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-white">Rising Stars</h2>
            <Link to="/leaderboards/rising" className="text-xs text-primary-400 hover:text-primary-300 transition-colors">
                View All
            </Link>
        </div>
        <div className="space-y-3">
            {RISING_STARS.map((star) => (
                <div key={star.rank} className="flex items-center gap-3">
                    <span className="text-sm font-bold text-gray-600 w-4 flex-shrink-0">{star.rank}</span>
                    <div
                        className={`w-8 h-8 rounded-full bg-gradient-to-br ${star.gradient} flex items-center justify-center text-xs font-extrabold text-white flex-shrink-0`}
                        aria-label={star.name}
                    >
                        {star.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-200 leading-tight truncate">{star.name}</p>
                        <p className="text-[10px] text-gray-600">Lv. {star.level}</p>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 flex-shrink-0 whitespace-nowrap">{star.xpGained}</span>
                </div>
            ))}
        </div>
    </Card>
);

/* ── Climb Higher Banner ── */
const ClimbBanner = () => (
    <div className="bg-gradient-to-br from-primary-900/60 to-purple-900/40 border border-primary-500/30 rounded-2xl p-4">
        <div className="flex items-start gap-3 mb-3">
            <span className="text-3xl flex-shrink-0" aria-hidden="true">🎁</span>
            <div>
                <p className="text-sm font-bold text-white leading-tight">Climb Higher, Earn More!</p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    Keep learning, complete challenges and win exclusive rewards.
                </p>
            </div>
        </div>
        <Link to="/rewards">
            <button className="w-full gradient-primary text-white text-xs font-bold py-2 rounded-xl hover:opacity-90 transition-opacity">
                Explore Rewards
            </button>
        </Link>
    </div>
);

/* ── Combined right panel ── */
const YourRankPanel = () => (
    <div className="flex flex-col gap-4">
        <YourRankCard />
        <LeaderboardStats />
        <RisingStars />
        <ClimbBanner />
    </div>
);

export default YourRankPanel;
