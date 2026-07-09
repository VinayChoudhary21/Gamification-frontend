import Button from '../../../components/ui/Button/Button';
import DebugStatsRow from '../components/DebugStatsRow';
import DebugChallenges from '../components/DebugChallenges';
import DebugProgressPanel from '../components/DebugProgressPanel';
import DebugSubmissionsTable from '../components/DebugSubmissionsTable';
import TopDebugHeroes from '../components/TopDebugHeroes';
import DebugCategories from '../components/DebugCategories';
import DebugAchievements from '../components/DebugAchievements';
import DebugQuickAccess from '../components/DebugQuickAccess';
import { FaCode, FaCalendarAlt } from 'react-icons/fa';

const DebugHero = () => (
    <div className="space-y-5 max-w-[1600px]">

        {/* ── Page header ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
                <h1 className="text-lg font-extrabold text-white">Good Morning, Rahul! 👋</h1>
                <p className="text-sm text-gray-500 mt-0.5">
                    Find bugs, fix code and improve your debugging skills with real world challenges.
                </p>
            </div>
            <div className="flex items-center gap-3 flex-wrap">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-dark-800 border border-dark-700 rounded-xl text-xs text-gray-300">
                    <FaCalendarAlt className="w-3 h-3 text-primary-400" />
                    <span>Today, 07 May 2025</span>
                </div>
                <Button variant="primary" size="md" leftIcon={<FaCode className="w-3.5 h-3.5" />}>
                    Start Debugging
                </Button>
            </div>
        </div>

        {/* ── Row 1: 5 stat cards ── */}
        <DebugStatsRow />

        {/* ── Row 2: Debug Challenges (left) + Debug Progress (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-4">
            <DebugChallenges />
            <DebugProgressPanel />
        </div>

        {/* ── Row 3: Recent Submissions (left) + Top Heroes (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4">
            <DebugSubmissionsTable />
            <TopDebugHeroes />
        </div>

        {/* ── Row 4: Debug Categories (left) + Achievements (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-4">
            <DebugCategories />
            <DebugAchievements />
        </div>

        {/* ── Row 5: Quick Access bar ── */}
        <DebugQuickAccess />

    </div>
);

export default DebugHero;
