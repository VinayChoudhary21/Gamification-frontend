// ── Streaks Page Data ───────────────────────────────────────

export const STREAK_STATS = {
    current: { value: 21, unit: 'days', label: 'Current Streak', sublabel: "You're on fire! 🔥", icon: '🔥', gradient: 'from-orange-500 to-red-500' },
    best: { value: 45, unit: 'days', label: 'Best Streak', sublabel: 'Your personal best', icon: '🏆', gradient: 'from-amber-500 to-yellow-500' },
    success: { value: '95%', unit: '', label: 'Streak Success', sublabel: '+12% from last 30 days', icon: '📅', gradient: 'from-primary-500 to-purple-600', positive: true },
    points: { value: 210, unit: '', label: 'Streak Points', sublabel: 'Keep going to earn more!', icon: '⭐', gradient: 'from-emerald-500 to-teal-600' },
};

export const NEXT_REWARD = {
    target: 25,
    current: 21,
    title: '25 Day Streak',
    rewards: ['Exclusive Badge', '+500 Coins'],
    icon: '🎁',
};

// May 2025 calendar — starts on Thursday (offset = 3 for Mon-based grid)
export const CALENDAR = {
    month: 'May 2025',
    startOffset: 3, // Thursday = index 3 in Mon=0 grid
    days: Array.from({ length: 31 }, (_, i) => {
        const day = i + 1;
        const type =
            day === 22 ? 'today' :
                day <= 21 ? 'active' :
                    day <= 25 ? 'future' :
                        'future';
        // A few "missed" days for realism
        const missed = [6, 7].includes(day);
        return { day, type: missed ? 'missed' : type };
    }),
};

export const MILESTONES = [
    { days: 7, label: '7 Day Streak', sublabel: 'Keep it up!', status: 'completed', gradient: 'from-amber-500 to-orange-600' },
    { days: 14, label: '14 Day Streak', sublabel: "You're doing great!", status: 'completed', gradient: 'from-primary-500 to-purple-600' },
    { days: 30, label: '30 Day Streak', sublabel: 'Consistency King!', status: 'locked', gradient: 'from-dark-600 to-dark-700' },
    { days: 60, label: '60 Day Streak', sublabel: 'Unstoppable!', status: 'locked', gradient: 'from-dark-600 to-dark-700' },
    { days: 100, label: '100 Day Streak', sublabel: 'Legendary!', status: 'locked', gradient: 'from-dark-600 to-dark-700' },
];

export const STREAK_DETAIL_STATS = [
    { icon: '🏆', label: 'Longest Streak', value: '45 Days', color: 'text-amber-400' },
    { icon: '📅', label: 'Total Active Days', value: '78 Days', color: 'text-primary-400' },
    { icon: '❌', label: 'Missed Days', value: '5 Days', color: 'text-red-400' },
    { icon: '✅', label: 'Current Week', value: '7/7 Days', color: 'text-emerald-400', sublabel: 'Perfect!' },
];

// Bar chart — last 30 days of streak activity (days active)
export const STREAK_HISTORY = [
    { date: '23 Apr', value: 1 },
    { date: '24 Apr', value: 1 },
    { date: '25 Apr', value: 1 },
    { date: '26 Apr', value: 1 },
    { date: '27 Apr', value: 0 },
    { date: '28 Apr', value: 0 },
    { date: '29 Apr', value: 1 },
    { date: '30 Apr', value: 1 },
    { date: '01 May', value: 1 },
    { date: '02 May', value: 1 },
    { date: '03 May', value: 1 },
    { date: '04 May', value: 1 },
    { date: '05 May', value: 1 },
    { date: '06 May', value: 0 },
    { date: '07 May', value: 1 },
    { date: '08 May', value: 1 },
    { date: '09 May', value: 1 },
    { date: '10 May', value: 1 },
    { date: '11 May', value: 1 },
    { date: '12 May', value: 1 },
    { date: '13 May', value: 1 },
    { date: '14 May', value: 1 },
    { date: '15 May', value: 1 },
    { date: '16 May', value: 1 },
    { date: '17 May', value: 1 },
    { date: '18 May', value: 1 },
    { date: '19 May', value: 1 },
    { date: '20 May', value: 1 },
    { date: '21 May', value: 1 },
    { date: '22 May', value: 1 },
];

// Map value → bar height for chart rendering
export const HISTORY_HEIGHTS = [14, 21, 7, 21, 14, 21, 14, 21, 14, 21, 7, 21, 14, 21, 14, 21, 14, 21, 7, 21, 14, 21, 14, 21, 14, 21, 7, 21, 14, 21];

export const HOW_STREAKS_WORK = [
    {
        id: 1,
        icon: '📅',
        iconBg: 'from-primary-500 to-purple-600',
        title: '1. Be Active Daily',
        desc: 'Complete at least one mission or activity daily to keep your streak going.',
    },
    {
        id: 2,
        icon: '📋',
        iconBg: 'from-sky-500 to-blue-600',
        title: "2. Don't Miss a Day",
        desc: 'Missing a day will reset your streak. Stay consistent!',
    },
    {
        id: 3,
        icon: '🪙',
        iconBg: 'from-amber-500 to-orange-600',
        title: '3. Earn Rewards',
        desc: 'The longer your streak, the better the rewards you unlock.',
    },
    {
        id: 4,
        icon: '🔥',
        iconBg: 'from-rose-500 to-pink-600',
        title: '4. Build the Habit',
        desc: 'Streaks help you build consistency and achieve your learning goals.',
    },
];

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
