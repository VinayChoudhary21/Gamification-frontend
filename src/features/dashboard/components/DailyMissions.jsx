import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { DAILY_MISSIONS } from '../services/dashboardData';
import { useDashboard } from '../pages/Dashboard';
import {
    FaCoins,
    FaCheckCircle,
    FaGift
} from 'react-icons/fa';
import { CodingIcon, SqlIcon, BrainGymIcon, DebugHeroIcon, AptitudeIcon } from '../../../components/ui/SkillIcons';

const MISSION_CONFIG = {
    1: { icon: CodingIcon },      // Coding
    2: { icon: SqlIcon },         // SQL
    3: { icon: BrainGymIcon },    // Brain Gym
    4: { icon: DebugHeroIcon },   // Debug Hero
    5: { icon: AptitudeIcon },    // Aptitude
};

const MissionRow = ({ mission }) => {
    const isCompleted = mission.done === mission.total;
    const config = MISSION_CONFIG[mission.id] || { icon: CodingIcon };
    const Icon = config.icon;

    return (
        <div className="flex items-center justify-between gap-1.5 py-0.5 border-b border-slate-100 last:border-b-0 select-none">
            {/* Left: Icon container & name */}
            <div className="flex items-center gap-1.5 min-w-0 flex-1">
                <Icon className="w-5 h-5 rounded-md flex-shrink-0 select-none shadow-sm" />
                <span className="text-[9px] font-bold text-[#1D1D42] truncate leading-tight">
                    {mission.name}
                </span>
            </div>

            {/* Right: XP, Coins, Progress */}
            <div className="flex items-center gap-1.5 flex-shrink-0 text-[9px]">
                {/* XP */}
                <span className="font-extrabold text-emerald-500 whitespace-nowrap">
                    {mission.xp}
                </span>

                {/* Coins */}
                <div className="flex items-center gap-0.5 whitespace-nowrap">
                    <FaCoins className="w-2 h-2 text-amber-500" />
                    <span className="font-extrabold text-amber-500">
                        {mission.coins}
                    </span>
                </div>

                {/* Progress / Completion Checkmark */}
                <div className="flex items-center gap-1 min-w-[30px] justify-end">
                    <span className={`font-black ${isCompleted ? 'text-emerald-500' : 'text-slate-400'}`}>
                        {mission.done}/{mission.total}
                    </span>
                    {isCompleted && (
                        <FaCheckCircle className="w-2.5 h-2.5 text-emerald-500 flex-shrink-0" />
                    )}
                </div>
            </div>
        </div>
    );
};

const DailyMissions = () => {
    const context = useDashboard();
    const simulateUnlock = context ? context.simulateUnlockNextLocked : () => {};

    return (
        <Card padding={false} className="shadow-none border border-slate-100/80 bg-white flex flex-col justify-between h-full p-3 w-full min-w-0">
            {/* Header */}
            <div className="flex items-center justify-between pb-1 mb-1">
                <h2 className="text-[10px] font-extrabold text-[#1D1D42] tracking-wide">Daily Missions</h2>
                <Link to="/daily-missions" className="text-[9px] text-primary-500 hover:text-primary-600 font-bold">View All</Link>
            </div>

            {/* Missions list — flex-1 pushes button to bottom */}
            <div className="flex-1 flex flex-col justify-between min-h-0">
                <div className="flex-1 flex flex-col justify-between py-1">
                    {DAILY_MISSIONS.map((mission) => (
                        <MissionRow key={mission.id} mission={mission} />
                    ))}
                </div>

                {/* Claim button pinned to bottom */}
                <div className="pt-1.5">
                    <Button
                        variant="primary"
                        size="sm"
                        fullWidth
                        leftIcon={<FaGift className="w-3.5 h-3.5 text-white" />}
                        className="py-1 font-bold text-[10px] rounded-lg shadow-sm shadow-primary-500/10"
                        onClick={simulateUnlock}
                    >
                        Claim All Rewards
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default DailyMissions;
