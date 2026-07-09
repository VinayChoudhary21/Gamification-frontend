export const CODING_STATS = {
    totalPoints: {
        value: '4,350',
        label: 'Total Points',
        change: '↑ 320 from yesterday',
        isPositive: true,
    },
    problemsSolved: {
        value: '325',
        label: 'Problems Solved',
        change: 'Keep it up!',
        isPositive: null,
    },
    successRate: {
        value: '92.5%',
        label: 'Success Rate',
        change: '↑ 8% from last 7 days',
        isPositive: true,
    },
    globalRank: {
        value: 'Top 18%',
        label: 'Global Rank',
        change: 'Among all coders',
        isPositive: null,
    },
    dayStreak: {
        value: '21',
        label: 'Day Streak',
        change: "You're on fire! 🔥",
        isPositive: null,
    },
};

export const PROGRESS_BREAKDOWN = [
    { name: 'Data Structures', value: 78, color: '#10b981' }, // green
    { name: 'Algorithms', value: 72, color: '#5d72ff' },       // primary blue
    { name: 'Problem Solving', value: 75, color: '#f59e0b' },  // gold/yellow
    { name: 'Contest Rating', value: 79, color: '#a855f7' },   // purple
];

export const PRACTICE_CATEGORIES = [
    {
        id: 1,
        title: 'Data Structures',
        problemsCount: '1,245 Problems',
        easy: 450,
        medium: 520,
        hard: 275,
        progress: 75,
        color: 'success',
        icon: 'ds',
    },
    {
        id: 2,
        title: 'Algorithms',
        problemsCount: '1,832 Problems',
        easy: 620,
        medium: 750,
        hard: 462,
        progress: 70,
        color: 'primary',
        icon: 'algo',
    },
    {
        id: 3,
        title: 'Implementations',
        problemsCount: '856 Problems',
        easy: 350,
        medium: 320,
        hard: 186,
        progress: 68,
        color: 'warning',
        icon: 'impl',
    },
    {
        id: 4,
        title: 'Mathematics',
        problemsCount: '642 Problems',
        easy: 280,
        medium: 250,
        hard: 112,
        progress: 72,
        color: 'purple',
        icon: 'math',
    },
    {
        id: 5,
        title: 'Competitive',
        problemsCount: '1,023 Problems',
        easy: 420,
        medium: 410,
        hard: 193,
        progress: 74,
        color: 'danger',
        icon: 'cp',
    },
];

export const SUBMISSIONS = [
    {
        id: 1,
        problem: 'Two Sum',
        difficulty: 'Easy',
        language: 'C++',
        status: 'Accepted',
        time: '120 ms',
        memory: '4.5 MB',
        score: '100 / 100',
        submittedOn: '22 May 2025, 10:35 AM',
    },
    {
        id: 2,
        problem: 'Merge Intervals',
        difficulty: 'Medium',
        language: 'Java',
        status: 'Accepted',
        time: '245 ms',
        memory: '16.2 MB',
        score: '100 / 100',
        submittedOn: '22 May 2025, 09:42 AM',
    },
    {
        id: 3,
        problem: 'Reverse Linked List',
        difficulty: 'Easy',
        language: 'Python',
        status: 'Accepted',
        time: '85 ms',
        memory: '3.1 MB',
        score: '100 / 100',
        submittedOn: '21 May 2025, 08:15 PM',
    },
    {
        id: 4,
        problem: 'Longest Substring',
        difficulty: 'Medium',
        language: 'C++',
        status: 'Wrong Answer',
        time: '—',
        memory: '—',
        score: '40 / 100',
        submittedOn: '21 May 2025, 07:50 PM',
    },
    {
        id: 5,
        problem: 'Binary Tree Inorder',
        difficulty: 'Easy',
        language: 'Python',
        status: 'Accepted',
        time: '110 ms',
        memory: '4.0 MB',
        score: '100 / 100',
        submittedOn: '21 May 2025, 06:20 PM',
    },
];

export const POPULAR_LANGUAGES = [
    { name: 'Python', percentage: 42.5, color: 'bg-[#00b4d8]' },
    { name: 'C++', percentage: 28.7, color: 'bg-[#5d72ff]' },
    { name: 'Java', percentage: 15.8, color: 'bg-[#f97316]' },
    { name: 'JavaScript', percentage: 6.3, color: 'bg-[#f59e0b]' },
    { name: 'C#', percentage: 3.2, color: 'bg-[#a855f7]' },
    { name: 'Others', percentage: 3.5, color: 'bg-[#6b7280]' },
];

export const UPCOMING_CONTESTS = [
    {
        id: 1,
        title: 'Daily Code Challenge',
        subtext: 'Practice daily and build consistency',
        date: 'Today',
        time: '10:00 AM',
        icon: 'calendar',
    },
    {
        id: 2,
        title: 'Bi-Weekly Contest #102',
        subtext: 'Compete and climb the leaderboard',
        date: '24 May',
        time: '08:00 PM',
        icon: 'trophy',
    },
    {
        id: 3,
        title: 'Monthly Mega Contest',
        subtext: 'Big contest with exciting prizes',
        date: '31 May',
        time: '07:00 PM',
        icon: 'star',
    },
];

export const ACHIEVEMENTS = [
    {
        id: 1,
        title: 'Century Coder',
        description: 'Solve 100 problems',
        reward: '+100 XP',
        status: 'Unlocked',
        icon: 'century',
        color: 'purple',
    },
    {
        id: 2,
        title: 'Hot Streak',
        description: 'Maintain 20 day streak',
        reward: '+150 XP',
        status: 'Unlocked',
        icon: 'streak',
        color: 'gold',
    },
    {
        id: 3,
        title: 'Problem Solver',
        description: 'Solve 50 medium problems',
        reward: '+120 XP',
        status: 'Unlocked',
        icon: 'solver',
        color: 'primary',
    },
    {
        id: 4,
        title: 'Contest Star',
        description: 'Participate in 10 contests',
        reward: '+200 XP',
        status: 'Unlocked',
        icon: 'star',
        color: 'success',
    },
];
