import SQLStatsRow from '../components/SQLStatsRow';
import PracticeSQL from '../components/PracticeSQL';
import SQLProgressPanel from '../components/SQLProgressPanel';
import PracticeByTopic from '../components/PracticeByTopic';
import UpcomingChallenges from '../components/UpcomingChallenges';
import RecentSubmissions from '../components/RecentSubmissions';
import SQLAchievements from '../components/SQLAchievements';
import SQLConceptExplorer from '../components/SQLConceptExplorer';

const SQLArena = () => (
    <div className="space-y-5 max-w-[1600px]">

        {/* ── Page header ── */}
        <div>
            <h1 className="text-lg font-extrabold text-white">SQL Arena</h1>
            <p className="text-sm text-gray-500 mt-0.5">
                Sharpen your SQL skills with real-world queries and challenges.
            </p>
        </div>

        {/* ── Row 1: 5 stat cards ── */}
        <SQLStatsRow />

        {/* ── Row 2: Practice SQL (left) + SQL Progress (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4">
            <PracticeSQL />
            <SQLProgressPanel />
        </div>

        {/* ── Row 3: Practice by Topic (left) + Upcoming Challenges (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4">
            <PracticeByTopic />
            <UpcomingChallenges />
        </div>

        {/* ── Row 4: Recent Submissions (left) + Achievements (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_340px] gap-4">
            <RecentSubmissions />
            <SQLAchievements />
        </div>

        {/* ── Row 5: Concept Explorer ── */}
        <SQLConceptExplorer />

    </div>
);

export default SQLArena;
