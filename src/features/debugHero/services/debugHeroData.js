// ── Debug Hero Page Data ────────────────────────────────────

export const DEBUG_STATS = [
    { value: '1,250', label: 'Total Points', sublabel: '↑ 150 from yesterday', icon: '🐛', gradient: 'from-primary-500 to-purple-600', positive: true },
    { value: '85', label: 'Bugs Solved', sublabel: 'Keep it up!', icon: '✅', gradient: 'from-emerald-500 to-teal-600' },
    { value: '92%', label: 'Success Rate', sublabel: '↑ 8% from last 7 days', icon: '🎯', gradient: 'from-sky-500 to-blue-600', positive: true },
    { value: 'Top 15%', label: 'Global Rank', sublabel: 'Among all learners', icon: '🏆', gradient: 'from-amber-500 to-orange-600' },
    { value: '21', label: 'Day Streak', sublabel: "You're on fire! 🔥", icon: '🔥', gradient: 'from-rose-500 to-red-600' },
];

export const DEBUG_CHALLENGES = [
    {
        id: 1,
        difficulty: 'Easy',
        diffColor: 'text-emerald-400',
        diffBg: 'bg-emerald-500/15 border-emerald-500/30',
        btnColor: 'success',
        title: 'Null Pointer Exception',
        language: 'Java',
        points: 100,
        desc: 'Fix the null pointer exception in the user service module.',
        langIcon: '☕',
    },
    {
        id: 2,
        difficulty: 'Medium',
        diffColor: 'text-amber-400',
        diffBg: 'bg-amber-500/15 border-amber-500/30',
        btnColor: 'warning',
        title: 'Incorrect Logic',
        language: 'Python',
        points: 150,
        desc: 'Find and fix the logical error in the resource manager.',
        langIcon: '🐍',
    },
    {
        id: 3,
        difficulty: 'Hard',
        diffColor: 'text-red-400',
        diffBg: 'bg-red-500/15 border-red-500/30',
        btnColor: 'danger',
        title: 'Memory Leak',
        language: 'C++',
        points: 200,
        desc: 'Debug the memory leak in the resource manager module.',
        langIcon: '⚙️',
    },
    {
        id: 4,
        difficulty: 'Expert',
        diffColor: 'text-purple-400',
        diffBg: 'bg-purple-500/15 border-purple-500/30',
        btnColor: 'primary',
        title: 'Concurrency Issue',
        language: 'Java',
        points: 300,
        desc: 'Resolve the concurrency issue causing inconsistent results.',
        langIcon: '☕',
    },
];

export const DEBUG_PROGRESS = {
    overall: 78,
    categories: [
        { label: 'Syntax Errors', pct: 80, color: '#10b981' },
        { label: 'Logic Errors', pct: 76, color: '#5d72ff' },
        { label: 'Runtime Errors', pct: 72, color: '#f59e0b' },
        { label: 'Performance Issues', pct: 84, color: '#f43f5e' },
        { label: 'Best Practices', pct: 75, color: '#a855f7' },
    ],
};

export const DEBUG_SUBMISSIONS = [
    { id: 1, challenge: 'Null Pointer Exception', language: 'Java', langIcon: '☕', bugsFound: 3, score: '90 / 100', status: 'Solved', submittedOn: '22 May 2025, 10:35 AM' },
    { id: 2, challenge: 'Incorrect Logic', language: 'Python', langIcon: '🐍', bugsFound: 2, score: '80 / 100', status: 'Solved', submittedOn: '22 May 2025, 09:42 AM' },
    { id: 3, challenge: 'Memory Leak', language: 'C++', langIcon: '⚙️', bugsFound: 4, score: '70 / 100', status: 'In Progress', submittedOn: '21 May 2025, 08:15 PM' },
    { id: 4, challenge: 'Concurrency Issue', language: 'Java', langIcon: '☕', bugsFound: 5, score: '60 / 100', status: 'In Progress', submittedOn: '21 May 2025, 07:50 PM' },
    { id: 5, challenge: 'Array Index Out Of Bounds', language: 'Python', langIcon: '🐍', bugsFound: 3, score: '100 / 100', status: 'Solved', submittedOn: '21 May 2025, 06:20 PM' },
];

export const TOP_DEBUG_HEROES = [
    { rank: 1, name: 'Ananya Verma', level: 28, points: '2,540 Points', isYou: false, initials: 'AV', gradient: 'from-pink-500 to-rose-600' },
    { rank: 2, name: 'Priya Singh', level: 25, points: '2,310 Points', isYou: false, initials: 'PS', gradient: 'from-sky-500 to-blue-600' },
    { rank: 3, name: 'Rahul Sharma', level: 24, points: '1,250 Points', isYou: true, initials: 'RS', gradient: 'from-primary-500 to-purple-600' },
    { rank: 4, name: 'Sarthak Jain', level: 23, points: '1,180 Points', isYou: false, initials: 'SJ', gradient: 'from-emerald-500 to-teal-600' },
    { rank: 5, name: 'Aman Gupta', level: 21, points: '980 Points', isYou: false, initials: 'AG', gradient: 'from-amber-500 to-orange-600' },
];

export const DEBUG_CATEGORIES = [
    { id: 1, icon: '💻', label: 'Syntax Errors', count: 120, solved: 75, color: 'from-primary-500 to-purple-600' },
    { id: 2, icon: '🧩', label: 'Logic Errors', count: 150, solved: 68, color: 'from-sky-500 to-blue-600' },
    { id: 3, icon: '⚡', label: 'Runtime Errors', count: 130, solved: 72, color: 'from-amber-500 to-orange-600' },
    { id: 4, icon: '📊', label: 'Performance Issues', count: 110, solved: 60, color: 'from-rose-500 to-pink-600' },
    { id: 5, icon: '✅', label: 'Best Practices', count: 90, solved: 65, color: 'from-emerald-500 to-teal-600' },
];

export const RECENT_DEBUG_ACHIEVEMENTS = [
    { id: 1, icon: '🐛', title: 'Bug Hunter', desc: 'Found 10 bugs in a single day', xp: '+50 XP', gradient: 'from-primary-500 to-purple-600' },
    { id: 2, icon: '🔧', title: 'Fix Master', desc: 'Solved 50 bugs', xp: '+100 XP', gradient: 'from-amber-500 to-orange-600' },
    { id: 3, icon: '🔥', title: 'Debug Streak', desc: 'Maintained a 7 day debug streak', xp: '+75 XP', gradient: 'from-rose-500 to-pink-600' },
    { id: 4, icon: '⭐', title: 'Code Doctor', desc: 'Solved 3 hard level challenges', xp: '+150 XP', gradient: 'from-emerald-500 to-teal-600' },
];

export const QUICK_ACCESS = [
    { icon: '💻', label: 'Solve Coding Challenge', to: '/coding-arena', color: 'text-primary-400 bg-primary-500/10 border-primary-500/20' },
    { icon: '🗄️', label: 'Practice SQL', to: '/sql-arena', color: 'text-sky-400 bg-sky-500/10 border-sky-500/20' },
    { icon: '🎯', label: 'Aptitude Test', to: '/aptitude-arena', color: 'text-amber-400 bg-amber-500/10 border-amber-500/20' },
    { icon: '🧠', label: 'Play Brain Gym', to: '/brain-gym', color: 'text-pink-400 bg-pink-500/10 border-pink-500/20' },
    { icon: '🤖', label: 'AI Coach', to: '/ai-coach', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
];
