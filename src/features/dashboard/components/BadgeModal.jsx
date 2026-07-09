import { FaTimes, FaLock, FaCheckCircle, FaCoins } from 'react-icons/fa';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { PremiumShieldBadge } from './BadgesShowcase';

const LEVEL_COLORS = {
    Bronze: 'text-amber-700 bg-amber-50 border-amber-200',
    Silver: 'text-slate-400 bg-slate-50 border-slate-200',
    Gold: 'text-amber-500 bg-amber-50 border-amber-200',
    Diamond: 'text-sky-500 bg-sky-50 border-sky-200',
    Legendary: 'text-violet-600 bg-violet-50 border-violet-200',
};

const BadgeModal = ({ badge, onClose }) => {
    if (!badge) return null;
    const isEarned = badge.status === 'earned';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0a0a16]/65 backdrop-blur-md animate-fade-in">
            {/* Modal Box */}
            <div className="relative w-full max-w-sm bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-5 flex flex-col items-center text-center animate-scale-up">
                
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                >
                    <FaTimes className="w-4 h-4" />
                </button>

                {/* Level Tag */}
                <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full border mb-4 ${LEVEL_COLORS[badge.level]}`}>
                    {badge.level} Badge
                </span>

                {/* Badge Icon Graphic Container */}
                <div className="relative w-24 h-[108px] mb-4 flex items-center justify-center">
                    <PremiumShieldBadge badge={badge} className="w-full h-full" />
                </div>

                {/* Title */}
                <h3 className="text-base font-extrabold text-[#1D1D42] mb-1">{badge.name}</h3>
                
                {/* Category tag */}
                <span className="text-[9px] font-black text-primary-500 bg-primary-50 px-2 py-0.5 rounded-md mb-3 uppercase tracking-wider">
                    {badge.category} Category
                </span>

                {/* Description */}
                <p className="text-xs text-[#7B7F9E] leading-relaxed mb-4 max-w-[280px]">
                    {badge.desc}
                </p>

                {/* Criteria / Unlock Condition */}
                <div className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-3 mb-4 text-left">
                    <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider mb-1">
                        Unlock Condition
                    </p>
                    <p className="text-xs font-bold text-[#1D1D42]">
                        {badge.condition}
                    </p>

                    {/* Progress (if locked) */}
                    {!isEarned && (
                        <div className="mt-3.5 space-y-1">
                            <ProgressBar 
                                value={badge.progressCurrent} 
                                max={badge.progressMax} 
                                size="xs" 
                                color="warning" 
                            />
                            <div className="flex justify-between text-[9.5px] font-black text-slate-400">
                                <span>Progress</span>
                                <span>{badge.progressCurrent} / {badge.progressMax}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Rewards */}
                <div className="w-full flex items-center justify-between border-t border-slate-100 pt-3">
                    <div className="text-left">
                        <p className="text-[9px] font-black uppercase text-slate-400 tracking-wider">
                            Rewards
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-black text-emerald-500">+{badge.xp} XP</span>
                            <div className="flex items-center gap-0.5 text-amber-500">
                                <FaCoins className="w-3 h-3" />
                                <span className="text-xs font-black">+{badge.coins}</span>
                            </div>
                        </div>
                    </div>

                    {/* Unlocked status */}
                    {isEarned ? (
                        <div className="flex items-center gap-1 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-xl border border-emerald-100 text-xs font-extrabold">
                            <FaCheckCircle className="w-3.5 h-3.5 text-emerald-500" />
                            <span>Unlocked</span>
                        </div>
                    ) : (
                        <div className="flex items-center gap-1 bg-slate-50 text-slate-400 px-3 py-1 rounded-xl border border-slate-100 text-xs font-extrabold">
                            <FaLock className="w-3 h-3 text-slate-400" />
                            <span>Locked</span>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default BadgeModal;
