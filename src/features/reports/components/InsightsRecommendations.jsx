import Card from '../../../components/ui/Card/Card';
import { RECOMMENDATIONS } from '../services/reportsData';
import { FaRegLightbulb, FaCheckCircle, FaExclamationCircle, FaChartPie } from 'react-icons/fa';

const CARD_ICONS = {
    1: <FaCheckCircle className="w-5 h-5 text-emerald-400" />,
    2: <FaChartPie className="w-5 h-5 text-amber-400" />,
    3: <FaExclamationCircle className="w-5 h-5 text-sky-400" />,
};

const InsightsRecommendations = () => {
    return (
        <Card className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 p-4">
            {/* Left Header info */}
            <div className="flex flex-col gap-1 w-full lg:w-fit flex-shrink-0">
                <div className="flex items-center gap-2 text-white">
                    <FaRegLightbulb className="w-5 h-5 text-primary-400" />
                    <h3 className="text-sm font-extrabold tracking-tight">Insights & Recommendations</h3>
                </div>
                <p className="text-[10px] text-gray-500 font-semibold max-w-[200px] leading-relaxed">
                    Personalized feedback based on your recent activity and milestones.
                </p>
            </div>

            {/* Recommendations columns block */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1 w-full min-w-0">
                {RECOMMENDATIONS.map((rec) => {
                    const icon = CARD_ICONS[rec.id];

                    return (
                        <div
                            key={rec.id}
                            className="flex items-start gap-3 p-3 bg-dark-900/40 border border-dark-700/60 rounded-xl hover:border-dark-600 transition-all duration-200"
                        >
                            <div className="flex-shrink-0 mt-0.5">{icon}</div>
                            <div className="min-w-0">
                                <h4 className="text-xs font-bold text-white leading-tight truncate">{rec.title}</h4>
                                <p className="text-[10px] text-gray-500 font-semibold leading-relaxed mt-1">
                                    {rec.description}
                                </p>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Right Illustration SVG Graphic */}
            <div className="w-24 h-16 flex-shrink-0 hidden lg:flex items-center justify-center bg-dark-900/20 border border-dark-700/30 rounded-xl p-1">
                <svg viewBox="0 0 120 80" fill="none" className="w-full h-full">
                    {/* Tiny Dashboard Mock Illustration */}
                    <rect x="10" y="10" width="100" height="60" rx="8" fill="#0f1120" stroke="#1f2937" strokeWidth="1.5" />
                    <line x1="20" y1="20" x2="60" y2="20" stroke="#374151" strokeWidth="3" strokeLinecap="round" />
                    <line x1="20" y1="28" x2="45" y2="28" stroke="#374151" strokeWidth="2" strokeLinecap="round" />
                    {/* Circle Pie Chart representation */}
                    <circle cx="85" cy="40" r="16" stroke="#c084fc" strokeWidth="4" strokeDasharray="100" strokeDashoffset="35" fill="none" />
                    <circle cx="85" cy="40" r="16" stroke="#818cf8" strokeWidth="4" strokeDasharray="100" strokeDashoffset="75" fill="none" />
                    {/* Line bars */}
                    <rect x="20" y="42" width="40" height="4" rx="2" fill="#5d72ff" />
                    <rect x="20" y="50" width="30" height="4" rx="2" fill="#10b981" />
                    {/* Magnifying Glass */}
                    <circle cx="70" cy="50" r="6" stroke="#38bdf8" strokeWidth="1.5" fill="#0f1120" />
                    <line x1="75" y1="55" x2="82" y2="62" stroke="#38bdf8" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
            </div>
        </Card>
    );
};

export default InsightsRecommendations;
export { CARD_ICONS };
