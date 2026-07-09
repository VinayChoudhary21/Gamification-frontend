// ── Leaderboard Page Data ───────────────────────────────────

export const LEADERBOARD_FILTERS = {
    scope: { label: 'Scope', options: ['Global', 'National', 'Friends', 'College'] },
    timePeriod: { label: 'Time Period', options: ['This Month', 'This Week', 'All Time', 'Today'] },
    category: { label: 'Category', options: ['Overall', 'Coding Arena', 'SQL Arena', 'Brain Gym', 'Aptitude Arena'] },
    sortBy: { label: 'Sort By', options: ['XP Earned', 'Level', 'Badges', 'Streak'] },
};

export const TOP_3 = [
    {
        rank: 1,
        name: 'Ananya Verma',
        levelLabel: 'Pro Learner',
        level: 28,
        xp: '2,450,000 XP',
        podiumHeight: 'h-36',
        podiumColor: 'from-amber-400 to-yellow-500',
        ringColor: 'ring-amber-400',
        medal: '🥇',
        initials: 'AV',
        avatarGradient: 'from-pink-500 to-rose-600',
    },
    {
        rank: 2,
        name: 'Rahul Sharma',
        levelLabel: 'Pro Learner',
        level: 24,
        xp: '2,150,000 XP',
        podiumHeight: 'h-24',
        podiumColor: 'from-gray-400 to-gray-500',
        ringColor: 'ring-gray-400',
        medal: '🥈',
        initials: 'RS',
        avatarGradient: 'from-primary-500 to-purple-600',
        isYou: true,
    },
    {
        rank: 3,
        name: 'Sarthak Jain',
        levelLabel: 'Pro Learner',
        level: 23,
        xp: '1,980,000 XP',
        podiumHeight: 'h-20',
        podiumColor: 'from-amber-700 to-amber-800',
        ringColor: 'ring-amber-600',
        medal: '🥉',
        initials: 'SJ',
        avatarGradient: 'from-emerald-500 to-teal-600',
    },
];

export const ALL_LEARNERS = [
    { rank: 4, name: 'Priya Singh', level: 22, levelLabel: 'Advanced Learner', xp: '1,750,000 XP', country: '🇮🇳', countryName: 'India', change: 0 },
    { rank: 5, name: 'Arjun Mehta', level: 21, levelLabel: 'Advanced Learner', xp: '1,620,000 XP', country: '🇮🇳', countryName: 'India', change: +2 },
    { rank: 6, name: 'Neha Patel', level: 20, levelLabel: 'Advanced Learner', xp: '1,480,000 XP', country: '🇮🇳', countryName: 'India', change: +3 },
    { rank: 7, name: 'Aman Gupta', level: 20, levelLabel: 'Intermediate Learner', xp: '1,420,000 XP', country: '🇮🇳', countryName: 'India', change: -1 },
    { rank: 8, name: 'Ishita Reddy', level: 19, levelLabel: 'Intermediate Learner', xp: '1,310,000 XP', country: '🇮🇳', countryName: 'India', change: 0 },
    { rank: 9, name: 'Vikram Singh', level: 19, levelLabel: 'Intermediate Learner', xp: '1,250,000 XP', country: '🇮🇳', countryName: 'India', change: +1 },
    { rank: 10, name: 'Karan Malhotra', level: 18, levelLabel: 'Intermediate Learner', xp: '1,180,000 XP', country: '🇮🇳', countryName: 'India', change: -2 },
];

export const LEVEL_LABEL_COLORS = {
    'Advanced Learner': 'text-emerald-400 bg-emerald-500/15 border border-emerald-500/30',
    'Intermediate Learner': 'text-sky-400 bg-sky-500/15 border border-sky-500/30',
    'Pro Learner': 'text-primary-400 bg-primary-500/15 border border-primary-500/30',
    'Expert Learner': 'text-amber-400 bg-amber-500/15 border border-amber-500/30',
};

export const YOUR_RANK = {
    rank: 2,
    change: +1,
    xp: '2,150,000 XP',
    level: 24,
    levelLabel: 'Pro Learner',
    progress: 18450,
    max: 20000,
    nextLevel: 25,
};

export const LEADERBOARD_STATS = [
    { icon: '👥', value: '2.4M+', label: 'Total Learners' },
    { icon: '🌍', value: '120+', label: 'Countries' },
    { icon: '🏆', value: '18.6M+', label: 'Achievements' },
    { icon: '📈', value: '24.8M+', label: 'XP Earned' },
];

export const RISING_STARS = [
    { rank: 1, name: 'Megha Joshi', level: 15, xpGained: '+320,000 XP', initials: 'MJ', gradient: 'from-pink-500 to-rose-600' },
    { rank: 2, name: 'Rohit Kumar', level: 12, xpGained: '+280,000 XP', initials: 'RK', gradient: 'from-sky-500 to-blue-600' },
    { rank: 3, name: 'Aditya Raj', level: 10, xpGained: '+240,000 XP', initials: 'AR', gradient: 'from-emerald-500 to-teal-600' },
];
