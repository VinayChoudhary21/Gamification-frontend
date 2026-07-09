import { TOP_3 } from '../services/leaderboardData';

const AvatarCircle = ({ person, size = 'lg' }) => {
    const sz = size === 'xl' ? 'w-20 h-20 text-2xl' : 'w-16 h-16 text-xl';
    return (
        <div className="relative flex flex-col items-center">
            {/* Medal */}
            <span className="text-2xl mb-1" aria-hidden="true">{person.medal}</span>
            {/* Ring avatar */}
            <div
                className={`${sz} rounded-full ring-4 ${person.ringColor} bg-gradient-to-br ${person.avatarGradient}
                    flex items-center justify-center font-extrabold text-white shadow-xl`}
                aria-label={person.name}
            >
                {person.initials}
            </div>
            {person.isYou && (
                <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                    You
                </span>
            )}
        </div>
    );
};

const PodiumCard = ({ person, center = false }) => (
    <div className={`flex flex-col items-center ${center ? 'z-10' : ''}`}>
        <AvatarCircle person={person} size={center ? 'xl' : 'lg'} />
        <div className="text-center mt-2 mb-3">
            <p className={`font-extrabold text-white leading-tight ${center ? 'text-base' : 'text-sm'}`}>{person.name}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">{person.levelLabel}</p>
            <p className={`font-bold text-primary-400 mt-1 ${center ? 'text-sm' : 'text-xs'}`}>{person.xp}</p>
            <p className="text-[10px] text-gray-500 mt-0.5">Level {person.level}</p>
        </div>

        {/* Podium base */}
        <div
            className={`w-28 ${person.podiumHeight} rounded-t-2xl bg-gradient-to-b ${person.podiumColor} flex items-start justify-center pt-2`}
        >
            <span className="text-3xl font-extrabold text-white/90">#{person.rank}</span>
        </div>
    </div>
);

/* Order: 2nd (left), 1st (center), 3rd (right) */
const DISPLAY_ORDER = [TOP_3[1], TOP_3[0], TOP_3[2]];

const TopThreePodium = () => (
    <div className="bg-gradient-to-b from-dark-800/80 to-dark-900/60 border border-dark-700/60 rounded-2xl px-6 pt-6 overflow-hidden">
        <div className="flex items-end justify-center gap-2">
            {DISPLAY_ORDER.map((person, i) => (
                <PodiumCard key={person.rank} person={person} center={i === 1} />
            ))}
        </div>
    </div>
);

export default TopThreePodium;
