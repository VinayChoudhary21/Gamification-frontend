import { useState } from 'react';
import RewardsHeroBanner from '../components/RewardsHeroBanner';
import RewardsProgressSidebar from '../components/RewardsProgressSidebar';
import RewardsCategoriesList from '../components/RewardsCategoriesList';
import ReferEarnCard from '../components/ReferEarnCard';
import RewardsCardsGrid from '../components/RewardsCardsGrid';
import WhyRedeemFooter from '../components/WhyRedeemFooter';

const Rewards = () => {
    const [category, setCategory] = useState('all');
    const [sort, setSort] = useState('popular');

    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    🎁
                    <span>Rewards</span>
                </h1>
                <p className="text-xs text-gray-400 font-medium mt-1">
                    Redeem your hard earned coins and unlock amazing rewards!
                </p>
            </div>

            {/* Top Banner and Sidebar Progress Row */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] 2xl:grid-cols-[1fr_400px] gap-4">
                <RewardsHeroBanner />
                <RewardsProgressSidebar />
            </div>

            {/* Main Content Area (Filters, refer and cards grid) */}
            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] 2xl:grid-cols-[260px_1fr] gap-4 items-start">
                {/* Left side filters */}
                <div className="space-y-4">
                    <RewardsCategoriesList
                        activeCategory={category}
                        onCategoryChange={setCategory}
                        activeSort={sort}
                        onSortChange={setSort}
                    />
                    <ReferEarnCard />
                </div>

                {/* Main store cards grid */}
                <RewardsCardsGrid selectedCategory={category} selectedSort={sort} />
            </div>

            {/* Footer advice and helps */}
            <WhyRedeemFooter />
        </div>
    );
};

export default Rewards;
