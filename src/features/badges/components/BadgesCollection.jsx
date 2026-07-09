import { useState } from 'react';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import BadgeCard from './BadgeCard';
import { ALL_BADGES, TABS, BADGE_CATEGORIES } from '../services/badgesData';
import { FaTh, FaList } from 'react-icons/fa';

const PAGE_SIZE = 10;

const BadgesCollection = ({ activeTab, onTabChange, viewMode, onViewModeChange, category, onCategoryChange }) => {
    const [showAll, setShowAll] = useState(false);

    const filtered = ALL_BADGES.filter((b) => {
        const matchTab =
            activeTab === 'All Badges' ? true :
                activeTab === 'Earned' ? b.status === 'earned' :
                    activeTab === 'Locked' ? b.status === 'locked' :
                        activeTab === 'Rare' ? (b.rarity === 'rare' || b.rarity === 'epic' || b.rarity === 'legendary') :
                            true;

        const matchCategory = (category === 'All Categories' || !category) ? true : b.category === category;
        return matchTab && matchCategory;
    });

    const visible = showAll ? filtered : filtered.slice(0, PAGE_SIZE);

    return (
        <Card padding={false} className="flex-1 min-w-0">
            {/* Collection header */}
            <div className="flex items-center justify-between gap-3 px-4 pt-4 pb-3 border-b border-dark-700/60 flex-wrap">
                <h2 className="text-sm font-bold text-white">Badges Collection</h2>

                {/* View toggle */}
                <div className="flex items-center gap-1 bg-dark-900 rounded-lg p-0.5 border border-dark-700">
                    <button
                        onClick={() => onViewModeChange('grid')}
                        aria-label="Grid view"
                        aria-pressed={viewMode === 'grid'}
                        className={`p-1.5 rounded-md transition-colors ${viewMode === 'grid' ? 'bg-dark-700 text-white' : 'text-gray-600 hover:text-gray-400'}`}
                    >
                        <FaTh className="w-3 h-3" />
                    </button>
                    <button
                        onClick={() => onViewModeChange('list')}
                        aria-label="List view"
                        aria-pressed={viewMode === 'list'}
                        className={`p-1.5 rounded-md transition-colors ${viewMode === 'list' ? 'bg-dark-700 text-white' : 'text-gray-600 hover:text-gray-400'}`}
                    >
                        <FaList className="w-3 h-3" />
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 px-4 pt-3" role="tablist" aria-label="Badge filters">
                {TABS.map((tab) => (
                    <button
                        key={tab}
                        role="tab"
                        aria-selected={activeTab === tab}
                        onClick={() => onTabChange(tab)}
                        className={`px-3 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap
              ${activeTab === tab
                                ? 'text-primary-400 border-b-2 border-primary-500 pb-1'
                                : 'text-gray-500 hover:text-gray-300 pb-1.5'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* Grid or List */}
            <div className="p-4">
                {filtered.length === 0 ? (
                    <div className="text-center py-12">
                        <span className="text-4xl block mb-2">🔍</span>
                        <p className="text-gray-500 text-sm">No badges found</p>
                    </div>
                ) : viewMode === 'grid' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3">
                        {visible.map((badge) => (
                            <BadgeCard key={badge.id} badge={badge} />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-2">
                        {visible.map((badge) => (
                            <ListBadgeRow key={badge.id} badge={badge} />
                        ))}
                    </div>
                )}

                {/* Show More / Less */}
                {filtered.length > PAGE_SIZE && (
                    <div className="flex justify-center mt-4">
                        <Button
                            variant="secondary"
                            size="sm"
                            onClick={() => setShowAll((p) => !p)}
                            rightIcon={<span className="text-xs">{showAll ? '▲' : '▼'}</span>}
                        >
                            {showAll ? 'Show Less' : `Show More (${filtered.length - PAGE_SIZE} more)`}
                        </Button>
                    </div>
                )}
            </div>
        </Card>
    );
};

/* Compact list-view row */
const ListBadgeRow = ({ badge }) => {
    const isEarned = badge.status === 'earned';
    return (
        <div className="flex items-center gap-3 p-3 rounded-xl border border-dark-700/60 hover:bg-dark-700/30 transition-colors">
            <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                style={{
                    background: isEarned
                        ? `linear-gradient(135deg, ${badge.gradient[0]}, ${badge.gradient[1]})`
                        : 'linear-gradient(135deg, #374151, #1f2937)',
                    opacity: isEarned ? 1 : 0.5,
                }}
            >
                {badge.icon}
            </div>
            <div className="flex-1 min-w-0">
                <p className={`text-xs font-bold leading-tight ${isEarned ? 'text-white' : 'text-gray-500'}`}>{badge.name}</p>
                <p className="text-[10px] text-gray-600 mt-0.5 truncate">{badge.desc}</p>
            </div>
            <div className="flex-shrink-0">
                {isEarned ? (
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-md">
                        ✓ Earned
                    </span>
                ) : (
                    <span className="text-[10px] font-semibold text-gray-600 bg-dark-700 border border-dark-600 px-2 py-0.5 rounded-md">
                        🔒 Locked
                    </span>
                )}
            </div>
        </div>
    );
};

export default BadgesCollection;
