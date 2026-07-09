// ── Coins Wallet Page Data ─────────────────────────────────

export const WALLET_STATS = {
    totalBalance: { value: '7,840', label: 'Available Coins', change: '+12% from last week', icon: 'coins', gradient: 'from-amber-500 to-orange-500' },
    earned: { value: '+1,250', label: 'This Week', link: 'View Details', icon: 'up', gradient: 'from-emerald-500 to-teal-600' },
    spent: { value: '-380', label: 'This Week', link: 'View Details', icon: 'down', gradient: 'from-red-500 to-rose-600' },
    lifetimeEarned: { value: '12,680', label: 'All Time', link: 'View Details', icon: 'lifetime', gradient: 'from-violet-500 to-purple-600' },
    nextReward: { value: '2,160', label: 'Coins to go', link: 'View Rewards', icon: 'gift', gradient: 'from-amber-400 to-yellow-500' },
};

export const HOW_TO_EARN = [
    { id: 1, icon: '🎯', iconBg: 'from-primary-500 to-purple-600', title: 'Complete Daily Missions', desc: 'Complete all daily missions', reward: '+50 to 200' },
    { id: 2, icon: '💻', iconBg: 'from-emerald-500 to-teal-600', title: 'Solve Coding Problems', desc: 'Solve problems in Coding Arena', reward: '+20 to 150' },
    { id: 3, icon: '📺', iconBg: 'from-sky-500 to-blue-600', title: 'Attend Live Classes', desc: 'Attend and participate in live classes', reward: '+30' },
    { id: 4, icon: '📝', iconBg: 'from-violet-500 to-purple-600', title: 'Submit Assignments', desc: 'Submit assignments on time', reward: '+40' },
    { id: 5, icon: '🔥', iconBg: 'from-orange-500 to-red-600', title: 'Maintain Streaks', desc: 'Maintain your learning streak', reward: '+10 to 100' },
];

export const QUICK_ACTIONS = [
    { id: 1, icon: '🪙', iconBg: 'from-amber-500 to-orange-600', title: 'Buy Coins', desc: 'Purchase coins to unlock rewards', to: '/buy-coins' },
    { id: 2, icon: '🎁', iconBg: 'from-rose-500 to-pink-600', title: 'Gift Coins', desc: 'Send coins to your friends', to: '/gift-coins' },
    { id: 3, icon: '🏆', iconBg: 'from-violet-500 to-purple-600', title: 'Redeem Rewards', desc: 'Use coins to get exciting rewards', to: '/rewards' },
    { id: 4, icon: '📋', iconBg: 'from-sky-500 to-blue-600', title: 'Transaction History', desc: 'View all your coin transactions', to: '#transactions' },
];

export const FEATURED_REWARDS = [
    { id: 1, icon: '🛍️', iconBg: 'from-dark-600 to-dark-700', title: 'Amazon Gift Card ₹100', desc: 'Get Amazon Gift Card worth ₹100', cost: 5000, available: true },
    { id: 2, icon: '🎓', iconBg: 'from-amber-500 to-orange-600', title: 'Premium Course Access', desc: 'Access premium courses for 1 month', cost: 3000, available: true },
    { id: 3, icon: '🛡️', iconBg: 'from-primary-500 to-purple-600', title: 'Exclusive Badge', desc: 'Unlock an exclusive profile badge', cost: 1500, available: true },
    { id: 4, icon: '💎', iconBg: 'from-sky-500 to-blue-600', title: 'Gems Pack (500 Gems)', desc: 'Get 500 Gems for your profile', cost: 1200, available: true },
    { id: 5, icon: '📊', iconBg: 'from-emerald-500 to-teal-600', title: 'Leaderboard Boost', desc: 'Boost your leaderboard ranking', cost: 800, available: true },
];

export const TRANSACTION_FILTER_OPTIONS = [
    'All Transactions',
    'Earned',
    'Spent',
    'Redeemed',
];

export const TRANSACTIONS = [
    { id: 1, datetime: '07 May 2025, 10:30 AM', type: 'Earned', description: 'Completed Daily Missions', coins: +120, balance: 7840, status: 'Completed' },
    { id: 2, datetime: '07 May 2025, 09:15 AM', type: 'Earned', description: 'Solved 5 Coding Problems', coins: +150, balance: 7720, status: 'Completed' },
    { id: 3, datetime: '07 May 2025, 08:45 AM', type: 'Spent', description: 'Redeemed Amazon Gift Card ₹100', coins: -5000, balance: 7570, status: 'Completed' },
    { id: 4, datetime: '06 May 2025, 07:30 PM', type: 'Earned', description: 'Attended Live Class', coins: +30, balance: 12570, status: 'Completed' },
    { id: 5, datetime: '06 May 2025, 06:20 PM', type: 'Earned', description: 'Submitted Assignment', coins: +40, balance: 12540, status: 'Completed' },
    { id: 6, datetime: '06 May 2025, 05:00 PM', type: 'Earned', description: 'Maintained 7-Day Streak', coins: +100, balance: 12500, status: 'Completed' },
    { id: 7, datetime: '05 May 2025, 03:30 PM', type: 'Spent', description: 'Redeemed Premium Course Access', coins: -3000, balance: 12400, status: 'Completed' },
    { id: 8, datetime: '05 May 2025, 11:00 AM', type: 'Earned', description: 'Completed Brain Gym Workout', coins: +80, balance: 15400, status: 'Completed' },
    { id: 9, datetime: '05 May 2025, 09:00 AM', type: 'Earned', description: 'Daily Login Bonus', coins: +20, balance: 15320, status: 'Completed' },
    { id: 10, datetime: '04 May 2025, 08:00 PM', type: 'Spent', description: 'Redeemed Gems Pack (500 Gems)', coins: -1200, balance: 15300, status: 'Completed' },
    { id: 11, datetime: '04 May 2025, 02:00 PM', type: 'Earned', description: 'Weekly Quiz Bonus', coins: +250, balance: 16500, status: 'Completed' },
    { id: 12, datetime: '04 May 2025, 10:00 AM', type: 'Earned', description: 'Solved SQL Challenge', coins: +60, balance: 16250, status: 'Completed' },
    { id: 13, datetime: '03 May 2025, 07:00 PM', type: 'Earned', description: 'Completed Daily Missions', coins: +150, balance: 16190, status: 'Completed' },
    { id: 14, datetime: '03 May 2025, 01:00 PM', type: 'Spent', description: 'Redeemed Exclusive Badge', coins: -1500, balance: 16040, status: 'Completed' },
    { id: 15, datetime: '03 May 2025, 09:00 AM', type: 'Earned', description: 'Participated in Live Session', coins: +30, balance: 17540, status: 'Completed' },
    ...Array.from({ length: 20 }, (_, i) => ({
        id: 16 + i,
        datetime: `0${Math.max(1, Math.ceil((i + 1) / 4))} May 2025, ${8 + (i % 6)}:00 AM`,
        type: i % 3 === 0 ? 'Spent' : 'Earned',
        description: ['Completed Daily Missions', 'Solved Coding Problems', 'Attended Live Class', 'Submitted Assignment', 'Daily Login Bonus'][i % 5],
        coins: i % 3 === 0 ? -(Math.floor(Math.random() * 500) + 100) : (Math.floor(Math.random() * 150) + 20),
        balance: 17000 - i * 200,
        status: 'Completed',
    })),
];
