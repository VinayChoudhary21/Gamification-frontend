import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { PRACTICE_CATEGORIES } from '../services/codingArenaData';
import { FaNetworkWired, FaProjectDiagram, FaTerminal, FaCalculator, FaBolt } from 'react-icons/fa';

const CATEGORY_ICONS = {
    ds: {
        icon: <FaNetworkWired className="w-5 h-5 text-emerald-400" />,
        bg: 'bg-emerald-500/10 border-emerald-500/25',
    },
    algo: {
        icon: <FaProjectDiagram className="w-5 h-5 text-primary-400" />,
        bg: 'bg-primary-500/10 border-primary-500/25',
    },
    impl: {
        icon: <FaTerminal className="w-5 h-5 text-amber-400" />,
        bg: 'bg-amber-500/10 border-amber-500/25',
    },
    math: {
        icon: <FaCalculator className="w-5 h-5 text-purple-400" />,
        bg: 'bg-purple-500/10 border-purple-500/25',
    },
    cp: {
        icon: <FaBolt className="w-5 h-5 text-rose-400" />,
        bg: 'bg-rose-500/10 border-rose-500/25',
    },
};

const PracticeCategories = () => {
    return (
        <div className="space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-white">Practice by Category</h2>
                <a href="#problems" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium">
                    View All Problems &gt;
                </a>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {PRACTICE_CATEGORIES.map((cat) => {
                    const iconStyle = CATEGORY_ICONS[cat.icon] || CATEGORY_ICONS.ds;
                    // Map local color name to UI ProgressBar colors
                    let progressColor = 'primary';
                    if (cat.color === 'success') progressColor = 'success';
                    if (cat.color === 'warning') progressColor = 'warning';
                    if (cat.color === 'purple') progressColor = 'primary'; // Fallback to primary for purple gradient
                    if (cat.color === 'danger') progressColor = 'danger';

                    return (
                        <Card key={cat.id} hover={true} className="flex flex-col justify-between gap-3 h-full">
                            {/* Top row with Category Icon */}
                            <div className="flex items-center gap-2">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${iconStyle.bg} flex-shrink-0`}>
                                    {iconStyle.icon}
                                </div>
                                <div className="min-w-0">
                                    <h3 className="text-xs font-bold text-white truncate">{cat.title}</h3>
                                    <p className="text-[10px] text-gray-500 font-medium">{cat.problemsCount}</p>
                                </div>
                            </div>

                            {/* Middle breakdown */}
                            <div className="flex justify-between items-center text-[9px] text-gray-400 border-t border-dark-700/40 pt-2 font-semibold">
                                <span className="flex items-center gap-0.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/80" />
                                    Easy <b className="text-white ml-0.5">{cat.easy}</b>
                                </span>
                                <span className="flex items-center gap-0.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500/80" />
                                    Med <b className="text-white ml-0.5">{cat.medium}</b>
                                </span>
                                <span className="flex items-center gap-0.5">
                                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500/80" />
                                    Hard <b className="text-white ml-0.5">{cat.hard}</b>
                                </span>
                            </div>

                            {/* Progress bar at bottom */}
                            <div className="space-y-1 mt-1">
                                <div className="flex justify-between text-[10px] font-bold">
                                    <span className="text-gray-500">Progress</span>
                                    <span className="text-white">{cat.progress}%</span>
                                </div>
                                <ProgressBar
                                    value={cat.progress}
                                    color={progressColor}
                                    size="xs"
                                    animated={true}
                                />
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default PracticeCategories;
