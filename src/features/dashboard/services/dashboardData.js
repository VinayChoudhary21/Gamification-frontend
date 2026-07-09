// Mock data for the Smart Education Dashboard

export const STATS = {
    totalXP: { value: '18,450', change: '+12%', label: 'All Time Experience', max: 20000, current: 18450 },
    currentLevel: { value: 24, label: 'Pro Learner', progress: 18450, max: 20000, xpToNext: 1550 },
    coinsBalance: { value: '7,840', change: '+8%', label: 'Total Coins' },
    badgesEarned: { value: 32, label: 'Keep going!' },
    globalRank: { value: '#128', change: '+26', label: 'Among 5,642 Learners' },
};

export const SKILL_PROGRESS = [
    { id: 1, name: 'Coding Arena', percent: 92, color: 'primary', icon: 'code' },
    { id: 2, name: 'SQL Arena', percent: 78, color: 'info', icon: 'database' },
    { id: 3, name: 'Brain Gym', percent: 85, color: 'success', icon: 'brain' },
    { id: 4, name: 'Aptitude Arena', percent: 73, color: 'warning', icon: 'lightbulb' },
    { id: 5, name: 'Debug Hero', percent: 68, color: 'danger', icon: 'bug' },
];

export const TODAYS_CHALLENGES = [
    {
        id: 1,
        name: 'Coding',
        subtitle: 'Solve 5 Problems',
        icon: 'code',
        color: 'from-primary-500 to-purple-600',
        done: 3,
        total: 5,
        completed: false,
    },
    {
        id: 2,
        name: 'SQL',
        subtitle: 'Practice JOINs',
        icon: 'database',
        color: 'from-sky-500 to-blue-600',
        done: 2,
        total: 5,
        completed: false,
    },
    {
        id: 3,
        name: 'Brain Gym',
        subtitle: 'Workout',
        icon: 'brain',
        color: 'from-pink-500 to-rose-600',
        done: 1,
        total: 1,
        completed: true,
    },
    {
        id: 4,
        name: 'Debug Hero',
        subtitle: 'Fix 2 Bugs',
        icon: 'bug',
        color: 'from-orange-500 to-red-600',
        done: 1,
        total: 2,
        completed: false,
    },
    {
        id: 5,
        name: 'Aptitude',
        subtitle: 'Attempt Test',
        icon: 'lightbulb',
        color: 'from-amber-500 to-orange-600',
        done: 0,
        total: 1,
        completed: false,
    },
];

export const DAILY_MISSIONS = [
    {
        id: 1,
        name: 'Solve 5 Coding Problems',
        xp: '+100 XP',
        coins: '+30',
        done: 3,
        total: 5,
        color: 'text-primary-400',
    },
    {
        id: 2,
        name: 'Practice SQL for 20 Minutes',
        xp: '+60 XP',
        coins: '+25',
        done: 13,
        total: 30,
        color: 'text-sky-400',
    },
    {
        id: 3,
        name: 'Complete Brain Gym Workout',
        xp: '+80 XP',
        coins: '+20',
        done: 1,
        total: 1,
        color: 'text-pink-400',
    },
    {
        id: 4,
        name: 'Debug 2 Programs',
        xp: '+100 XP',
        coins: '+30',
        done: 1,
        total: 2,
        color: 'text-orange-400',
    },
    {
        id: 5,
        name: 'Attempt Aptitude Test',
        xp: '+70 XP',
        coins: '+20',
        done: 8,
        total: 11,
        color: 'text-amber-400',
    },
];

export const BADGES = [
    {
        id: 1,
        name: 'Code Master',
        date: '05 May 2025',
        status: 'earned',
        level: 'Gold',
        category: 'Coding',
        xp: 250,
        coins: 100,
        progressCurrent: 50,
        progressMax: 50,
        condition: 'Solve 50 coding problems in the Coding Arena',
        desc: 'Master of algorithms. Demonstrates deep understanding of complex data structures and problem-solving techniques.'
    },
    {
        id: 2,
        name: 'Problem Solver',
        date: '03 May 2025',
        status: 'earned',
        level: 'Silver',
        category: 'Achievement',
        xp: 150,
        coins: 50,
        progressCurrent: 10,
        progressMax: 10,
        condition: 'Solve 10 programming challenges',
        desc: 'A reliable problem solver. Showing consistency in translating logical requirements into functional software solutions.'
    },
    {
        id: 3,
        name: 'SQL Expert',
        date: '29 Apr 2025',
        status: 'earned',
        level: 'Gold',
        category: 'SQL',
        xp: 200,
        coins: 80,
        progressCurrent: 30,
        progressMax: 30,
        condition: 'Solve 30 advanced SQL queries and Joins',
        desc: 'Data extraction virtuoso. Possesses expert proficiency in relational algebra, complex joins, and database optimizations.'
    },
    {
        id: 4,
        name: 'Streak Champion',
        date: '26 Apr 2025',
        status: 'earned',
        level: 'Diamond',
        category: 'Streak',
        xp: 300,
        coins: 150,
        progressCurrent: 18,
        progressMax: 18,
        condition: 'Maintain a learning streak of 18 consecutive days',
        desc: 'Commitment personified. Stay dedicated to learning every single day to cement your status as a Streak Champion.'
    },
    {
        id: 5,
        name: 'Brain Master',
        date: '25 Apr 2025',
        status: 'earned',
        level: 'Legendary',
        category: 'Brain Gym',
        xp: 500,
        coins: 250,
        progressCurrent: 5,
        progressMax: 5,
        condition: 'Complete 5 full mental workouts in the Brain Gym',
        desc: 'Peak cognitive prowess. Pushed your limits in reasoning, memory, concentration, and logic exercises.'
    },
];

export const XP_TREND = [
    { date: '01 May', xp: 0 },
    { date: '02 May', xp: 2110 },
    { date: '03 May', xp: 840 },
    { date: '04 May', xp: 2750 },
    { date: '05 May', xp: 1650 },
    { date: '06 May', xp: 5000 },
    { date: '07 May', xp: 510 },
    { date: '08 May', xp: 2440 },
];

export const XP_DISTRIBUTION = [
    { name: 'Coding Arena', value: 40, xp: '7,380 XP', color: '#6A37F9' },
    { name: 'SQL Arena', value: 25, xp: '4,613 XP', color: '#007AFB' },
    { name: 'Brain Gym', value: 15, xp: '2,768 XP', color: '#FE9404' },
    { name: 'Aptitude Arena', value: 10, xp: '1,845 XP', color: '#05AD72' },
    { name: 'Debug Hero', value: 9, xp: '1,661 XP', color: '#AAAFE3' },
    { name: 'Others', value: 1, xp: '622 XP', color: '#0180A9' },
];

export const STREAK_CALENDAR = {
    month: 'May 2025',
    days: Array.from({ length: 31 }, (_, i) => {
        const day = i + 1;
        const status =
            day < 5 ? 'past' :
                day === 1 ? 'current' :
                    [1, 2, 3, 4, 8, 9, 10, 11, 15, 16, 17, 18, 22, 23, 29, 30].includes(day) ? 'active' :
                        [5, 6, 7, 12, 13, 14, 20, 21, 27].includes(day) ? 'missed' :
                            'upcoming';
        return { day, status };
    }),
};

export const LEADERBOARD = [
    { rank: 1, name: 'Ananya Verma', level: 'Level 28', xp: '28,450 XP', isYou: false },
    { rank: 2, name: 'Rahul Sharma', level: 'Level 24', xp: '18,450 XP', isYou: true },
    { rank: 3, name: 'Sarthak Jain', level: 'Level 23', xp: '16,230 XP', isYou: false },
    { rank: 4, name: 'Priya Singh', level: 'Level 22', xp: '15,680 XP', isYou: false },
    { rank: 5, name: 'Aman Gupta', level: 'Level 21', xp: '14,290 XP', isYou: false },
];

export const RECENT_ACHIEVEMENTS = [
    { id: 1, title: 'Earned "Code Master" Badge', time: '2 hours ago', xp: '+200 XP', color: 'from-primary-500 to-purple-600', icon: '🏅' },
    { id: 2, title: 'Reached Level 24', time: '5 hours ago', xp: '+500 XP', color: 'from-amber-500 to-orange-600', icon: '⬆️' },
    { id: 3, title: 'Completed "Array Challenge"', time: '1 day ago', xp: '+200 XP', color: 'from-sky-500 to-blue-600', icon: '✅' },
    { id: 4, title: '7 Days Streak Completed!', time: '1 day ago', xp: '+150 XP', color: 'from-orange-500 to-red-600', icon: '🔥' },
];

export const UPCOMING_REWARDS = [
    {
        id: 1,
        title: 'Level 25 Reward',
        description: 'Earn 20,000 XP to unlock',
        current: 18450,
        total: 20000,
        icon: '🎁',
        color: 'text-amber-400',
    },
    {
        id: 2,
        title: 'Elite Problem Solver Badge',
        description: 'Solve 100 problems',
        current: 72,
        total: 100,
        icon: '🏆',
        color: 'text-purple-400',
    },
    {
        id: 3,
        title: 'Weekly Challenge: Top 50 Rank',
        description: 'Reach top 50 in leaderboard',
        current: 128,
        total: 50,
        icon: '🥇',
        color: 'text-primary-400',
        reverse: true,
    },
];

export const QUICK_ACCESS = [
    { label: 'Coding Arena', icon: '💻', color: 'bg-primary-500/20 text-primary-400', to: '/coding-arena' },
    { label: 'SQL Arena', icon: '🗄️', color: 'bg-sky-500/20 text-sky-400', to: '/sql-arena' },
    { label: 'Brain Gym', icon: '🧠', color: 'bg-pink-500/20 text-pink-400', to: '/brain-gym' },
    { label: 'Aptitude Arena', icon: '💡', color: 'bg-amber-500/20 text-amber-400', to: '/aptitude-arena' },
    { label: 'Debug Hero', icon: '🐛', color: 'bg-orange-500/20 text-orange-400', to: '/debug-hero' },
    { label: 'AI Coach', icon: '🤖', color: 'bg-emerald-500/20 text-emerald-400', to: '/ai-coach' },
    { label: 'Mock Interview', icon: '🎤', color: 'bg-rose-500/20 text-rose-400', to: '/mock-interviews' },
    { label: 'Resume Builder', icon: '📄', color: 'bg-violet-500/20 text-violet-400', to: '/resume-builder' },
];
