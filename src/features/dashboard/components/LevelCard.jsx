import { FaGift } from 'react-icons/fa';
import Button from '../../../components/ui/Button/Button';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { STATS } from '../services/dashboardData';

const LevelShieldIllustration = ({ levelValue }) => (
    <div className="w-28 h-28 flex items-center justify-center relative select-none">
        <svg className="w-full h-full animate-bounce-slow" viewBox="0 0 120 120" fill="none">
            {/* Top gold flame/droplet */}
            <path d="M60 14 C63 20, 60 25, 57 25 C54 25, 57 20, 60 14 Z" fill="#fbbf24" />
            <circle cx="60" cy="27" r="2" fill="#fbbf24" />

            {/* Sparkle/Star Left */}
            <path d="M22 55 L25 50 L28 55 L25 60 Z" fill="#fbbf24" />
            <circle cx="25" cy="55" r="0.8" fill="#ffffff" />

            {/* Sparkle/Star Right */}
            <path d="M92 55 L95 50 L98 55 L95 60 Z" fill="#fbbf24" />
            <circle cx="95" cy="55" r="0.8" fill="#ffffff" />

            {/* Shield Base Shadow */}
            <path d="M36 34 L84 34 L92 68 L60 98 L28 68 Z" fill="#090a1e" opacity="0.6" />

            {/* Outer Gold Shield Border */}
            <path d="M38 36 L82 36 L90 66 L60 95 L30 66 Z" stroke="#fbbf24" strokeWidth="2.5" fill="#1d1b58" strokeLinejoin="round" />

            {/* Inner Gold Shield Border */}
            <path d="M42 40 L78 40 L85 63 L60 88 L35 63 Z" stroke="#fbbf24" strokeWidth="1" strokeDasharray="2 1" fill="transparent" />

            {/* Level Number */}
            <text x="60" y="68" fill="#ffffff" fontSize="28" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">
                {levelValue}
            </text>
        </svg>

        {/* Golden Banner: PRO LEARNER */}
        <div
            className="absolute bottom-5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 border border-amber-400 rounded px-4 py-1.5 shadow shadow-amber-500/20 text-[9.5px] font-black text-blue-950 uppercase tracking-widest leading-none select-none"
            style={{
                clipPath: 'polygon(0% 0%, 100% 0%, 94% 50%, 100% 100%, 0% 100%, 6% 50%)'
            }}
        >
            PRO LEARNER
        </div>
    </div>
);

const LevelCard = () => {
    const { currentLevel } = STATS;

    return (
        <div className="bg-[#0f123d] level-card-dark border border-primary-500/10 rounded-2xl p-3 flex flex-col items-center justify-between text-center gap-2 w-full min-w-0">
            {/* Header */}
            <p className="text-[10px] text-white font-extrabold uppercase tracking-widest leading-none mt-1">
                Your Current Level
            </p>

            {/* Graphic Level Shield Podium representation */}
            <LevelShieldIllustration levelValue={currentLevel.value} />

            {/* Progress indicators details */}
            <div className="w-full space-y-2">
                <ProgressBar
                    value={currentLevel.progress}
                    max={currentLevel.max}
                    size="sm"
                    color="gold"
                />
                <div className="flex justify-between items-center text-[9px] font-bold">
                    <span className="text-white">
                        {currentLevel.progress.toLocaleString()} / {currentLevel.max.toLocaleString()} XP
                    </span>
                    <span className="text-slate-300">
                        {currentLevel.xpToNext.toLocaleString()} XP to reach Level {currentLevel.value + 1}
                    </span>
                </div>
            </div>

            {/* Button action */}
            <Button
                variant="primary"
                size="sm"
                fullWidth
                leftIcon={<FaGift className="w-3.5 h-3.5 text-white" />}
                className="py-2.5 font-bold text-xs bg-white/10 hover:bg-white/15 text-white border border-white/10 rounded-xl"
            >
                Level Benefits
            </Button>
        </div>
    );
};

export default LevelCard;
export { LevelShieldIllustration };
