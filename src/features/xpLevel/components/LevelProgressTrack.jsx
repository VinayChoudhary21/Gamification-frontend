import Card from '../../../components/ui/Card/Card';
import { LEVEL_MILESTONES } from '../services/xpLevelData';

const STATUS_STYLES = {
    completed: {
        label: 'text-slate-600 font-bold',
        xp: 'text-slate-400 font-semibold',
        ring: '',
    },
    current: {
        label: 'text-indigo-600 font-extrabold',
        xp: 'text-indigo-500 font-bold',
        ring: 'ring-4 ring-indigo-100',
    },
    locked: {
        label: 'text-slate-400 font-semibold',
        xp: 'text-slate-300 font-medium',
        ring: '',
    },
};

const HexBadge = ({ level, status }) => {
    const styles = STATUS_STYLES[status];
    return (
        <div
            className={`w-12 h-12 flex items-center justify-center flex-shrink-0 ${styles.ring} rounded-full`}
            style={{
                clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                background:
                    status === 'locked'
                        ? 'linear-gradient(135deg, #cbd5e1, #94a3b8)'
                        : 'linear-gradient(135deg, #6366f1, #4f46e5)',
            }}
            aria-label={`Level ${level} - ${status}`}
        >
            <span className="text-white font-black text-sm">{level}</span>
        </div>
    );
};

const ConnectorLine = ({ completed }) => (
    <div className="flex-1 h-[3px] mx-1 min-w-[20px]">
        <div
            className={`h-full rounded-full transition-all duration-500 ${
                completed ? 'bg-gradient-to-r from-indigo-500 to-indigo-600' : 'bg-slate-200'
            }`}
        />
    </div>
);

const LevelProgressTrack = () => {
    return (
        <Card className="border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm">
            <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-5">Level Progress</h2>

            {/* Track */}
            <div className="flex items-center justify-between px-2 mb-4">
                {LEVEL_MILESTONES.map((milestone, index) => (
                    <div key={milestone.level} className="flex items-center flex-1 min-w-0">
                        <div className="flex flex-col items-center">
                            <HexBadge level={milestone.level} status={milestone.status} />
                            <p className={`text-[11px] mt-1.5 text-center whitespace-nowrap ${STATUS_STYLES[milestone.status].label}`}>
                                {milestone.label}
                            </p>
                            <p className={`text-[9.5px] mt-0.5 text-center ${STATUS_STYLES[milestone.status].xp}`}>
                                {milestone.xp}
                            </p>
                        </div>
                        {index < LEVEL_MILESTONES.length - 1 && (
                            <ConnectorLine completed={milestone.status === 'completed'} />
                        )}
                    </div>
                ))}
            </div>
        </Card>
    );
};

export default LevelProgressTrack;
