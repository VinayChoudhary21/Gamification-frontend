import { useState } from 'react';
import Button from '../../../components/ui/Button/Button';
import { LEADERBOARD_FILTERS } from '../services/leaderboardData';
import { FaFilter, FaRedo, FaGlobe, FaCalendarAlt, FaTrophy, FaSortAmountDown } from 'react-icons/fa';

const FILTER_ICONS = {
    scope: <FaGlobe className="w-3 h-3 text-gray-500" />,
    timePeriod: <FaCalendarAlt className="w-3 h-3 text-gray-500" />,
    category: <FaTrophy className="w-3 h-3 text-gray-500" />,
    sortBy: <FaSortAmountDown className="w-3 h-3 text-gray-500" />,
};

const FilterSelect = ({ filterKey, filter, value, onChange }) => (
    <div className="flex flex-col gap-1 min-w-[130px]">
        <label className="text-[10px] text-gray-500 font-medium">{filter.label}</label>
        <div className="relative flex items-center">
            <span className="absolute left-2.5 pointer-events-none z-10">{FILTER_ICONS[filterKey]}</span>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                aria-label={filter.label}
                className="w-full pl-7 pr-7 py-1.5 bg-dark-800 border border-dark-700 text-xs text-gray-300 rounded-xl
                   focus:outline-none focus:border-primary-500 appearance-none cursor-pointer hover:border-dark-600 transition-colors"
            >
                {filter.options.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                ))}
            </select>
        </div>
    </div>
);

const LeaderboardFilters = () => {
    const [values, setValues] = useState({
        scope: 'Global',
        timePeriod: 'This Month',
        category: 'Overall',
        sortBy: 'XP Earned',
    });

    const reset = () => setValues({ scope: 'Global', timePeriod: 'This Month', category: 'Overall', sortBy: 'XP Earned' });

    return (
        <div className="bg-dark-800 border border-dark-700/60 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <div>
                    <h2 className="text-sm font-bold text-white">Filter Leaderboard</h2>
                    <p className="text-[10px] text-gray-600 mt-0.5">Customize your leaderboard view</p>
                </div>
                <button
                    onClick={reset}
                    className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors"
                    aria-label="Reset filters"
                >
                    <FaRedo className="w-2.5 h-2.5" />
                    Reset Filters
                </button>
            </div>

            <div className="flex items-end gap-3 flex-wrap">
                {Object.entries(LEADERBOARD_FILTERS).map(([key, filter]) => (
                    <FilterSelect
                        key={key}
                        filterKey={key}
                        filter={filter}
                        value={values[key]}
                        onChange={(v) => setValues((prev) => ({ ...prev, [key]: v }))}
                    />
                ))}
                <Button variant="primary" size="sm" leftIcon={<FaFilter className="w-3 h-3" />} className="self-end">
                    Apply Filters
                </Button>
            </div>
        </div>
    );
};

export default LeaderboardFilters;
