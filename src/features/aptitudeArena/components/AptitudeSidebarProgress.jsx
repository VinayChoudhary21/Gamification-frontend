import Card from '../../../components/ui/Card/Card';
import { PROGRESS_DATA } from '../services/aptitudeArenaData';

const AptitudeSidebarProgress = () => {
    // Circumference for r=50 is 314.16
    const radius = 50;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;
    const overallProgress = 78; // 78%
    const strokeDashoffset = circumference - (overallProgress / 100) * circumference;

    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Overall Progress</h2>
            </div>

            {/* Circular Progress + Legend */}
            <div className="flex flex-col sm:flex-row items-center justify-around gap-4 py-1">
                {/* SVG Progress Ring */}
                <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                        <defs>
                            <linearGradient id="aptitudeProgressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
                            stroke="url(#aptitudeProgressGradient)"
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
                <div className="flex-1 space-y-1.5 min-w-0 w-full">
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
        </Card>
    );
};

export default AptitudeSidebarProgress;
