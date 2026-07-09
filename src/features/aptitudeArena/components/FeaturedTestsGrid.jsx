import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { FEATURED_TESTS } from '../services/aptitudeArenaData';
import { FaBolt, FaBullseye, FaChartPie, FaTrophy, FaClipboard, FaQuestionCircle, FaClock, FaTags } from 'react-icons/fa';

const ICONS = {
    bolt: FaBolt,
    target: FaBullseye,
    sectional: FaChartPie,
    trophy: FaTrophy,
    papers: FaClipboard,
};

const FeaturedTestsGrid = () => {
    return (
        <div className="space-y-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-white">Featured Tests</h2>
                    <p className="text-xs text-gray-500">Take tests to evaluate your skills and improve your score.</p>
                </div>
                <button
                    onClick={() => {}}
                    className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All Tests &gt;
                </button>
            </div>

            {/* Grid of 5 Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {FEATURED_TESTS.map((test) => {
                    const IconComponent = ICONS[test.icon] || FaBolt;

                    return (
                        <Card
                            key={test.id}
                            className="flex flex-col p-4 border-dark-700/60 hover:border-primary-500/20 transition-all duration-300"
                        >
                            {/* Card Header: Icon + Title */}
                            <div className="flex items-center gap-2.5 mb-4">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${test.color}`}>
                                    <IconComponent className="w-4 h-4" />
                                </div>
                                <h3 className="text-xs font-extrabold text-white truncate">{test.title}</h3>
                            </div>

                            {/* Card Body: Details */}
                            <div className="space-y-2 mb-4 flex-1 text-[11px] font-semibold text-gray-400">
                                <div className="flex items-center gap-2">
                                    <FaQuestionCircle className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    <span>{typeof test.questions === 'number' ? `${test.questions} Questions` : test.questions}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaClock className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    <span>{test.duration}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <FaTags className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
                                    <span className="truncate" title={test.topics}>{test.topics}</span>
                                </div>
                            </div>

                            {/* Card Action Button */}
                            <Button
                                variant="primary"
                                size="xs"
                                fullWidth
                                className="font-extrabold py-2 shadow-sm"
                            >
                                Start Test
                            </Button>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default FeaturedTestsGrid;
