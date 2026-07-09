import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { PROGRESS_BREAKDOWN, STATUS_BREAKDOWN } from '../services/placementsData';

const PlacementCharts = () => {
    // Placement Progress SVG Parameters
    const radius = 50;
    const strokeWidth = 10;
    const circumference = 2 * Math.PI * radius;
    const progressVal = 78;
    const progressOffset = circumference - (progressVal / 100) * circumference;

    // Segmented Status SVG Parameters
    // Total percentage sum is 42 + 16 + 10 + 6 + 25 = 99 (approx 100%)
    let cumulativePercent = 0;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1 - Placement Progress */}
            <Card className="flex flex-col gap-4 justify-between h-full">
                <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">Placement Progress</h3>
                </div>

                <div className="flex flex-row items-center justify-around gap-6 py-2">
                    {/* SVG ring */}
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
                                stroke="url(#placementProgGrad)"
                                strokeWidth={strokeWidth}
                                strokeDasharray={circumference}
                                strokeDashoffset={progressOffset}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                            />
                            <defs>
                                <linearGradient id="placementProgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#5d72ff" />
                                    <stop offset="100%" stopColor="#a855f7" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                            <span className="text-2xl font-extrabold text-white leading-none">{progressVal}%</span>
                            <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider mt-1">Overall Progress</span>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="flex-1 space-y-1.5 min-w-0">
                        {PROGRESS_BREAKDOWN.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-2 text-xs">
                                <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                                    <span className="text-gray-400 truncate font-medium">{item.name}</span>
                                </div>
                                <span className="font-bold text-white">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-center pt-2">
                    <Button variant="secondary" size="xs" className="px-5 py-1.5 text-[10px] font-bold">
                        View Full Progress
                    </Button>
                </div>
            </Card>

            {/* Card 2 - Application Status */}
            <Card className="flex flex-col gap-4 justify-between h-full">
                <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">Application Status</h3>
                </div>

                <div className="flex flex-row items-center justify-around gap-6 py-2">
                    {/* Segmented SVG circle */}
                    <div className="relative w-28 h-28 flex-shrink-0 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
                            {STATUS_BREAKDOWN.map((item) => {
                                const strokeDashoffset = circumference - (item.percentage / 100) * circumference;
                                const cumulativeOffset = (cumulativePercent / 100) * circumference;
                                cumulativePercent += item.percentage;

                                return (
                                    <circle
                                        key={item.name}
                                        cx="60"
                                        cy="60"
                                        r={radius}
                                        fill="transparent"
                                        stroke={item.color}
                                        strokeWidth={strokeWidth}
                                        strokeDasharray={circumference}
                                        strokeDashoffset={cumulativeOffset + strokeDashoffset}
                                        className="transition-all duration-1000 ease-out"
                                    />
                                );
                            })}
                        </svg>
                    </div>

                    {/* Legend */}
                    <div className="flex-1 space-y-1.5 min-w-0">
                        {STATUS_BREAKDOWN.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-2 text-xs">
                                <div className="flex items-center gap-1.5 min-w-0">
                                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                                    <span className="text-gray-400 truncate font-medium">{item.name}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-right font-semibold">
                                    <span className="text-white">{item.value}</span>
                                    <span className="text-gray-500 text-[10px]">({item.percentage}%)</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-center pt-2">
                    <Button variant="secondary" size="xs" className="px-5 py-1.5 text-[10px] font-bold">
                        View All Applications
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default PlacementCharts;
