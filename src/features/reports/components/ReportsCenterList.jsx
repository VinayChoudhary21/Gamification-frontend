import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { REPORTS_CENTER } from '../services/reportsData';
import { FaChartBar, FaGraduationCap, FaClock, FaClipboardCheck, FaSlidersH } from 'react-icons/fa';

const REPORT_ICONS = {
    perf: <FaChartBar className="w-3.5 h-3.5 text-emerald-400" />,
    prog: <FaGraduationCap className="w-3.5 h-3.5 text-sky-400" />,
    time: <FaClock className="w-3.5 h-3.5 text-amber-400" />,
    assess: <FaClipboardCheck className="w-3.5 h-3.5 text-purple-400" />,
    compare: <FaSlidersH className="w-3.5 h-3.5 text-rose-400" />,
};

const ReportsCenterList = () => {
    return (
        <Card className="flex flex-col gap-4 justify-between h-full">
            {/* Header */}
            <div className="flex items-center justify-between pb-1.5 border-b border-dark-750">
                <h3 className="text-sm font-bold text-white">Reports Center</h3>
            </div>

            {/* List */}
            <div className="divide-y divide-dark-700/35">
                {REPORTS_CENTER.map((report) => (
                    <div
                        key={report.id}
                        className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0 hover:bg-dark-900/10 rounded-xl px-1.5 transition-colors cursor-pointer group"
                    >
                        <div className="flex items-start gap-2.5 min-w-0">
                            {/* Icon container */}
                            <div className="w-7 h-7 rounded-lg bg-dark-700/60 border border-dark-600/35 flex items-center justify-center flex-shrink-0">
                                {REPORT_ICONS[report.id]}
                            </div>
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-white group-hover:text-primary-400 transition-colors truncate">
                                    {report.name}
                                </h4>
                                <p className="text-[10px] text-gray-500 font-semibold truncate leading-tight mt-0.5">
                                    {report.description}
                                </p>
                            </div>
                        </div>

                        {/* View action button */}
                        <Button variant="outline" size="xs" className="px-3 py-1 font-bold border-dark-600 hover:border-dark-500 text-gray-400 hover:text-white rounded-lg flex-shrink-0 text-[10px]">
                            View
                        </Button>
                    </div>
                ))}
            </div>

            {/* Bottom Button */}
            <div className="flex justify-center pt-2">
                <Button variant="secondary" size="xs" className="w-full py-2 text-[10px] font-bold">
                    View All Reports
                </Button>
            </div>
        </Card>
    );
};

export default ReportsCenterList;
