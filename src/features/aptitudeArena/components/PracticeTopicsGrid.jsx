import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { TOPIC_WORKOUTS } from '../services/aptitudeArenaData';
import { FaCalculator, FaBrain, FaBookOpen, FaChartPie, FaStar, FaChevronRight } from 'react-icons/fa';

const ICONS = {
    quantitative: FaCalculator,
    reasoning: FaBrain,
    verbal: FaBookOpen,
    di: FaChartPie,
    general: FaStar,
};

const ICON_STYLES = {
    quantitative: 'bg-blue-500/20 text-blue-400',
    reasoning: 'bg-pink-500/20 text-pink-400',
    verbal: 'bg-emerald-500/20 text-emerald-400',
    di: 'bg-purple-500/20 text-purple-400',
    general: 'bg-orange-500/20 text-orange-400',
};

const STATUS_TEXT_COLORS = {
    Excellent: 'text-emerald-400',
    Good: 'text-primary-400',
    Average: 'text-amber-400',
};

const PROGRESS_BAR_COLORS = {
    success: 'success', // green
    primary: 'primary', // blue
    warning: 'warning', // orange/yellow
};

const PracticeTopicsGrid = () => {
    return (
        <div className="space-y-3 relative">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-white">Practice by Topics</h2>
                    <p className="text-xs text-gray-500">Strengthen your weak areas and master all topics.</p>
                </div>
                <button
                    onClick={() => {}}
                    className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All Topics
                </button>
            </div>

            {/* Slider Container with Chevron */}
            <div className="relative flex items-center">
                {/* Cards Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3 w-full pr-0 md:pr-4">
                    {TOPIC_WORKOUTS.map((topic) => {
                        const IconComponent = ICONS[topic.icon] || FaBrain;
                        const iconBg = ICON_STYLES[topic.icon] || 'bg-purple-500/20 text-purple-400';
                        const statusColor = STATUS_TEXT_COLORS[topic.status] || 'text-gray-400';
                        const barColor = PROGRESS_BAR_COLORS[topic.color] || 'primary';

                        return (
                            <Card
                                key={topic.id}
                                hover
                                className="flex flex-col p-4 transition-all duration-300 hover:-translate-y-0.5 group"
                            >
                                {/* Top: Icon */}
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-105 transition-transform duration-200 ${iconBg}`}>
                                    <IconComponent className="w-4 h-4" />
                                </div>

                                {/* Center: Title */}
                                <h3 className="text-xs font-extrabold text-white mb-2.5 truncate" title={topic.title}>
                                    {topic.title}
                                </h3>

                                {/* Progress Info */}
                                <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 mb-1.5">
                                    <span className="text-white">{topic.progress}%</span>
                                    <span className="text-gray-600 font-semibold">{topic.completedText}</span>
                                </div>

                                {/* Progress Bar */}
                                <ProgressBar
                                    value={topic.progress}
                                    max={100}
                                    color={barColor}
                                    size="sm"
                                    animated={true}
                                    className="mb-3"
                                />

                                {/* Status */}
                                <div className="mt-auto">
                                    <span className={`text-[10px] font-extrabold uppercase tracking-wider ${statusColor}`}>
                                        {topic.status}
                                    </span>
                                </div>
                            </Card>
                        );
                    })}
                </div>

                {/* Slider Right Chevron Button */}
                <button
                    aria-label="Next topics"
                    className="absolute right-0 translate-x-2 md:translate-x-3 w-7 h-7 rounded-full bg-dark-800 border border-dark-700/60 flex items-center justify-center text-gray-400 hover:text-white hover:border-primary-500/40 hover:bg-dark-700 shadow-md transition-all cursor-pointer z-10 hidden xl:flex"
                >
                    <FaChevronRight className="w-2.5 h-2.5" />
                </button>
            </div>
        </div>
    );
};

export default PracticeTopicsGrid;
