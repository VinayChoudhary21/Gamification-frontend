import Card from '../../../components/ui/Card/Card';
import { ACHIEVEMENTS } from '../services/codingArenaData';
import { FaFire, FaTerminal, FaTrophy, FaAward } from 'react-icons/fa';

const getBadgeIcon = (iconName, colorClass) => {
    switch (iconName) {
        case 'century':
            return <FaAward className={`w-6 h-6 ${colorClass}`} />;
        case 'streak':
            return <FaFire className={`w-6 h-6 ${colorClass}`} />;
        case 'solver':
            return <FaTerminal className={`w-6 h-6 ${colorClass}`} />;
        case 'star':
            return <FaTrophy className={`w-6 h-6 ${colorClass}`} />;
        default:
            return <FaAward className={`w-6 h-6 ${colorClass}`} />;
    }
};

const getBadgeColors = (color) => {
    switch (color) {
        case 'purple':
            return {
                bg: 'bg-purple-500/10 border-purple-500/30 text-purple-400',
                fill: 'from-purple-500/30 via-indigo-500/10 to-transparent',
                accent: 'text-purple-400',
            };
        case 'gold':
            return {
                bg: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
                fill: 'from-amber-500/30 via-orange-500/10 to-transparent',
                accent: 'text-amber-400',
            };
        case 'primary':
            return {
                bg: 'bg-primary-500/10 border-primary-500/30 text-primary-400',
                fill: 'from-primary-500/30 via-blue-500/10 to-transparent',
                accent: 'text-primary-400',
            };
        case 'success':
            return {
                bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
                fill: 'from-emerald-500/30 via-teal-500/10 to-transparent',
                accent: 'text-emerald-400',
            };
        default:
            return {
                bg: 'bg-gray-500/10 border-gray-500/30 text-gray-400',
                fill: 'from-gray-500/30 to-transparent',
                accent: 'text-gray-400',
            };
    }
};

const RecentCodingAchievements = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Recent Achievements</h2>
                <a href="#achievements" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All
                </a>
            </div>

            {/* Badges Grid */}
            <div className="grid grid-cols-4 gap-2">
                {ACHIEVEMENTS.map((ach) => {
                    const theme = getBadgeColors(ach.color);

                    return (
                        <div
                            key={ach.id}
                            className="flex flex-col items-center text-center p-2.5 bg-dark-900/40 border border-dark-700/50 rounded-xl hover:border-dark-600 transition-all duration-200"
                        >
                            {/* Hexagonal Shield Wrapper */}
                            <div className={`relative w-12 h-14 flex items-center justify-center mb-2`}>
                                {/* SVG Hexagon Outline */}
                                <svg
                                    className="absolute inset-0 w-full h-full drop-shadow-md"
                                    viewBox="0 0 100 115"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <defs>
                                        <linearGradient id={`hexGrad-${ach.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                                            {ach.color === 'purple' && (
                                                <>
                                                    <stop offset="0%" stopColor="#a855f7" />
                                                    <stop offset="100%" stopColor="#6366f1" />
                                                </>
                                            )}
                                            {ach.color === 'gold' && (
                                                <>
                                                    <stop offset="0%" stopColor="#fbbf24" />
                                                    <stop offset="100%" stopColor="#ea580c" />
                                                </>
                                            )}
                                            {ach.color === 'primary' && (
                                                <>
                                                    <stop offset="0%" stopColor="#60a5fa" />
                                                    <stop offset="100%" stopColor="#3b82f6" />
                                                </>
                                            )}
                                            {ach.color === 'success' && (
                                                <>
                                                    <stop offset="0%" stopColor="#34d399" />
                                                    <stop offset="100%" stopColor="#059669" />
                                                </>
                                            )}
                                        </linearGradient>
                                    </defs>
                                    <path
                                        d="M50 2.5 L93.3 27.5 L93.3 77.5 L50 112.5 L6.7 77.5 L6.7 27.5 Z"
                                        fill="none"
                                        stroke={`url(#hexGrad-${ach.id})`}
                                        strokeWidth="5"
                                    />
                                    <path
                                        d="M50 8 L88.3 30 L88.3 75 L50 107 L11.7 75 L11.7 30 Z"
                                        className="fill-dark-800/90"
                                    />
                                </svg>

                                {/* Badge Icon */}
                                <div className="z-10 flex items-center justify-center">
                                    {getBadgeIcon(ach.icon, theme.accent)}
                                </div>
                            </div>

                            {/* Badge Info */}
                            <h3 className="text-[10px] font-extrabold text-white leading-tight truncate w-full">
                                {ach.title}
                            </h3>
                            <p className="text-[8px] text-gray-500 mt-0.5 truncate w-full" title={ach.description}>
                                {ach.description}
                            </p>
                            <span className={`text-[8px] font-bold mt-1 px-1 rounded bg-dark-700/60 ${theme.accent}`}>
                                {ach.reward}
                            </span>
                            <span className="text-[8px] font-bold text-emerald-400/80 mt-1.5 uppercase tracking-wider">
                                {ach.status}
                            </span>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default RecentCodingAchievements;
