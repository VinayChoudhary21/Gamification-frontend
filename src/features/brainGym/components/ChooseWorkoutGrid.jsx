import Card from '../../../components/ui/Card/Card';
import { WORKOUT_CATEGORIES } from '../services/brainGymData';
import { FaCalculator, FaPuzzlePiece, FaBrain, FaLightbulb, FaRandom } from 'react-icons/fa';

const ICONS = {
    aptitude: FaCalculator,
    logic: FaPuzzlePiece,
    memory: FaBrain,
    lightbulb: FaLightbulb,
    mixed: FaRandom,
};

const CATEGORY_STYLES = {
    purple: {
        iconBg: 'bg-purple-500/20 text-purple-400',
        cardHover: 'hover:border-purple-500/40 hover:shadow-purple-500/5',
        pointColor: 'text-purple-400',
    },
    info: {
        iconBg: 'bg-blue-500/20 text-blue-400',
        cardHover: 'hover:border-blue-500/40 hover:shadow-blue-500/5',
        pointColor: 'text-blue-400',
    },
    success: {
        iconBg: 'bg-emerald-500/20 text-emerald-400',
        cardHover: 'hover:border-emerald-500/40 hover:shadow-emerald-500/5',
        pointColor: 'text-emerald-400',
    },
    warning: {
        iconBg: 'bg-orange-500/20 text-orange-400',
        cardHover: 'hover:border-orange-500/40 hover:shadow-orange-500/5',
        pointColor: 'text-orange-400',
    },
    pink: {
        iconBg: 'bg-pink-500/20 text-pink-400',
        cardHover: 'hover:border-pink-500/40 hover:shadow-pink-500/5',
        pointColor: 'text-pink-400',
    },
};

const ChooseWorkoutGrid = () => {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-sm font-bold text-white">Choose Your Workout</h2>
                    <p className="text-xs text-gray-500">Select a workout type or try all random questions.</p>
                </div>
                <button
                    onClick={() => {}}
                    className="text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All Workouts &gt;
                </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {WORKOUT_CATEGORIES.map((cat) => {
                    const IconComponent = ICONS[cat.icon] || FaBrain;
                    const style = CATEGORY_STYLES[cat.color] || CATEGORY_STYLES.purple;

                    return (
                        <Card
                            key={cat.id}
                            hover
                            className={`flex flex-col items-center text-center p-5 transition-all duration-300 group hover:-translate-y-1 ${style.cardHover}`}
                        >
                            {/* Icon Wrapper */}
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3.5 transition-transform duration-300 group-hover:scale-110 ${style.iconBg}`}>
                                <IconComponent className="w-5 h-5" />
                            </div>

                            {/* Title & Desc */}
                            <h3 className="text-sm font-extrabold text-white mb-1.5">{cat.title}</h3>
                            <p className="text-[11px] text-gray-400 leading-normal mb-4 flex-1">
                                {cat.description}
                            </p>

                            {/* Divider */}
                            <div className="w-full h-[1px] bg-dark-700/50 mb-3" />

                            {/* Details footer */}
                            <div className="space-y-1 w-full text-[10px] font-bold text-gray-500">
                                <div>{cat.questions} Questions</div>
                                <div className={style.pointColor}>+{cat.points} Points</div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
};

export default ChooseWorkoutGrid;
