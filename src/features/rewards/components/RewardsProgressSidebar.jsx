import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import Button from '../../../components/ui/Button/Button';
import { REWARDS_PROGRESS } from '../services/rewardsData';
import { FaGift } from 'react-icons/fa';

const RewardsProgressSidebar = () => {
    const p = REWARDS_PROGRESS;
    const progressVal = Math.round((p.currentXp / p.nextLevelXp) * 100);

    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div>
                <h3 className="text-sm font-bold text-white">Your Rewards Progress</h3>
            </div>

            {/* Progress Bar details */}
            <div className="space-y-2 border-b border-dark-750 pb-3">
                <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-gray-300">Level {p.level} Progress</span>
                    <span className="text-gray-400 font-semibold text-[10px]">
                        {p.currentXp.toLocaleString()} / {p.nextLevelXp.toLocaleString()} XP
                    </span>
                </div>
                <ProgressBar value={progressVal} color="primary" size="sm" />
            </div>

            {/* Next unlock item details */}
            <div className="flex items-start gap-3 bg-dark-900/40 border border-dark-750 rounded-xl p-3">
                <div className="w-8 h-8 rounded-lg bg-primary-500/10 border border-primary-500/20 flex items-center justify-center text-primary-400 flex-shrink-0">
                    <FaGift className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                    <h4 className="text-xs font-bold text-white">{p.nextRewardTitle}</h4>
                    <p className="text-[10px] text-gray-500 font-semibold leading-tight mt-0.5">
                        {p.nextRewardDesc}
                    </p>
                </div>
            </div>

            {/* Button */}
            <Button variant="primary" size="sm" className="w-full font-bold text-xs py-2 shadow-md shadow-primary-500/20">
                View Level Benefits
            </Button>
        </Card>
    );
};

export default RewardsProgressSidebar;
