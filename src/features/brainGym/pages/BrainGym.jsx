import { FaPlayCircle } from 'react-icons/fa';
import Button from '../../../components/ui/Button/Button';
import BrainGymStatsRow from '../components/BrainGymStatsRow';
import DailyWorkoutBanner from '../components/DailyWorkoutBanner';
import ChooseWorkoutGrid from '../components/ChooseWorkoutGrid';
import RecentWorkoutsTable from '../components/RecentWorkoutsTable';
import BrainGymProgressCard from '../components/BrainGymProgressCard';
import RecentAchievementsList from '../components/RecentAchievementsList';

const BrainGym = () => {
    return (
        <div className="space-y-4 max-w-[1600px] animate-fadeIn">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight">Brain Gym</h1>
                    <p className="text-xs sm:text-sm text-gray-400">
                        Exercise your mind with daily challenges and improve your problem-solving skills.
                    </p>
                </div>
                <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<FaPlayCircle className="w-3.5 h-3.5" />}
                    onClick={() => {}}
                    className="flex-shrink-0"
                >
                    How It Works
                </Button>
            </div>

            {/* Main Layout Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] 2xl:grid-cols-[1fr_360px] gap-4">
                {/* Left Column - Core Exercises */}
                <div className="space-y-5 min-w-0">
                    {/* 5 Stats Row */}
                    <BrainGymStatsRow />

                    {/* Today's Workout Banner */}
                    <DailyWorkoutBanner />

                    {/* Choose Workout Section */}
                    <ChooseWorkoutGrid />

                    {/* Recent Workouts Log Table */}
                    <RecentWorkoutsTable />
                </div>

                {/* Right Column - User Progress Sidebar */}
                <div className="space-y-4">
                    {/* User Progress Gauge Card */}
                    <BrainGymProgressCard />

                    {/* Recent Achievements Panel */}
                    <RecentAchievementsList />
                </div>
            </div>
        </div>
    );
};

export default BrainGym;
