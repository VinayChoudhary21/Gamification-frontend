import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import Badge from '../../../components/ui/Badge/Badge';
import { FaPlay } from 'react-icons/fa';

const RobotCoachAvatarSvg = () => (
    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500/10 to-indigo-500/15 border border-primary-500/15 flex items-center justify-center flex-shrink-0 select-none animate-pulse-slow">
        <svg className="w-9 h-9" viewBox="0 0 48 48" fill="none">
            {/* Robot Head */}
            <rect x="10" y="14" width="28" height="22" rx="6" fill="#6C3EF4" />
            {/* Robot Ears/Antennas */}
            <rect x="7" y="20" width="3" height="10" rx="1.5" fill="#7B61FF" />
            <rect x="38" y="20" width="3" height="10" rx="1.5" fill="#7B61FF" />
            <circle cx="24" cy="9" r="2.5" fill="#fbbf24" />
            <line x1="24" y1="11" x2="24" y2="14" stroke="#fbbf24" strokeWidth="2" />

            {/* Face/Eyes Screen */}
            <rect x="14" y="18" width="20" height="10" rx="3" fill="#1e1b4b" />
            {/* Glowing Eyes */}
            <circle cx="19" cy="23" r="2" fill="#38bdf8" />
            <circle cx="29" cy="23" r="2" fill="#38bdf8" />

            {/* Robot Mouth */}
            <path d="M21 31 H27" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    </div>
);

const AICoachCard = () => {
    return (
        <Card className="shadow-sm border border-slate-100/80 bg-white flex flex-col justify-between h-full gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-700/40 pb-2.5">
                <h2 className="text-xs font-extrabold text-[#1D1D42] uppercase tracking-wider">AI Coach Recommendation</h2>
            </div>

            <div className="flex items-start gap-3 flex-1">
                {/* Robot illustration */}
                <RobotCoachAvatarSvg />

                {/* Content */}
                <div className="flex-1 min-w-0 leading-tight">
                    <p className="text-xs font-bold text-[#1D1D42] mb-1">Practice SQL JOINs</p>
                    <p className="text-[10px] text-gray-400 font-bold leading-normal mb-3">
                        You are doing great in SQL. Practice more JOINs to strengthen your database skills!
                    </p>

                    <div className="flex items-center gap-3.5 flex-wrap mb-3.5 text-[9.5px] font-bold text-gray-500">
                        <div className="flex items-center gap-1">
                            <span>⏱</span>
                            <span className="text-[#1D1D42]">25 min</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <span>Difficulty:</span>
                            <Badge variant="warning" size="xs" className="px-1 text-[8.5px] font-black uppercase">Medium</Badge>
                        </div>
                        <div className="flex items-center gap-1">
                            <span>Reward:</span>
                            <span className="text-emerald-500 font-black">+150 XP</span>
                        </div>
                    </div>

                    <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<FaPlay className="w-2 h-2 text-white" />}
                        className="py-2 px-3 font-bold text-xs rounded-xl cursor-pointer"
                    >
                        Start Now
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default AICoachCard;
