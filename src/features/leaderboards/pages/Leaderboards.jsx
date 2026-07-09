import LeaderboardFilters from '../components/LeaderboardFilters';
import TopThreePodium from '../components/TopThreePodium';
import LeaderboardTable from '../components/LeaderboardTable';
import YourRankPanel from '../components/YourRankPanel';

const Leaderboards = () => (
    <div className="max-w-[1600px]">
        {/* Two-column layout: main (left) + rank panel (right) */}
        <div className="flex gap-4 items-start">

            {/* ── Left column ── */}
            <div className="flex-1 min-w-0 space-y-4">

                {/* Filter bar */}
                <LeaderboardFilters />

                {/* Top 3 podium */}
                <TopThreePodium />

                {/* All learners table */}
                <LeaderboardTable />
            </div>

            {/* ── Right panel (fixed width) ── */}
            <div className="w-64 xl:w-72 flex-shrink-0">
                <YourRankPanel />
            </div>

        </div>
    </div>
);

export default Leaderboards;
