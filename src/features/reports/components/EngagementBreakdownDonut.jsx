import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { ENGAGEMENT_BREAKDOWN } from '../services/reportsData';
import { FaChevronDown } from 'react-icons/fa';

const EngagementBreakdownDonut = () => {
    const radius = 50;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;

    let cumulativePercent = 0;

    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Engagement Breakdown</h3>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-dark-900 border border-dark-700/60 rounded-lg text-gray-400 text-[10px] font-bold cursor-pointer hover:border-dark-600 select-none">
                    <span>This Month</span>
                    <FaChevronDown className="w-2 h-2" />
                </div>
            </div>

            {/* Content Row */}
            <div className="flex flex-row items-center justify-around gap-6 py-2">
                {/* Segmented Donut gauge */}
                <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                        {ENGAGEMENT_BREAKDOWN.segments.map((seg) => {
                            const strokeDashoffset = circumference - (seg.percentage / 100) * circumference;
                            const cumulativeOffset = (cumulativePercent / 100) * circumference;
                            cumulativePercent += seg.percentage;

                            return (
                                <circle
                                    key={seg.name}
                                    cx="60"
                                    cy="60"
                                    r={radius}
                                    fill="transparent"
                                    stroke={seg.color}
                                    strokeWidth={strokeWidth}
                                    strokeDasharray={circumference}
                                    strokeDashoffset={cumulativeOffset + strokeDashoffset}
                                    className="transition-all duration-1000 ease-out"
                                />
                            );
                        })}
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
                        <span className="text-[9px] text-gray-500 font-bold uppercase tracking-wider leading-tight">Total</span>
                        <span className="text-lg font-extrabold text-white leading-none mt-0.5">
                            {ENGAGEMENT_BREAKDOWN.totalActivities}
                        </span>
                        <span className="text-[7.5px] text-gray-500 font-bold uppercase tracking-wider leading-tight mt-0.5">Activities</span>
                    </div>
                </div>

                {/* Legend list */}
                <div className="flex-1 space-y-1.5 min-w-0">
                    {ENGAGEMENT_BREAKDOWN.segments.map((item) => (
                        <div key={item.name} className="flex items-center justify-between gap-1.5 text-xs">
                            <div className="flex items-center gap-1.5 min-w-0">
                                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                                <span className="text-gray-400 truncate font-semibold">{item.name}</span>
                            </div>
                            <span className="font-extrabold text-white text-[11px]">{item.percentage}%</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="px-5 py-1.5 text-[10px] font-bold">
                    View Engagement Report
                </Button>
            </div>
        </Card>
    );
};

export default EngagementBreakdownDonut;
