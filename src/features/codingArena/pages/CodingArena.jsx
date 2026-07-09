import CodingStatsRow from '../components/CodingStatsRow';
import ContestBanner from '../components/ContestBanner';
import CodingProgressDonut from '../components/CodingProgressDonut';
import PracticeCategories from '../components/PracticeCategories';
import RecentSubmissionsTable from '../components/RecentSubmissionsTable';
import PopularLanguagesBar from '../components/PopularLanguagesBar';
import UpcomingContestsList from '../components/UpcomingContestsList';
import RecentCodingAchievements from '../components/RecentCodingAchievements';

const CodingArena = () => {
    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight">Welcome to Coding Arena</h1>
                    <p className="text-xs sm:text-sm text-gray-400">
                        Practice coding, participate in contests and improve your problem-solving skills.
                    </p>
                </div>
            </div>

            {/* Main Layout Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] 2xl:grid-cols-[1fr_360px] gap-4">
                {/* Left Column - Main Arena Components */}
                <div className="space-y-5 min-w-0">
                    {/* Stats Row */}
                    <CodingStatsRow />

                    {/* Weekly Contest Live Banner & Coding Progress */}
                    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] xl:grid-cols-[2.2fr_1fr] gap-4">
                        <ContestBanner />
                        <CodingProgressDonut />
                    </div>

                    {/* Practice by Category */}
                    <PracticeCategories />

                    {/* Recent Submissions */}
                    <RecentSubmissionsTable />

                    {/* Popular Languages Distribution */}
                    <PopularLanguagesBar />
                </div>

                {/* Right Column - Upcoming Contests & Milestones Sidebar */}
                <div className="space-y-4">
                    {/* Upcoming Contests */}
                    <UpcomingContestsList />

                    {/* Achievements Showcase */}
                    <RecentCodingAchievements />
                </div>
            </div>
        </div>
    );
};

export default CodingArena;
