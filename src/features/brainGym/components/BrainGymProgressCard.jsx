import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { PROGRESS_DATA } from '../services/brainGymData';
import { FaGift } from 'react-icons/fa';

const BrainGymProgressCard = () => {
    // Circumference for r=50 is 314.16
    const radius = 50;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;
    const overallProgress = 78; // 78%
    const strokeDashoffset = circumference - (overallProgress / 100) * circumference;

    return (
        <Card className="flex flex-col gap-5">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Your Progress</h2>
                <button
                    onClick={() => {}}
                    className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View Details &gt;
                </button>
            </div>

            {/* Circular Progress + Legend */}
            <div className="flex items-center justify-around gap-4 py-2">
                {/* SVG Progress Ring */}
                <div className="relative w-32 h-32 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-95" viewBox="0 0 120 120">
                        <defs>
                            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#5d72ff" />
                                <stop offset="100%" stopColor="#a855f7" />
                            </linearGradient>
                        </defs>
                        {/* Background circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            fill="transparent"
                            stroke="#1f2937"
                            strokeWidth={strokeWidth}
                        />
                        {/* Foreground circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            fill="transparent"
                            stroke="url(#progressGradient)"
                            strokeWidth={strokeWidth}
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                        />
                    </svg>
                    {/* Text overlay */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-2xl font-extrabold text-white leading-none">
                            {overallProgress}%
                        </span>
                        <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wide mt-1">
                            Overall
                        </span>
                    </div>
                </div>

                {/* Legend list */}
                <div className="flex-1 space-y-2 min-w-0">
                    {PROGRESS_DATA.map((item) => (
                        <div key={item.name} className="flex items-center justify-between gap-1 text-[11px]">
                            <div className="flex items-center gap-1.5 min-w-0">
                                <span
                                    className="w-2 h-2 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: item.color }}
                                />
                                <span className="text-gray-400 truncate">{item.name}</span>
                            </div>
                            <span className="font-bold text-white">{item.value}%</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Divider */}
            <div className="w-full h-[1px] bg-dark-700/60" />

            {/* Weekly Goal */}
            <div className="flex items-end gap-4 bg-dark-900/30 p-3 rounded-xl border border-dark-700/30">
                <div className="flex-1 min-w-0 space-y-1.5">
                    <div className="text-xs font-bold text-white">Weekly Goal</div>
                    <div className="text-[10px] text-gray-500 font-semibold">4 / 5 Workouts Completed</div>
                    <ProgressBar value={4} max={5} color="primary" size="sm" animated={true} />
                </div>

                {/* Gift reward box */}
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-primary-500/30 flex items-center justify-center flex-shrink-0 shadow-md shadow-primary-500/5 hover:scale-105 transition-transform cursor-pointer" title="Claim weekly reward!">
                    <FaGift className="w-4 h-4 text-purple-400 animate-bounce" style={{ animationDuration: '3s' }} />
                </div>
            </div>
        </Card>
    );
};

export default BrainGymProgressCard;
