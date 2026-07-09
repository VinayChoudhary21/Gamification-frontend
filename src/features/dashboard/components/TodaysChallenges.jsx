import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { TODAYS_CHALLENGES } from '../services/dashboardData';
import {
    FaCoins,
    FaGift,
    FaGem,
    FaCheckCircle
} from 'react-icons/fa';
import { CodingIcon, SqlIcon, BrainGymIcon, DebugHeroIcon, AptitudeIcon } from '../../../components/ui/SkillIcons';

const ICONS = {
    code: CodingIcon,
    database: SqlIcon,
    brain: BrainGymIcon,
    bug: DebugHeroIcon,
    lightbulb: AptitudeIcon,
};

const ChallengeWidget = ({ challenge }) => {
    const Icon = ICONS[challenge.icon] || CodingIcon;

    return (
        <div className="flex-1 min-w-0 border border-slate-100 bg-white rounded-xl py-2 px-1 flex flex-col items-center justify-between text-center select-none shadow-none h-[102px] transition-all duration-200 hover:shadow-sm">
            {/* Top Icon rounded */}
            <Icon className="w-7.5 h-7.5 rounded-md flex-shrink-0 select-none shadow-sm" />

            {/* Labels */}
            <div className="mt-1 leading-tight min-w-0 w-full">
                <h4 className="text-[10px] font-bold text-[#1D1D42] truncate">
                    {challenge.name}
                </h4>
                <p className="text-[8px] text-gray-400 font-bold truncate mt-0.5">
                    {challenge.subtitle}
                </p>
            </div>

            {/* Progress / Completion */}
            <div className="mt-1 flex items-center justify-center gap-0.5 leading-none">
                <span className={`text-[10px] font-black ${challenge.completed ? 'text-emerald-500' : 'text-[#1D1D42]'}`}>
                    {challenge.done}/{challenge.total}
                </span>
                {challenge.completed && (
                    <FaCheckCircle className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                )}
            </div>
        </div>
    );
};

const TodaysChallenges = () => {
    return (
        <Card padding={false} className="shadow-none border border-slate-100/80 bg-white flex flex-col justify-between h-full p-3 w-full min-w-0">
            {/* Header */}
            <div className="flex items-center justify-between pb-1">
                <h2 className="text-[10px] font-extrabold text-[#1D1D42] tracking-wide">Today's Challenges</h2>
            </div>

            {/* Horizontal Grid of Card Columns */}
            <div className="flex items-center justify-between gap-1 w-full">
                {TODAYS_CHALLENGES.map((challenge) => (
                    <ChallengeWidget key={challenge.id} challenge={challenge} />
                ))}
            </div>

            {/* Completion banner */}
            <div className="bg-violet-50/40 border border-violet-100/60 rounded-xl p-2 flex items-center justify-between gap-3 select-none">
                <p className="text-[9.5px] font-bold text-[#1D1D42] truncate min-w-0">
                    Complete All Challenges & Earn
                </p>
                <div className="flex items-center gap-3 flex-shrink-0">
                    {/* XP reward */}
                    <div className="flex items-center gap-1">
                        <FaGem className="text-[#00abff] w-3.5 h-3.5 flex-shrink-0" />
                        <span className="text-[10px] font-black text-[#1D1D42]">28,450 XP</span>
                    </div>

                    {/* Coins reward */}
                    <div className="flex items-center gap-1">
                        <FaCoins className="text-[#f59e0b] w-3.5 h-3.5 flex-shrink-0" />
                        <span className="text-[10px] font-black text-[#1D1D42]">+50 Coins</span>
                    </div>

                    {/* Gift icon wrapper with circular base shadow */}
                    <div className="relative flex items-center justify-center w-7 h-7 flex-shrink-0">
                        <div className="absolute inset-0 bg-violet-200 rounded-full scale-90 opacity-60" />
                        <FaGift className="w-4 h-4 text-violet-600 relative z-10 animate-bounce-slow" />
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default TodaysChallenges;
