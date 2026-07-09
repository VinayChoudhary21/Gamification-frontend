import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import Button from '../../../components/ui/Button/Button';
import { SUBJECT_PERFORMANCE } from '../services/reportsData';
import { FaArrowUp, FaArrowDown, FaNetworkWired, FaProjectDiagram, FaDatabase, FaSitemap, FaDesktop, FaChevronDown } from 'react-icons/fa';

const SUBJECT_ICONS = {
    'Data Structures': <FaNetworkWired className="w-3.5 h-3.5 text-emerald-400" />,
    'Algorithms': <FaProjectDiagram className="w-3.5 h-3.5 text-sky-400" />,
    'Database': <FaDatabase className="w-3.5 h-3.5 text-amber-400" />,
    'System Design': <FaSitemap className="w-3.5 h-3.5 text-purple-400" />,
    'Operating System': <FaDesktop className="w-3.5 h-3.5 text-red-400" />,
};

const SubjectPerformanceList = () => {
    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Subject Performance</h3>
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-dark-900 border border-dark-700/60 rounded-lg text-gray-400 text-[10px] font-bold cursor-pointer hover:border-dark-600 select-none">
                    <span>This Month</span>
                    <FaChevronDown className="w-2 h-2" />
                </div>
            </div>

            {/* List checklist */}
            <div className="space-y-3.5 py-1">
                {SUBJECT_PERFORMANCE.map((item) => {
                    const isUp = item.trend === 'up';
                    const icon = SUBJECT_ICONS[item.name];

                    return (
                        <div key={item.name} className="flex items-center justify-between gap-4">
                            {/* Subject icon & label */}
                            <div className="flex items-center gap-2.5 w-[140px] flex-shrink-0 min-w-0">
                                <div className="w-7 h-7 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center flex-shrink-0">
                                    {icon}
                                </div>
                                <span className="text-xs font-bold text-white truncate">{item.name}</span>
                            </div>

                            {/* Progress bar in center */}
                            <div className="flex-1 min-w-0">
                                <ProgressBar value={item.percentage} size="xs" color={
                                    item.percentage >= 80 ? 'success' : item.percentage >= 65 ? 'primary' : 'warning'
                                } />
                            </div>

                            {/* Percentage score + trend */}
                            <div className="flex items-center gap-2 w-14 justify-end flex-shrink-0 text-right">
                                <span className="text-xs font-extrabold text-white">{item.percentage}%</span>
                                {isUp ? (
                                    <FaArrowUp className="w-2.5 h-2.5 text-emerald-400 flex-shrink-0" />
                                ) : (
                                    <FaArrowDown className="w-2.5 h-2.5 text-rose-400 flex-shrink-0" />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="px-5 py-1.5 text-[10px] font-bold">
                    View Subject Report
                </Button>
            </div>
        </Card>
    );
};

export default SubjectPerformanceList;
