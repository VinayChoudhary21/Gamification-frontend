import AptitudeStatsRow from '../components/AptitudeStatsRow';
import PracticeTopicsGrid from '../components/PracticeTopicsGrid';
import FeaturedTestsGrid from '../components/FeaturedTestsGrid';
import RecentTestPerformance from '../components/RecentTestPerformance';
import AptitudeSidebarProgress from '../components/AptitudeSidebarProgress';
import AptitudeScoreTrend from '../components/AptitudeScoreTrend';
import AptitudeAchievementsList from '../components/AptitudeAchievementsList';
import TipsToImproveCard from '../components/TipsToImproveCard';

const AptitudeArena = () => {
    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight">Aptitude Arena</h1>
                    <p className="text-xs sm:text-sm text-gray-400">
                        Practice, improve and master aptitude skills to stay ahead of the competition.
                    </p>
                </div>
            </div>

            {/* Main Layout Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] 2xl:grid-cols-[1fr_360px] gap-4">
                {/* Left Column - Practice & Performance */}
                <div className="space-y-5 min-w-0">
                    {/* Stats Row */}
                    <AptitudeStatsRow />

                    {/* Practice by Topics */}
                    <PracticeTopicsGrid />

                    {/* Featured Tests */}
                    <FeaturedTestsGrid />

                    {/* Recent Performance Table */}
                    <RecentTestPerformance />
                </div>

                {/* Right Column - User Progress Sidebar */}
                <div className="space-y-4">
                    {/* Progress Gauge */}
                    <AptitudeSidebarProgress />

                    {/* Score Trend Area Chart */}
                    <AptitudeScoreTrend />

                    {/* Achievements */}
                    <AptitudeAchievementsList />

                    {/* Tips to Improve Card */}
                    <TipsToImproveCard />
                </div>
            </div>
        </div>
    );
};

export default AptitudeArena;
