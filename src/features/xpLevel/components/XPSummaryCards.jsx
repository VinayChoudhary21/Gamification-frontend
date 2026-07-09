import Card from '../../../components/ui/Card/Card';
import { XP_SUMMARY } from '../services/xpLevelData';
import { FaArrowUp, FaStar, FaAward, FaRegSquare } from 'react-icons/fa';

/* ── Reusable SVG Shield Badge ── */
export const ShieldBadge = ({ level, color = 'purple' }) => {
    const fillGradientId = `shield-grad-${level}-${color}`;
    const startColor = color === 'purple' ? '#6C3EF4' : '#14b8a6';
    const endColor = color === 'purple' ? '#8B5CF6' : '#059669';

    return (
        <div className="relative w-12 h-12 flex-shrink-0 flex items-center justify-center">
            <svg className="absolute w-full h-full drop-shadow-sm" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id={fillGradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={startColor} />
                        <stop offset="100%" stopColor={endColor} />
                    </linearGradient>
                </defs>
                <path
                    d="M50 5 L88 20 V55 C88 75 72 90 50 95 C28 90 12 75 12 55 V20 Z"
                    fill={`url(#${fillGradientId})`}
                />
            </svg>
            <span className="relative z-10 text-white font-extrabold text-sm">{level}</span>
        </div>
    );
};

/* ── Total XP Card ── */
export const TotalXPCard = () => (
    <Card className="flex-1 min-w-0 border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-start gap-4">
            {/* XP Icon Circle */}
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6C3EF4] to-[#7B61FF] flex items-center justify-center flex-shrink-0 shadow-md">
                <span className="text-white font-black text-sm">XP</span>
            </div>
            
            <div className="min-w-0">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Total XP</p>
                <p className="text-2xl font-black text-slate-800 leading-tight">{XP_SUMMARY.totalXP.value}</p>
                <p className="text-[11px] text-slate-400 font-semibold leading-normal">{XP_SUMMARY.totalXP.label}</p>
                
                <div className="flex items-center gap-1 mt-2">
                    <span className="text-[11px] font-bold text-emerald-500">↑ 12%</span>
                    <span className="text-[11px] font-medium text-slate-400">from last week</span>
                </div>
            </div>
        </div>
    </Card>
);

/* ── Current Level Card ── */
export const CurrentLevelCard = () => (
    <Card className="flex-1 min-w-0 border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-start gap-4">
            <ShieldBadge level={XP_SUMMARY.currentLevel.value} color="purple" />
            
            <div className="flex-1 min-w-0">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Current Level</p>
                <p className="text-base font-black text-slate-800 leading-tight">{XP_SUMMARY.currentLevel.label}</p>
                
                <p className="text-[11px] text-[#6C3EF4] font-bold mt-1">
                    {XP_SUMMARY.currentLevel.xpToNext.toLocaleString()} XP to reach Level {XP_SUMMARY.currentLevel.value + 1}
                </p>
                
                {/* Custom Styled Progress Bar */}
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mt-3">
                    <div 
                        className="h-full bg-gradient-to-r from-[#6C3EF4] to-[#7B61FF] rounded-full transition-all duration-500" 
                        style={{ width: `${(XP_SUMMARY.currentLevel.progress / XP_SUMMARY.currentLevel.max) * 100}%` }}
                    />
                </div>
                
                <p className="text-[10px] text-slate-400 font-bold mt-1.5 text-right">
                    {XP_SUMMARY.currentLevel.progress.toLocaleString()} / {XP_SUMMARY.currentLevel.max.toLocaleString()} XP
                </p>
            </div>
        </div>
    </Card>
);

/* ── Next Level Preview Card ── */
export const NextLevelCard = () => (
    <Card className="flex-1 min-w-0 border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm flex flex-col justify-between">
        <div className="flex items-start gap-4">
            <ShieldBadge level={XP_SUMMARY.nextLevel.value} color="teal" />
            
            <div className="flex-1 min-w-0">
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-0.5">Next Level Preview</p>
                <p className="text-base font-black text-slate-800 leading-tight">{XP_SUMMARY.nextLevel.label}</p>
                <p className="text-[11px] font-bold text-slate-600 mt-1 mb-1.5">
                    Level {XP_SUMMARY.nextLevel.value} Rewards
                </p>
                
                <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                        <FaStar className="w-3 h-3 text-[#6C3EF4] flex-shrink-0" />
                        <span className="text-[10.5px] text-slate-600 font-medium leading-none">+20% XP Bonus</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaAward className="w-3 h-3 text-[#6C3EF4] flex-shrink-0" />
                        <span className="text-[10.5px] text-slate-600 font-medium leading-none">New Badge: Elite Achiever</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <FaRegSquare className="w-3 h-3 text-[#6C3EF4] flex-shrink-0" />
                        <span className="text-[10.5px] text-slate-600 font-medium leading-none">Special Profile Frame</span>
                    </div>
                </div>
            </div>
        </div>
    </Card>
);

/* Default wrapper grid for backward compatibility */
const XPSummaryCards = () => (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <TotalXPCard />
        <CurrentLevelCard />
        <NextLevelCard />
    </div>
);

export default XPSummaryCards;
