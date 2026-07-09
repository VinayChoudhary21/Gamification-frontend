import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { HONORING_STATS, MILESTONES, PODIUM_LEGENDS } from '../services/hallOfFameData';
import { FaCrown, FaAward, FaGlobe, FaMedal } from 'react-icons/fa';

const TrophyIllustration = () => (
    <div className="w-24 h-24 sm:w-28 sm:h-28 flex-shrink-0 flex items-center justify-center select-none">
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full animate-bounce-slow">
            {/* Pedestal */}
            <ellipse cx="50" cy="85" rx="35" ry="8" fill="#1e1b4b" opacity="0.6" />
            <path d="M20 78 L80 78 L75 88 L25 88 Z" fill="#312e81" />
            <rect x="28" y="72" width="44" height="6" fill="#4338ca" rx="2" />

            {/* Trophy Cup */}
            <path d="M30 25 C30 55, 70 55, 70 25 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
            {/* Crown design on cup */}
            <path d="M42 35 L45 28 L50 33 L55 28 L58 35 Z" fill="#d97706" />

            {/* Stem & Base */}
            <path d="M45 52 L55 52 L53 72 L47 72 Z" fill="#d97706" />
            <ellipse cx="50" cy="72" rx="14" ry="4" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />

            {/* Handles */}
            <path d="M30 28 C15 28, 15 42, 30 45" stroke="#fbbf24" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            <path d="M70 28 C85 28, 85 42, 70 45" stroke="#fbbf24" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Shine / Sparkles */}
            <path d="M15 15 L17 8 L19 15 L26 17 L19 19 L17 26 L15 19 L8 17 Z" fill="#ffffff" />
            <path d="M80 12 L81.5 6 L83 12 L89 13.5 L83 15 L81.5 21 L80 15 L74 13.5 Z" fill="#ffffff" />
        </svg>
    </div>
);

const HallOfFameHeroRow = () => {
    // Sort podium top 3: Rank 2 on left, Rank 1 in middle, Rank 3 on right
    const leftLegend = PODIUM_LEGENDS.find(l => l.rank === 2);
    const centerLegend = PODIUM_LEGENDS.find(l => l.rank === 1);
    const rightLegend = PODIUM_LEGENDS.find(l => l.rank === 3);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
            {/* Card 1 - Honoring Excellence */}
            <Card className="relative overflow-hidden p-4 border border-primary-500/20 bg-gradient-to-br from-primary-950/40 via-indigo-950/20 to-transparent flex flex-col justify-between gap-4 h-full">
                <div className="flex items-center gap-4">
                    <TrophyIllustration />
                    <div className="min-w-0">
                        <h2 className="text-sm sm:text-base font-extrabold text-white tracking-tight">Honoring Excellence</h2>
                        <p className="text-[10px] text-gray-400 font-semibold leading-relaxed mt-1">
                            These learners have shown outstanding dedication, consistency and performance.
                        </p>
                    </div>
                </div>

                {/* Achiever Stats grid */}
                <div className="grid grid-cols-3 gap-2 border-t border-dark-750/50 pt-3 text-center">
                    <div className="space-y-0.5">
                        <div className="flex items-center justify-center gap-1 text-primary-400">
                            <FaCrown className="w-3.5 h-3.5" />
                            <span className="text-xs font-black">{HONORING_STATS.totalAchievers}</span>
                        </div>
                        <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider block">Total Achievers</span>
                    </div>

                    <div className="space-y-0.5">
                        <div className="flex items-center justify-center gap-1 text-sky-400">
                            <FaAward className="w-3.5 h-3.5" />
                            <span className="text-xs font-black">{HONORING_STATS.achievementsUnlocked}</span>
                        </div>
                        <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider block">Unlocked</span>
                    </div>

                    <div className="space-y-0.5">
                        <div className="flex items-center justify-center gap-1 text-amber-400">
                            <FaGlobe className="w-3.5 h-3.5" />
                            <span className="text-xs font-black">{HONORING_STATS.countries}</span>
                        </div>
                        <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider block">Countries</span>
                    </div>
                </div>
            </Card>

            {/* Card 2 - Achievement Milestones */}
            <Card className="p-4 flex flex-col justify-between gap-4 h-full">
                <div className="flex items-center justify-between border-b border-dark-750 pb-2">
                    <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Achievement Milestones</h3>
                    <a href="#milestones" className="text-[10px] text-primary-400 hover:text-primary-300 font-bold">View All</a>
                </div>

                {/* Milestone tracking list */}
                <div className="space-y-2">
                    {MILESTONES.map((ms) => (
                        <div key={ms.id} className="flex items-center justify-between gap-3 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                                <FaMedal className={`w-3.5 h-3.5 flex-shrink-0 ${ms.color}`} />
                                <div className="min-w-0">
                                    <h4 className="font-bold text-white leading-tight truncate">{ms.title}</h4>
                                    <p className="text-[9px] text-gray-500 font-semibold truncate leading-none mt-0.5">{ms.desc}</p>
                                </div>
                            </div>
                            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md flex-shrink-0">
                                {ms.count}
                            </span>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Card 3 - Hall of Fame Legends (Podium) */}
            <Card className="p-4 flex flex-col justify-between gap-3 h-full bg-gradient-to-b from-dark-800 to-dark-900/60">
                <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider border-b border-dark-750 pb-2">
                    Hall of Fame Legends
                </h3>

                {/* Podium grid */}
                <div className="flex items-end justify-center gap-3 py-1.5 min-w-0 select-none">
                    {/* Rank 2 - Left */}
                    {leftLegend && (
                        <div className="flex flex-col items-center gap-1.5 w-20 flex-shrink-0 text-center">
                            <div className="relative">
                                <img
                                    src={leftLegend.avatarUrl}
                                    alt={leftLegend.name}
                                    className="w-11 h-11 rounded-full border border-sky-500 object-cover shadow-md"
                                />
                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-sky-500 text-[10px] font-extrabold text-white flex items-center justify-center border border-dark-900">
                                    2
                                </div>
                            </div>
                            <div className="min-w-0 mt-0.5">
                                <h4 className="text-[10px] font-bold text-white truncate max-w-[76px]">{leftLegend.name.split(' ')[0]}</h4>
                                <span className="text-[8px] text-sky-400 font-bold block mt-0.5">{leftLegend.xp}</span>
                            </div>
                        </div>
                    )}

                    {/* Rank 1 - Middle */}
                    {centerLegend && (
                        <div className="flex flex-col items-center gap-1.5 w-24 flex-shrink-0 text-center z-10 scale-105">
                            <div className="relative">
                                {/* Crown overlays top */}
                                <FaCrown className="w-5 h-5 text-amber-400 absolute -top-4.5 left-1/2 -translate-x-1/2 drop-shadow-md animate-bounce-slow" />
                                <img
                                    src={centerLegend.avatarUrl}
                                    alt={centerLegend.name}
                                    className="w-14 h-14 rounded-full border-2 border-amber-500 object-cover shadow-lg"
                                />
                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4.5 h-4.5 rounded-full bg-amber-500 text-[10px] font-extrabold text-white flex items-center justify-center border border-dark-900 shadow-sm shadow-amber-500/20">
                                    1
                                </div>
                            </div>
                            <div className="min-w-0 mt-0.5">
                                <h4 className="text-xs font-extrabold text-white truncate max-w-[90px]">{centerLegend.name.split(' ')[0]}</h4>
                                <span className="text-[9px] text-amber-400 font-bold block mt-0.5">{centerLegend.xp}</span>
                            </div>
                        </div>
                    )}

                    {/* Rank 3 - Right */}
                    {rightLegend && (
                        <div className="flex flex-col items-center gap-1.5 w-20 flex-shrink-0 text-center">
                            <div className="relative">
                                <img
                                    src={rightLegend.avatarUrl}
                                    alt={rightLegend.name}
                                    className="w-11 h-11 rounded-full border border-orange-500 object-cover shadow-md"
                                />
                                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-orange-500 text-[10px] font-extrabold text-white flex items-center justify-center border border-dark-900">
                                    3
                                </div>
                            </div>
                            <div className="min-w-0 mt-0.5">
                                <h4 className="text-[10px] font-bold text-white truncate max-w-[76px]">{rightLegend.name.split(' ')[0]}</h4>
                                <span className="text-[8px] text-orange-400 font-bold block mt-0.5">{rightLegend.xp}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* View all button */}
                <div className="pt-1.5">
                    <Button variant="outline" size="xs" leftIcon={<FaCrown className="w-3.5 h-3.5 text-amber-400" />} className="w-full py-2 font-bold text-[10px] border-dark-700 hover:border-dark-600 rounded-xl text-gray-300">
                        View All Legends 👑
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default HallOfFameHeroRow;
