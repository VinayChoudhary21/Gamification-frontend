import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../features/dashboard/pages/Dashboard';
import SkillProgressPage from '../features/dashboard/pages/SkillProgressPage';
import DailyMissionsPage from '../features/missions/pages/DailyMissionsPage';
import AllAchievementsPage from '../features/dashboard/pages/AllAchievementsPage';
import XPLevel from '../features/xpLevel/pages/XPLevel';
import CoinsWallet from '../features/coinsWallet/pages/CoinsWallet';
import Badges from '../features/badges/pages/Badges';
import Missions from '../features/missions/pages/Missions';
import Leaderboards from '../features/leaderboards/pages/Leaderboards';
import Streaks from '../features/streaks/pages/Streaks';
import BrainGym from '../features/brainGym/pages/BrainGym';
import AptitudeArena from '../features/aptitudeArena/pages/AptitudeArena';
import CodingArena from '../features/codingArena/pages/CodingArena';
import ResumeBuilder from '../features/resumeBuilder/pages/ResumeBuilder';
import Placements from '../features/placements/pages/Placements';
import Rewards from '../features/rewards/pages/Rewards';
import HallOfFame from '../features/hallOfFame/pages/HallOfFame';
import Reports from '../features/reports/pages/Reports';
import Settings from '../features/settings/pages/Settings';
import SQLArena from '../features/sqlArena/pages/SQLArena';
import DebugHero from '../features/debugHero/pages/DebugHero';
import AICoach from '../features/aiCoach/pages/AICoach';
import MockInterviews from '../features/mockInterviews/pages/MockInterviews';

// Placeholder pages for other routes
const PlaceholderPage = ({ title }) => (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-6xl mb-4">🚧</div>
        <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
        <p className="text-gray-400">This page is under construction</p>
    </div>
);

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="skills" element={<SkillProgressPage />} />
                <Route path="daily-missions" element={<DailyMissionsPage />} />
                <Route path="achievements" element={<AllAchievementsPage />} />

                {/* Main */}
                <Route path="xp-level" element={<XPLevel />} />
                <Route path="coins-wallet" element={<CoinsWallet />} />
                <Route path="badges" element={<Badges />} />
                <Route path="missions" element={<Missions />} />
                <Route path="leaderboards" element={<Leaderboards />} />
                <Route path="streaks" element={<Streaks />} />
                <Route path="rewards" element={<Rewards />} />
                <Route path="hall-of-fame" element={<HallOfFame />} />

                {/* Learning Arena */}
                <Route path="brain-gym" element={<BrainGym />} />
                <Route path="coding-arena" element={<CodingArena />} />
                <Route path="sql-arena" element={<SQLArena />} />
                <Route path="aptitude-arena" element={<AptitudeArena />} />
                <Route path="debug-hero" element={<DebugHero />} />
                <Route path="ai-coach" element={<AICoach />} />

                {/* Career */}
                <Route path="mock-interviews" element={<MockInterviews />} />
                <Route path="resume-builder" element={<ResumeBuilder />} />
                <Route path="placements" element={<Placements />} />

                {/* More */}
                <Route path="reports" element={<Reports />} />
                <Route path="settings" element={<Settings />} />

                {/* 404 */}
                <Route path="*" element={<PlaceholderPage title="404 - Page Not Found" />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
