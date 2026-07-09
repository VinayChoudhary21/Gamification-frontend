import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { WEEKLY_HEATMAP } from '../services/reportsData';
import { FaChevronDown } from 'react-icons/fa';

const ActivityHeatmap = () => {
    const { days, hours, matrix } = WEEKLY_HEATMAP;

    // Get color based on activity density value (0 to 4)
    const getDensityColor = (val) => {
        switch (val) {
            case 0:
                return 'bg-dark-900/60 border-dark-900';
            case 1:
                return 'bg-purple-500/15 border-purple-500/5';
            case 2:
                return 'bg-purple-500/35 border-purple-500/10';
            case 3:
                return 'bg-purple-500/65 border-purple-500/15';
            case 4:
                return 'bg-purple-500 border-purple-400/20 shadow-sm shadow-purple-500/20';
            default:
                return 'bg-dark-900/60';
        }
    };

    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Weekly Activity Heatmap</h3>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-dark-900 border border-dark-700/60 rounded-lg text-gray-400 text-[10px] font-bold cursor-pointer hover:border-dark-600 select-none">
                    <span>This Month</span>
                    <FaChevronDown className="w-2 h-2" />
                </div>
            </div>

            <div className="flex flex-col gap-2.5 py-1 select-none overflow-x-auto scrollbar-none">
                {/* Hours Labels Header */}
                <div className="flex justify-between pl-8 pr-1 text-[8px] font-bold text-gray-500 tracking-wider">
                    {hours.map((hr) => (
                        <span key={hr} className="w-[45px] text-center first:text-left last:text-right">
                            {hr}
                        </span>
                    ))}
                </div>

                {/* Heatmap Grid Matrix */}
                <div className="space-y-1">
                    {matrix.map((row, dayIdx) => (
                        <div key={dayIdx} className="flex items-center gap-1">
                            {/* Weekday Label */}
                            <span className="w-8 text-[9px] font-bold text-gray-500 text-left flex-shrink-0">
                                {days[dayIdx]}
                            </span>
                            {/* 24 Hour blocks */}
                            <div className="flex gap-1 flex-1 justify-between">
                                {row.map((cellVal, hrIdx) => (
                                    <div
                                        key={hrIdx}
                                        className={`flex-1 h-3 rounded-sm border transition-all duration-200 hover:scale-110 cursor-pointer ${getDensityColor(cellVal)}`}
                                        title={`${days[dayIdx]} - hour ${hrIdx}: level ${cellVal}`}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Heatmap Legend */}
                <div className="flex items-center justify-end gap-1.5 text-[8.5px] font-bold text-gray-500 mt-2.5">
                    <span>Less Activity</span>
                    <div className="flex gap-0.5">
                        <div className="w-2.5 h-2.5 bg-dark-900 border border-dark-800 rounded-sm" />
                        <div className="w-2.5 h-2.5 bg-purple-500/15 rounded-sm" />
                        <div className="w-2.5 h-2.5 bg-purple-500/35 rounded-sm" />
                        <div className="w-2.5 h-2.5 bg-purple-500/65 rounded-sm" />
                        <div className="w-2.5 h-2.5 bg-purple-500 rounded-sm" />
                    </div>
                    <span>More Activity</span>
                </div>
            </div>

            {/* Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="px-5 py-1.5 text-[10px] font-bold">
                    View Heatmap Report
                </Button>
            </div>
        </Card>
    );
};

export default ActivityHeatmap;
