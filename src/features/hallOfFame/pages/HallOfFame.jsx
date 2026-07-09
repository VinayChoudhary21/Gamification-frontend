import HallOfFameHeroRow from '../components/HallOfFameHeroRow';
import LeaderboardTable from '../components/LeaderboardTable';
import HallOfFameCategories from '../components/HallOfFameCategories';
import RecentInducteesList from '../components/RecentInducteesList';
import YouCanBeNextBanner from '../components/YouCanBeNextBanner';

const HallOfFame = () => {
    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    👑
                    <span>Hall of Fame</span>
                </h1>
                <p className="text-xs text-gray-400 font-medium mt-1">
                    Celebrating the best learners and achievers in our community!
                </p>
            </div>

            {/* Top row banners and legends */}
            <HallOfFameHeroRow />

            {/* Middle Content grid (2 Columns) */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] 2xl:grid-cols-[1fr_400px] gap-4">
                {/* Left side Leaderboard */}
                <LeaderboardTable />

                {/* Right side category grids & Inductees */}
                <div className="space-y-4">
                    <HallOfFameCategories />
                    <RecentInducteesList />
                </div>
            </div>

            {/* Bottom you can be next banner */}
            <YouCanBeNextBanner />
        </div>
    );
};

export default HallOfFame;
export { HallOfFameHeroRow };
