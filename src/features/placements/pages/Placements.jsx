import PlacementsStatsRow from '../components/PlacementsStatsRow';
import PlacementCharts from '../components/PlacementCharts';
import LatestJobOpportunities from '../components/LatestJobOpportunities';
import PlacementDrives from '../components/PlacementDrives';
import UpcomingInterviewsList from '../components/UpcomingInterviewsList';
import TopRecruitingCompanies from '../components/TopRecruitingCompanies';
import PlacementTipsList from '../components/PlacementTipsList';
import Button from '../../../components/ui/Button/Button';
import { FaBriefcase, FaMap, FaSearch } from 'react-icons/fa';

const Placements = () => {
    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center gap-2">
                        <FaBriefcase className="w-6 h-6 text-primary-400" />
                        <span>Placements</span>
                    </h1>
                    <div className="mt-1">
                        <h2 className="text-sm font-bold text-white">Good Morning, Rahul! 👋</h2>
                        <p className="text-xs text-gray-400">
                            Track your placement journey, apply for jobs and achieve your dream career.
                        </p>
                    </div>
                </div>

                {/* Header CTA Buttons */}
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={<FaMap className="w-3.5 h-3.5" />}
                        className="flex-1 md:flex-none font-semibold text-xs py-2"
                    >
                        Placement Roadmap
                    </Button>
                    <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<FaSearch className="w-3 h-3" />}
                        className="flex-1 md:flex-none font-bold text-xs py-2 shadow-md shadow-primary-500/25"
                    >
                        Browse Opportunities
                    </Button>
                </div>
            </div>

            {/* Placements Top Stats Row */}
            <PlacementsStatsRow />

            {/* Main Content Layout Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_360px] 2xl:grid-cols-[1fr_400px] gap-4">
                {/* Left Column - Main Details */}
                <div className="space-y-4 min-w-0">
                    {/* Progress Donuts */}
                    <PlacementCharts />

                    {/* Latest Jobs Table */}
                    <LatestJobOpportunities />

                    {/* Drives & Announcements */}
                    <PlacementDrives />
                </div>

                {/* Right Column - Sidebar */}
                <div className="space-y-4">
                    {/* Upcoming Interviews Schedule */}
                    <UpcomingInterviewsList />

                    {/* Recruiting Partners Slider */}
                    <TopRecruitingCompanies />

                    {/* Placement Career Tips Checklist */}
                    <PlacementTipsList />
                </div>
            </div>
        </div>
    );
};

export default Placements;
