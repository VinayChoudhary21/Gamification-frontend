import Card from '../../../components/ui/Card/Card';
import { REWARDS_CATEGORIES, SORT_OPTIONS } from '../services/rewardsData';
import {
    FaGift,
    FaTicketAlt,
    FaGraduationCap,
    FaLaptop,
    FaTshirt,
    FaCreditCard,
    FaCompass,
    FaCrown,
} from 'react-icons/fa';

const CATEGORY_ICONS = {
    all: FaGift,
    vouchers: FaTicketAlt,
    courses: FaGraduationCap,
    gadgets: FaLaptop,
    merch: FaTshirt,
    giftcards: FaCreditCard,
    experiences: FaCompass,
    premium: FaCrown,
};

const RewardsCategoriesList = ({ activeCategory, onCategoryChange, activeSort, onSortChange }) => {
    return (
        <div className="space-y-4">
            {/* Categories Card */}
            <Card className="p-3">
                <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-2 px-1.5">
                    Categories
                </h3>
                <div className="flex flex-col gap-1">
                    {REWARDS_CATEGORIES.map((cat) => {
                        const isSelected = cat.id === activeCategory;
                        const IconComponent = CATEGORY_ICONS[cat.id] || FaGift;

                        return (
                            <button
                                key={cat.id}
                                onClick={() => onCategoryChange(cat.id)}
                                className={`flex items-center justify-between gap-3 p-2.5 rounded-xl text-left transition-all duration-150 w-full cursor-pointer
                                    ${isSelected
                                        ? 'bg-primary-500/10 text-white font-bold'
                                        : 'hover:bg-dark-900/40 text-gray-400 hover:text-white'
                                    }`}
                            >
                                <div className="flex items-center gap-2.5 min-w-0">
                                    <IconComponent
                                        className={`w-3.5 h-3.5 flex-shrink-0
                                            ${isSelected ? 'text-primary-400' : 'text-gray-500'}`}
                                    />
                                    <span className="text-xs truncate">{cat.label}</span>
                                </div>
                                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md flex-shrink-0
                                    ${isSelected ? 'bg-primary-500/20 text-primary-400' : 'bg-dark-900 text-gray-600'}`}>
                                    {cat.count}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </Card>

            {/* Sort By Card */}
            <Card className="p-4">
                <h3 className="text-xs font-extrabold text-gray-500 uppercase tracking-wider mb-3">
                    Sort By
                </h3>
                <div className="space-y-2.5">
                    {SORT_OPTIONS.map((opt) => {
                        const isSelected = opt.id === activeSort;

                        return (
                            <div
                                key={opt.id}
                                onClick={() => onSortChange(opt.id)}
                                className="flex items-center gap-2.5 cursor-pointer select-none group text-xs text-gray-300 font-semibold hover:text-white transition-colors"
                            >
                                {/* Radio Indicator */}
                                <div className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all flex-shrink-0
                                    ${isSelected
                                        ? 'border-primary-500 bg-primary-500/10'
                                        : 'border-dark-700 group-hover:border-dark-600'
                                    }`}
                                >
                                    {isSelected && (
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary-400" />
                                    )}
                                </div>
                                <span>{opt.label}</span>
                            </div>
                        );
                    })}
                </div>
            </Card>
        </div>
    );
};

export default RewardsCategoriesList;
export { CATEGORY_ICONS };
