import { FaLock, FaCheckCircle } from 'react-icons/fa';

const RARITY_STYLES = {
    common: 'border-dark-600',
    rare: 'border-sky-500/40',
    epic: 'border-purple-500/50',
    legendary: 'border-amber-500/50',
};

const RARITY_LABEL = {
    common: '',
    rare: { label: 'Rare', cls: 'text-sky-400 bg-sky-500/10' },
    epic: { label: 'Epic', cls: 'text-purple-400 bg-purple-500/10' },
    legendary: { label: 'Legendary', cls: 'text-amber-400 bg-amber-500/10' },
};

const HexShield = ({ badge }) => {
    const isLocked = badge.status === 'locked';

    return (
        <div
            className="relative w-16 h-16 flex items-center justify-center mx-auto mb-3"
            style={{
                clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                background: isLocked
                    ? 'linear-gradient(135deg, #374151, #1f2937)'
                    : `linear-gradient(135deg, ${badge.gradient[0]}, ${badge.gradient[1]})`,
                opacity: isLocked ? 0.5 : 1,
            }}
            aria-hidden="true"
        >
            <span className={`text-2xl ${isLocked ? 'grayscale' : ''}`}>{badge.icon}</span>
        </div>
    );
};

const BadgeCard = ({ badge }) => {
    const isEarned = badge.status === 'earned';
    const isLocked = badge.status === 'locked';
    const rarityStyle = RARITY_LABEL[badge.rarity];

    return (
        <div
            className={`
        bg-dark-800 rounded-2xl border p-4 flex flex-col items-center text-center
        transition-all duration-200 group
        ${RARITY_STYLES[badge.rarity]}
        ${isEarned ? 'hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5' : 'hover:border-dark-500'}
        ${isLocked ? 'opacity-70 hover:opacity-100' : ''}
      `}
            role="article"
            aria-label={`${badge.name} badge`}
        >
            {/* Rarity pill */}
            {rarityStyle && (
                <span className={`self-end text-[9px] font-bold px-1.5 py-0.5 rounded mb-1 ${rarityStyle.cls}`}>
                    {rarityStyle.label}
                </span>
            )}

            {/* Hex icon */}
            <HexShield badge={badge} />

            {/* Name + description */}
            <p className={`text-xs font-bold leading-tight mb-1 ${isLocked ? 'text-gray-500' : 'text-white'}`}>
                {badge.name}
            </p>
            <p className="text-[10px] text-gray-600 leading-snug mb-3 min-h-[2.5em]">{badge.desc}</p>

            {/* Status row */}
            {isEarned ? (
                <div className="flex items-center gap-1 mt-auto">
                    <FaCheckCircle className="w-2.5 h-2.5 text-emerald-400 flex-shrink-0" />
                    <span className="text-[10px] text-emerald-400 font-semibold">Earned</span>
                    <span className="text-[10px] text-gray-600 ml-1">{badge.earnedDate}</span>
                </div>
            ) : (
                <div className="flex items-center gap-1 mt-auto">
                    <FaLock className="w-2.5 h-2.5 text-gray-600 flex-shrink-0" />
                    <span className="text-[10px] text-gray-600 font-semibold">Locked</span>
                    {badge.progress && (
                        <span className="text-[10px] text-gray-700 ml-1">{badge.progress}</span>
                    )}
                </div>
            )}
        </div>
    );
};

export default BadgeCard;
