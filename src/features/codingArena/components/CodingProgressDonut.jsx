import Card from '../../../components/ui/Card/Card';
import { PROGRESS_BREAKDOWN } from '../services/codingArenaData';

const CodingProgressDonut = () => {
    // Overall progress is 76%
    const radius = 50;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;
    const overallProgress = 76;
    const strokeDashoffset = circumference - (overallProgress / 100) * circumference;

    return (
        <Card className="flex flex-col gap-4 h-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Your Coding Progress</h2>
                <a href="#analytics" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View Analytics &gt;
                </a>
            </div>

            {/* Circular Progress & Legend */}
            <div className="flex flex-row items-center justify-around gap-6 py-2 flex-1">
                {/* SVG Progress Ring */}
                <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                        <defs>
                            <linearGradient id="codingProgressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
                            stroke="#1a1d2e"
                            strokeWidth={strokeWidth}
                            className="stroke-dark-700/60"
                        />
                        {/* Foreground circle */}
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            fill="transparent"
                            stroke="url(#codingProgressGradient)"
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
                        <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider mt-1">
                            Overall Progress
                        </span>
                    </div>
                </div>

                {/* Legend list */}
                <div className="flex-1 space-y-2 min-w-0">
                    {PROGRESS_BREAKDOWN.map((item) => (
                        <div key={item.name} className="flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-2 min-w-0">
                                <span
                                    className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: item.color }}
                                />
                                <span className="text-gray-400 truncate font-medium">{item.name}</span>
                            </div>
                            <span className="font-bold text-white">{item.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
};

export default CodingProgressDonut;
