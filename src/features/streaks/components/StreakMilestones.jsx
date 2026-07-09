import Card from '../../../components/ui/Card/Card';
import { MILESTONES } from '../services/streaksData';
import { FaCheckCircle, FaLock } from 'react-icons/fa';

const MilestoneRow = ({ milestone }) => {
    const isCompleted = milestone.status === 'completed';
    const isLocked = milestone.status === 'locked';

    return (
        <div className={`flex items-center gap-3 py-2.5 border-b border-dark-700/40 last:border-0 ${isLocked ? 'opacity-50' : ''}`}>
            {/* Badge circle */}
            <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-extrabold text-white flex-shrink-0"
                style={{
                    background: isCompleted
                        ? `linear-gradient(135deg, ${milestone.gradient.replace('from-', '').replace(' to-', ', ').split(' ').map(c =>
                            c === 'amber-500' ? '#f59e0b' : c === 'orange-600' ? '#ea580c' :
                                c === 'primary-500' ? '#5d72ff' : c === 'purple-600' ? '#9333ea' :
                                    '#374151'
                        ).join(', ')})`
                        : 'linear-gradient(135deg, #374151, #1f2937)',
                }}
                aria-label={`${milestone.days} day streak`}
            >
                {milestone.days}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className={`text-xs font-bold leading-tight ${isCompleted ? 'text-white' : 'text-gray-500'}`}>
                    {milestone.label}
                </p>
                <p className="text-[10px] text-gray-600 mt-0.5">{milestone.sublabel}</p>
            </div>

            {/* Status icon */}
            {isCompleted ? (
                <FaCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" aria-label="Completed" />
            ) : (
                <FaLock className="w-3.5 h-3.5 text-gray-700 flex-shrink-0" aria-label="Locked" />
            )}
        </div>
    );
};

const StreakMilestones = () => (
    <Card>
        <h2 className="text-sm font-bold text-white mb-3">Streak Milestones</h2>
        <div>
            {MILESTONES.map((m) => (
                <MilestoneRow key={m.days} milestone={m} />
            ))}
        </div>
    </Card>
);

export default StreakMilestones;
