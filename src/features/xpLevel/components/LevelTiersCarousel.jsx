import { useState, useRef } from 'react';
import Card from '../../../components/ui/Card/Card';
import { LEVEL_TIERS } from '../services/xpLevelData';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

/* Individual hex tile for each level tier */
const TierCard = ({ tier, isSelected, onClick }) => (
    <button
        onClick={onClick}
        aria-pressed={isSelected}
        aria-label={`Level ${tier.level} - ${tier.label}`}
        className={`
      flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all duration-200 flex-shrink-0 w-28
      focus:outline-none focus:ring-2 focus:ring-primary-500
      ${isSelected
                ? `${tier.bgColor} ${tier.borderColor} border-2 scale-105 shadow-lg`
                : 'border-dark-700 hover:border-dark-500 hover:bg-dark-700/50'
            }
    `}
    >
        {/* Hex badge */}
        <div
            className="w-14 h-14 flex items-center justify-center"
            style={{
                clipPath: 'polygon(50% 0%, 93% 25%, 93% 75%, 50% 100%, 7% 75%, 7% 25%)',
                background: `linear-gradient(135deg, ${tier.gradient[0]}, ${tier.gradient[1]})`,
            }}
        >
            <span className="text-white font-extrabold text-xl">{tier.level}</span>
        </div>

        {/* Label */}
        <p className={`text-xs font-bold text-center leading-tight ${isSelected ? tier.textColor : 'text-gray-400'}`}>
            {tier.label}
        </p>
        <p className="text-[10px] text-gray-600 text-center leading-tight">{tier.xpRange}</p>
    </button>
);

const LevelTiersCarousel = ({ selectedTier, onSelectTier }) => {
    const scrollRef = useRef(null);

    const scroll = (dir) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: dir * 240, behavior: 'smooth' });
        }
    };

    return (
        <Card className="flex-1 min-w-0">
            <h2 className="text-sm font-bold text-white mb-4">All Levels Overview</h2>

            <div className="relative flex items-center gap-2">
                {/* Left arrow */}
                <button
                    onClick={() => scroll(-1)}
                    aria-label="Scroll left"
                    className="w-7 h-7 rounded-full bg-dark-700 border border-dark-600 flex items-center justify-center
                     text-gray-400 hover:text-white hover:bg-dark-600 transition-all flex-shrink-0"
                >
                    <FaChevronLeft className="w-3 h-3" />
                </button>

                {/* Scrollable tiles */}
                <div
                    ref={scrollRef}
                    className="flex gap-2 overflow-x-auto pb-1 flex-1 scroll-smooth"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    role="list"
                    aria-label="Level tiers"
                >
                    {LEVEL_TIERS.map((tier) => (
                        <div key={tier.id} role="listitem">
                            <TierCard
                                tier={tier}
                                isSelected={selectedTier === tier.id}
                                onClick={() => onSelectTier(tier.id)}
                            />
                        </div>
                    ))}
                </div>

                {/* Right arrow */}
                <button
                    onClick={() => scroll(1)}
                    aria-label="Scroll right"
                    className="w-7 h-7 rounded-full bg-dark-700 border border-dark-600 flex items-center justify-center
                     text-gray-400 hover:text-white hover:bg-dark-600 transition-all flex-shrink-0"
                >
                    <FaChevronRight className="w-3 h-3" />
                </button>
            </div>
        </Card>
    );
};

export default LevelTiersCarousel;
