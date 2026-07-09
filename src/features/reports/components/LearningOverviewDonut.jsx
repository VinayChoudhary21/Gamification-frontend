import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { LEARNING_OVERVIEW } from '../services/reportsData';
import { FaArrowUp, FaArrowDown, FaChevronDown } from 'react-icons/fa';

const LearningOverviewDonut = () => {
    const radius = 50;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;
    const progressVal = LEARNING_OVERVIEW.value;
    const progressOffset = circumference - (progressVal / 100) * circumference;

    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Learning Overview</h3>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-dark-900 border border-dark-700/60 rounded-lg text-gray-400 text-[10px] font-bold cursor-pointer hover:border-dark-600 select-none">
                    <span>This Month</span>
                    <FaChevronDown className="w-2 h-2" />
                </div>
            </div>

            {/* Content Row */}
            <div className="flex flex-row items-center justify-around gap-6 py-2">
                {/* SVG Ring Gauge */}
                <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            fill="transparent"
                            stroke="#1a1d2e"
                            strokeWidth={strokeWidth}
                            className="stroke-dark-700/60"
                        />
                        <circle
                            cx="60"
                            cy="60"
                            r={radius}
                            fill="transparent"
                            stroke="url(#learningOverviewGrad)"
                            strokeWidth={strokeWidth}
                            strokeDasharray={circumference}
                            strokeDashoffset={progressOffset}
                            strokeLinecap="round"
                            className="transition-all duration-1000 ease-out"
                        />
                        <defs>
                            <linearGradient id="learningOverviewGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#10b981" />
                                <stop offset="100%" stopColor="#06b6d4" />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="text-2xl font-extrabold text-white leading-none">{progressVal}%</span>
                        <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider mt-1">Overall Progress</span>
                    </div>
                </div>

                {/* Legend list */}
                <div className="flex-1 space-y-1.5 min-w-0">
                    {LEARNING_OVERVIEW.details.map((item) => {
                        const isUp = item.trend === 'up';

                        return (
                            <div key={item.name} className="flex items-center justify-between gap-1.5 text-[11px] font-semibold">
                                <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                                    <span className="text-gray-400 truncate">{item.name}</span>
                                </div>
                                <div className="flex items-center gap-1 flex-shrink-0 text-right">
                                    <span className="text-[10px] text-gray-500 font-medium">({item.percentage}%)</span>
                                    <span className="text-white ml-0.5">{item.value}</span>
                                    {isUp ? (
                                        <FaArrowUp className="w-2 h-2 text-emerald-400 ml-0.5" />
                                    ) : (
                                        <FaArrowDown className="w-2 h-2 text-rose-400 ml-0.5" />
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Bottom Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="px-5 py-1.5 text-[10px] font-bold">
                    View Detailed Report
                </Button>
            </div>
        </Card>
    );
};

export default LearningOverviewDonut;
