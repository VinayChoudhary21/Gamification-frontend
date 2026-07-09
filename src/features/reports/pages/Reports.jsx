import ReportsStatsRow from '../components/ReportsStatsRow';
import LearningOverviewDonut from '../components/LearningOverviewDonut';
import ActivityLineChart from '../components/ActivityLineChart';
import EngagementBreakdownDonut from '../components/EngagementBreakdownDonut';
import SubjectPerformanceList from '../components/SubjectPerformanceList';
import ActivityHeatmap from '../components/ActivityHeatmap';
import ReportsCenterList from '../components/ReportsCenterList';
import InsightsRecommendations from '../components/InsightsRecommendations';
import Button from '../../../components/ui/Button/Button';
import { FaChartBar, FaCalendarAlt, FaDownload } from 'react-icons/fa';

const Reports = () => {
    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                        <FaChartBar className="w-6 h-6 text-primary-400" />
                        <span>Reports & Analytics</span>
                    </h1>
                    <div className="mt-1">
                        <h2 className="text-sm font-bold text-white">Good Morning, Rahul! 👋</h2>
                        <p className="text-xs text-gray-400">
                            Here's your performance overview and learning insights.
                        </p>
                    </div>
                </div>

                {/* Header Actions */}
                <div className="flex items-center gap-2.5 w-full md:w-auto">
                    {/* Date Picker Button Dropdown */}
                    <div className="flex items-center gap-2 px-3.5 py-2 bg-dark-800 border border-dark-700/60 rounded-xl text-gray-300 text-xs font-semibold cursor-pointer hover:border-dark-600 hover:text-white transition-all select-none flex-1 md:flex-none">
                        <FaCalendarAlt className="w-3.5 h-3.5 text-gray-500" />
                        <span>07 May 2025</span>
                    </div>

                    {/* Export Report CTA */}
                    <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<FaDownload className="w-3 h-3" />}
                        className="flex-1 md:flex-none font-bold text-xs py-2 shadow-md shadow-primary-500/25"
                    >
                        Export Report
                    </Button>
                </div>
            </div>

            {/* Top Row Sparkline Stat Cards */}
            <ReportsStatsRow />

            {/* Row 1 - Charts Grid (3 columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <LearningOverviewDonut />
                <ActivityLineChart />
                <EngagementBreakdownDonut />
            </div>

            {/* Row 2 - Heatmaps, Subject progress and Reports center (3 columns) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <SubjectPerformanceList />
                <ActivityHeatmap />
                <ReportsCenterList />
            </div>

            {/* Bottom Row - Insights Panel */}
            <InsightsRecommendations />
        </div>
    );
};

export default Reports;
export { ReportsStatsRow };
