import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { XP_SUMMARY } from '../services/xpLevelData';

const CurrentLevelCard = () => {
    const { currentLevel } = XP_SUMMARY;

    return (
        <Card>
            <h2 className="text-sm font-bold text-white mb-4">Your Current Level</h2>

            {/* Large hex badge */}
            <div className="flex flex-col items-center mb-4">
                <div
                    className="relative w-32 h-32 flex items-center justify-center mb-3"
                    style={{
                        clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                        background: 'linear-gradient(135deg, #818cf8, #6366f1)',
                    }}
                    aria-label={`Level ${currentLevel.value}`}
                >
                    <div className="flex flex-col items-center">
                        <span className="text-5xl font-extrabold text-white leading-none">{currentLevel.value}</span>
                        <span className="text-xs text-white/70 mt-1">PRO LEARNER</span>
                    </div>
                </div>

                <p className="text-base font-extrabold text-white">{currentLevel.label}</p>
                <p className="text-sm text-gray-400">Level {currentLevel.value}</p>
            </div>

            {/* Progress */}
            <div className="mb-2">
                <ProgressBar
                    value={currentLevel.progress}
                    max={currentLevel.max}
                    size="md"
                    color="primary"
                />
            </div>
            <p className="text-xs text-gray-400 mb-1">
                {currentLevel.progress.toLocaleString()} / {currentLevel.max.toLocaleString()} XP
            </p>
            <p className="text-xs font-semibold text-primary-400 text-center">
                {currentLevel.xpToNext.toLocaleString()} XP to reach Level {currentLevel.value + 1}
            </p>
        </Card>
    );
};

export default CurrentLevelCard;
