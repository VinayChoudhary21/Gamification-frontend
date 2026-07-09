import Card from '../../../components/ui/Card/Card';
import { LEVEL_MILESTONES } from '../services/xpLevelData';

const STATUS_STYLES = {
    completed: {
        label: 'text-slate-700 font-bold',
        xp: 'text-slate-400 font-semibold',
    },
    current: {
        label: 'text-[#6C3EF4] font-black',
        xp: 'text-[#6C3EF4] font-bold',
    },
    locked: {
        label: 'text-slate-400 font-semibold',
        xp: 'text-slate-300 font-medium',
    },
};

const TrackShield = ({ level, status }) => {
    const fillGradientId = `shield-track-grad-${level}-${status}`;
    let startColor = '#6C3EF4';
    let endColor = '#8B5CF6';

    if (status === 'locked') {
        startColor = '#cbd5e1';
        endColor = '#94a3b8';
    }

    const ringStyle = status === 'current' ? 'ring-4 ring-indigo-100' : '';

    return (
        <div className={`relative w-11 h-11 flex-shrink-0 flex items-center justify-center ${ringStyle} rounded-full`}>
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
            <span className="relative z-10 text-white font-extrabold text-xs">{level}</span>
        </div>
    );
};

const ConnectorLine = ({ completed }) => (
    <div className="flex-1 h-[3px] mx-1 min-w-[20px] -mt-6">
        <div
            className={`h-full rounded-full transition-all duration-500 ${
                completed ? 'bg-[#6C3EF4]' : 'bg-slate-200'
            }`}
        />
    </div>
);

const LevelProgressTrack = () => {
    return (
        <Card className="border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm">
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-5">Level Progress</h2>

            {/* Track */}
            <div className="flex items-center justify-between px-1 mb-2">
                {LEVEL_MILESTONES.map((milestone, index) => (
                    <div key={milestone.level} className="flex items-center flex-1 min-w-0">
                        <div className="flex flex-col items-center flex-shrink-0">
                            <TrackShield level={milestone.level} status={milestone.status} />
                            <p className={`text-[11px] mt-2 text-center whitespace-nowrap leading-none ${STATUS_STYLES[milestone.status].label}`}>
                                {milestone.label}
                            </p>
                            <p className={`text-[9.5px] mt-1 text-center leading-none ${STATUS_STYLES[milestone.status].xp}`}>
                                {milestone.xp}
                            </p>
                        </div>
                        {index < LEVEL_MILESTONES.length - 1 && (
                            <ConnectorLine completed={milestone.status === 'completed' || milestone.status === 'current'} />
                        )}
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default LevelProgressTrack;
