import Button from '../../../components/ui/Button/Button';
import MissionStatsRow from '../components/MissionStatsRow';
import DailyQuests from '../components/DailyQuests';
import QuestProgressPanel from '../components/QuestProgressPanel';
import ActiveMissions from '../components/ActiveMissions';
import UpcomingRewards from '../components/UpcomingRewards';
import { FaQuestionCircle } from 'react-icons/fa';

const Missions = () => (
    <div className="space-y-5 max-w-[1600px]">

        {/* ── Page header ── */}
        <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
                <h1 className="text-lg font-extrabold text-white">Your Mission Overview</h1>
                <p className="text-sm text-gray-500 mt-0.5">
                    Complete missions, earn XP, coins and unlock exclusive rewards.
                </p>
            </div>
            <Button variant="secondary" size="sm" leftIcon={<FaQuestionCircle className="w-3.5 h-3.5" />}>
                How it Works
            </Button>
        </div>

        {/* ── Row 1: Stats + Streak ── */}
        <MissionStatsRow />

        {/* ── Row 2: Daily Quests (left) + Quest Progress (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_280px] gap-4">
            <DailyQuests />
            <QuestProgressPanel />
        </div>

        {/* ── Row 3: Active Missions (left) + Upcoming Rewards (right) ── */}
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_320px] gap-4">
            <ActiveMissions />
            <UpcomingRewards />
        </div>

    </div>
);

export default Missions;
