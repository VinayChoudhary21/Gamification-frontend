import { createContext, useContext, useState } from 'react';
import StatsRow from '../components/StatsRow';
import SkillProgress from '../components/SkillProgress';
import TodaysChallenges from '../components/TodaysChallenges';
import DailyMissions from '../components/DailyMissions';
import BadgesShowcase from '../components/BadgesShowcase';
import XPTrendChart from '../components/XPTrendChart';
import XPDistribution from '../components/XPDistribution';
import StreakCalendar from '../components/StreakCalendar';
import GlobalLeaderboard from '../components/GlobalLeaderboard';
import RecentAchievements from '../components/RecentAchievements';
import UpcomingRewards from '../components/UpcomingRewards';
import AICoachCard from '../components/AICoachCard';
import QuickAccess from '../components/QuickAccess';

// New Modal imports
import BadgeModal from '../components/BadgeModal';
import BadgeUnlockCelebration from '../components/BadgeUnlockCelebration';

// Predefined mock data
import {
    BADGES as INITIAL_BADGES,
    STATS as INITIAL_STATS,
    RECENT_ACHIEVEMENTS as INITIAL_ACHIEVEMENTS,
} from '../services/dashboardData';

// Dashboard Shared Context
export const DashboardContext = createContext();
export const useDashboard = () => useContext(DashboardContext);

const Dashboard = () => {
    // Shared state
    const [stats, setStats] = useState(INITIAL_STATS);
    const [badges, setBadges] = useState(INITIAL_BADGES);
    const [achievements, setAchievements] = useState(INITIAL_ACHIEVEMENTS);

    // Modal / overlay states
    const [activeBadge, setActiveBadge] = useState(null);
    const [celebratingBadge, setCelebratingBadge] = useState(null);

    // Unlock a badge by ID and launch celebration overlay
    const unlockBadge = (badgeId) => {
        const badgeIndex = badges.findIndex((b) => b.id === badgeId);
        if (badgeIndex === -1 || badges[badgeIndex].status === 'earned') return;

        const updatedBadges = [...badges];
        const updatedBadge = {
            ...updatedBadges[badgeIndex],
            status: 'earned',
            date: new Date().toLocaleDateString('en-GB', {
                day: '2-digit',
                month: 'short',
                year: 'numeric',
            }),
            progressCurrent: updatedBadges[badgeIndex].progressMax,
        };
        updatedBadges[badgeIndex] = updatedBadge;
        setBadges(updatedBadges);
        setCelebratingBadge(updatedBadge);
        setActiveBadge(null); // close detail modal if open
    };

    // Callback when user claims rewards from celebration modal
    const claimBadgeRewards = () => {
        if (!celebratingBadge) return;

        const { xp, coins } = celebratingBadge;

        setStats((prev) => {
            // Parse and increment XP
            const currentXP = prev.totalXP.current + xp;
            // Parse current coins (e.g. "7,840" -> 7840)
            const currentCoins = parseInt(prev.coinsBalance.value.replace(/,/g, ''), 10) + coins;
            // Increment badges count
            const currentBadges = prev.badgesEarned.value + 1;

            return {
                ...prev,
                totalXP: {
                    ...prev.totalXP,
                    current: currentXP,
                    value: currentXP.toLocaleString(),
                },
                coinsBalance: {
                    ...prev.coinsBalance,
                    value: currentCoins.toLocaleString(),
                },
                badgesEarned: {
                    ...prev.badgesEarned,
                    value: currentBadges,
                },
            };
        });

        // Prepend new achievement row
        setAchievements((prev) => [
            {
                id: Date.now(),
                title: `Earned "${celebratingBadge.name}" Badge`,
                time: 'Just now',
                xp: `+${xp} XP`,
                color: 'from-amber-500 to-orange-600',
                icon: '🏅',
            },
            ...prev,
        ]);

        setCelebratingBadge(null);
    };

    // Helper to simulate completing requirements to unlock a badge
    const simulateUnlockNextLocked = () => {
        const nextLocked = badges.find((b) => b.status === 'locked');
        if (nextLocked) {
            unlockBadge(nextLocked.id);
        } else {
            alert('All available badges have already been unlocked!');
        }
    };

    return (
        <DashboardContext.Provider
            value={{
                stats,
                badges,
                achievements,
                onBadgeClick: setActiveBadge,
                unlockBadge,
                simulateUnlockNextLocked,
            }}
        >
            <div className="space-y-2 max-w-[1600px] mx-auto p-1">
                
                {/* Row 1: Stats row (full width) */}
                <StatsRow />

                {/* Row 2: Skill Progress + Today's Challenges + Daily Missions */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2 items-stretch">
                    <div className="lg:col-span-3 min-w-0 flex">
                        <SkillProgress />
                    </div>
                    <div className="lg:col-span-5 min-w-0 flex">
                        <TodaysChallenges />
                    </div>
                    <div className="lg:col-span-4 min-w-0 flex">
                        <DailyMissions />
                    </div>
                </div>

                {/* Row 3: Badges Showcase + XP Trend + XP Distribution + Streak Calendar */}
                <div 
                    className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-[10px] items-stretch w-full max-w-[1612px] mx-auto"
                    style={{ minHeight: '290px', opacity: 1, transform: 'rotate(0deg)' }}
                >
                    <div className="flex flex-col h-full">
                        <BadgesShowcase />
                    </div>
                    <div className="flex flex-col h-full">
                        <XPTrendChart />
                    </div>
                    <div className="flex flex-col h-full">
                        <XPDistribution />
                    </div>
                    <div className="flex flex-col h-full">
                        <StreakCalendar />
                    </div>
                </div>

                {/* ── Row 3: Leaderboard + Achievements + Rewards + AI Coach ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
                    <GlobalLeaderboard />
                    <RecentAchievements />
                    <UpcomingRewards />
                    <AICoachCard />
                </div>

                {/* ── Row 4: Quick Access ── */}
                <QuickAccess />

            </div>

            {/* ── Detailed view modal ── */}
            {activeBadge && (
                <BadgeModal badge={activeBadge} onClose={() => setActiveBadge(null)} />
            )}

            {/* ── Celebration / Confetti overlay ── */}
            {celebratingBadge && (
                <BadgeUnlockCelebration
                    badge={celebratingBadge}
                    onClaim={claimBadgeRewards}
                />
            )}
        </DashboardContext.Provider>
    );
};

export default Dashboard;
