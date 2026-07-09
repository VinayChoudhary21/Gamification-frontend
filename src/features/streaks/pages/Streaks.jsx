import StreakStatsRow from '../components/StreakStatsRow';
import StreakCalendar from '../components/StreakCalendar';
import StreakMilestones from '../components/StreakMilestones';
import StreakStatsPanel from '../components/StreakStatsPanel';
import StreakHistoryChart from '../components/StreakHistoryChart';
import HowStreaksWork from '../components/HowStreaksWork';

const Streaks = () => (
    <div className="space-y-5 max-w-[1600px]">

        {/* ── Page header ── */}
        <div>
            <h1 className="text-lg font-extrabold text-white">Your Streak Overview</h1>
            <p className="text-sm text-gray-500 mt-0.5">
                Consistency today, success tomorrow! Keep your streak alive.
            </p>
        </div>

        {/* ── Row 1: Stat cards + Next Reward ── */}
        <StreakStatsRow />

        {/* ── Row 2: Calendar (left) | Milestones + Stats (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px_240px] gap-4">
            <StreakCalendar />
            <StreakMilestones />
            <StreakStatsPanel />
        </div>

        {/* ── Row 3: History chart (left) | How it Works (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-4">
            <StreakHistoryChart />
            <HowStreaksWork />
        </div>

    </div>
);

export default Streaks;
