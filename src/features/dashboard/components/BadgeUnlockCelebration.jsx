import { useEffect, useState } from 'react';
import { FaCoins, FaCheck } from 'react-icons/fa';
import { PremiumShieldBadge } from './BadgesShowcase';

// Confetti particle helper
const Confetti = () => {
    const [particles, setParticles] = useState([]);

    useEffect(() => {
        const colors = ['#f59e0b', '#10b981', '#3b82f6', '#ec4899', '#8b5cf6', '#ef4444'];
        const temp = Array.from({ length: 65 }).map((_, i) => {
            const angle = Math.random() * 360;
            const distance = 40 + Math.random() * 120;
            const tx = Math.cos((angle * Math.PI) / 180) * distance;
            const ty = Math.sin((angle * Math.PI) / 180) * distance - (30 + Math.random() * 50);
            return {
                id: i,
                color: colors[Math.floor(Math.random() * colors.length)],
                left: '50%',
                top: '45%',
                size: 4 + Math.random() * 8,
                tx,
                ty,
                delay: Math.random() * 0.2,
                duration: 1 + Math.random() * 1.5,
                shape: Math.random() > 0.5 ? 'rounded-full' : 'rounded-sm',
            };
        });
        setParticles(temp);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-3xl z-30">
            {particles.map((p) => (
                <div
                    key={p.id}
                    className={`absolute ${p.shape} animate-confetti-burst`}
                    style={{
                        left: p.left,
                        top: p.top,
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        '--tw-tx': `${p.tx}px`,
                        '--tw-ty': `${p.ty}px`,
                        animationDelay: `${p.delay}s`,
                        animationDuration: `${p.duration}s`,
                        opacity: 0,
                    }}
                />
            ))}
        </div>
    );
};

const BadgeUnlockCelebration = ({ badge, onClaim }) => {
    if (!badge) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070712]/80 backdrop-blur-md animate-fade-in">
            {/* Celebration Container */}
            <div className="relative w-full max-w-sm bg-gradient-to-b from-[#131535] to-[#0b0c20] rounded-3xl border border-amber-500/30 shadow-2xl p-6 flex flex-col items-center text-center overflow-hidden animate-scale-up">
                
                {/* Embedded Confetti Particle Layer */}
                <Confetti />

                {/* Sparkling Background Glow */}
                <div className="absolute top-12 w-48 h-48 bg-amber-500/20 rounded-full blur-3xl animate-pulse pointer-events-none" />

                {/* Header Announcement */}
                <span className="text-[10px] font-black tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full uppercase mb-4 animate-bounce-slow">
                    🏆 New Achievement Unlocked!
                </span>

                {/* Big Badge Graphic with pop-in bounce */}
                <div className="relative w-28 h-[124px] mb-5 flex items-center justify-center animate-badge-pop">
                    <PremiumShieldBadge badge={badge} className="w-full h-full" />
                </div>

                {/* Badge Name & Sub */}
                <h2 className="text-xl font-black text-white mb-2 leading-tight">
                    {badge.name}
                </h2>
                <p className="text-xs text-slate-300 font-semibold px-4 mb-5 max-w-[280px]">
                    {badge.desc}
                </p>

                {/* Rewards Panel */}
                <div className="w-full bg-[#181a42] border border-[#23275c] rounded-2xl p-3.5 mb-6 flex flex-col items-center">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1.5">
                        Rewards Credited Immediately
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1.5">
                            <span className="w-6 h-6 rounded-full bg-[#6C3EF4] flex items-center justify-center text-[10px] font-black text-white">
                                XP
                            </span>
                            <span className="text-sm font-black text-emerald-400">+{badge.xp} XP</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-[11px] font-black text-white border-2 border-amber-300">
                                $
                            </div>
                            <div className="flex items-center gap-0.5 text-amber-400">
                                <FaCoins className="w-3.5 h-3.5" />
                                <span className="text-sm font-black">+{badge.coins} Coins</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Claim Button */}
                <button
                    onClick={onClaim}
                    className="w-full py-3.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-[#0b0c20] font-black text-xs uppercase tracking-widest rounded-2xl shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transform hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer z-10"
                >
                    <FaCheck className="w-3.5 h-3.5" />
                    <span>Claim Badge Rewards</span>
                </button>

            </div>
        </div>
    );
};

export default BadgeUnlockCelebration;
