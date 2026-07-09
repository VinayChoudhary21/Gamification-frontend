import Card from '../../../components/ui/Card/Card';
import { CATEGORIES } from '../services/hallOfFameData';
import { FaCrown, FaFire, FaMedal, FaShieldAlt, FaClock, FaRocket } from 'react-icons/fa';

const CATEGORY_ICONS = {
    xp: <FaCrown className="w-4 h-4" />,
    streaks: <FaFire className="w-4 h-4" />,
    badges: <FaMedal className="w-4 h-4" />,
    challenges: <FaShieldAlt className="w-4 h-4" />,
    active: <FaClock className="w-4 h-4" />,
    stars: <FaRocket className="w-4 h-4" />,
};

const HallOfFameCategories = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-750 pb-2">
                <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                    Hall of Fame Categories
                </h3>
                <a href="#categories" className="text-[10px] text-primary-400 hover:text-primary-300 font-bold">
                    View All
                </a>
            </div>

            {/* Categories grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-2.5">
                {CATEGORIES.map((cat) => {
                    const icon = CATEGORY_ICONS[cat.id];

                    return (
                        <div
                            key={cat.id}
                            className="flex flex-col justify-between p-3 bg-dark-900/40 border border-dark-700/50 hover:border-dark-600 rounded-xl transition-all duration-200 cursor-pointer h-full gap-3 group"
                        >
                            {/* Icon header */}
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center w-fit ${cat.color} group-hover:scale-105 transition-transform`}>
                                {icon}
                            </div>

                            {/* Label data */}
                            <div className="min-w-0">
                                <h4 className="text-[11px] font-extrabold text-white leading-tight truncate">
                                    {cat.title}
                                </h4>
                                <p className="text-[8.5px] text-gray-500 font-semibold truncate leading-none mt-0.5">
                                    {cat.sub}
                                </p>
                                <span className="text-xs font-black text-gray-300 block mt-2">
                                    {cat.achievers}
                                </span>
                                <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider block mt-0.5">
                                    Achievers
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default HallOfFameCategories;
export { CATEGORY_ICONS };
