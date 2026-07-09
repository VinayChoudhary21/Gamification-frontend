import { useState } from 'react';
import BadgesStatsRow from '../components/BadgesStatsRow';
import BadgesCollection from '../components/BadgesCollection';
import BadgeProgressPanel from '../components/BadgeProgressPanel';
import { BADGE_CATEGORIES } from '../services/badgesData';
import { FaChevronDown } from 'react-icons/fa';

const Badges = () => {
    const [activeTab, setActiveTab] = useState('All Badges');
    const [viewMode, setViewMode] = useState('grid');
    const [category, setCategory] = useState('All Categories');

    return (
        <div className="space-y-5 max-w-[1600px]">

            {/* ── Page header ── */}
            <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-lg font-extrabold text-white">My Badges</h1>
                    <p className="text-sm text-gray-500 mt-0.5">
                        Your achievements, your milestones. Wear them with pride!
                    </p>
                </div>

                {/* Category filter + view toggle (top-right) */}
                <div className="flex items-center gap-2">
                    {/* Category dropdown */}
                    <div className="relative flex items-center">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            aria-label="Filter by category"
                            className="pl-3 pr-8 py-1.5 bg-dark-800 border border-dark-700 text-xs text-gray-300 rounded-lg
                         focus:outline-none focus:border-primary-500 appearance-none cursor-pointer
                         hover:border-dark-600 transition-colors"
                        >
                            {BADGE_CATEGORIES.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                        <FaChevronDown className="absolute right-2 w-2.5 h-2.5 text-gray-500 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* ── Row 1: Stats ── */}
            <BadgesStatsRow />

            {/* ── Row 2: Collection (left) + Progress Panel (right) ── */}
            <div className="flex gap-4 items-start">
                {/* Collection — takes remaining space */}
                <BadgesCollection
                    activeTab={activeTab}
                    onTabChange={setActiveTab}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                    category={category}
                    onCategoryChange={setCategory}
                />

                {/* Right sidebar panel */}
                <div className="w-64 xl:w-72 flex-shrink-0">
                    <BadgeProgressPanel />
                </div>
            </div>

        </div>
    );
};

export default Badges;
