// ── SQL Arena Page Data ─────────────────────────────────────

export const SQL_STATS = [
    { value: '3,450', label: 'Total Points', sublabel: '↑ 280 from yesterday', icon: '🗄️', gradient: 'from-emerald-500 to-teal-600', positive: true },
    { value: '245', label: 'Queries Solved', sublabel: 'Keep it up!', icon: '✅', gradient: 'from-sky-500 to-blue-600' },
    { value: '88.6%', label: 'Accuracy', sublabel: '↑ 6% from last 7 days', icon: '🎯', gradient: 'from-primary-500 to-purple-600', positive: true },
    { value: 'Top 16%', label: 'Global Rank', sublabel: 'Among all learners', icon: '🏆', gradient: 'from-amber-500 to-orange-600' },
    { value: '21', label: 'Day Streak', sublabel: "You're on fire! 🔥", icon: '🔥', gradient: 'from-rose-500 to-red-600' },
];

export const DIFFICULTY_LEVELS = [
    { id: 1, label: 'Easy', color: 'text-emerald-400', border: 'border-emerald-500/40', bg: 'bg-emerald-500/10', btn: 'success', problems: '120+ Problems', success: '72% Success' },
    { id: 2, label: 'Medium', color: 'text-amber-400', border: 'border-amber-500/40', bg: 'bg-amber-500/10', btn: 'warning', problems: '180+ Problems', success: '68% Success' },
    { id: 3, label: 'Hard', color: 'text-red-400', border: 'border-red-500/40', bg: 'bg-red-500/10', btn: 'danger', problems: '150+ Problems', success: '60% Success' },
    { id: 4, label: 'Expert', color: 'text-purple-400', border: 'border-purple-500/40', bg: 'bg-purple-500/10', btn: 'primary', problems: '80+ Problems', success: '55% Success' },
];

export const SQL_PROGRESS_TOPICS = [
    { label: 'SELECT', pct: 92, color: '#10b981' },
    { label: 'JOIN', pct: 78, color: '#5d72ff' },
    { label: 'WHERE', pct: 83, color: '#f59e0b' },
    { label: 'GROUP BY', pct: 75, color: '#a855f7' },
    { label: 'Subqueries', pct: 70, color: '#f43f5e' },
];

export const TOPIC_CARDS = [
    { id: 1, icon: '📋', label: 'SELECT Basics', done: 25, total: 30, pct: 83, color: 'from-emerald-500 to-teal-600' },
    { id: 2, icon: '🔍', label: 'WHERE Clause', done: 28, total: 35, pct: 80, color: 'from-sky-500 to-blue-600' },
    { id: 3, icon: '🔗', label: 'JOIN Operations', done: 22, total: 30, pct: 73, color: 'from-primary-500 to-purple-600' },
    { id: 4, icon: '📊', label: 'GROUP BY', done: 18, total: 25, pct: 72, color: 'from-amber-500 to-orange-600' },
    { id: 5, icon: '∑', label: 'Aggregate Functions', done: 20, total: 25, pct: 80, color: 'from-violet-500 to-purple-600' },
    { id: 6, icon: '🔄', label: 'Subqueries', done: 16, total: 25, pct: 64, color: 'from-rose-500 to-pink-600' },
];

export const UPCOMING_CHALLENGES = [
    { id: 1, icon: '📅', iconBg: 'from-primary-500 to-purple-600', title: 'Daily SQL Challenge', desc: 'Solve a new SQL query every day', date: 'Today', time: '10:00 AM', urgency: 'today' },
    { id: 2, icon: '🏆', iconBg: 'from-amber-500 to-orange-600', title: 'Weekly SQL Contest #102', desc: 'Compete with coders worldwide', date: '24 May', time: '08:00 PM', urgency: 'soon' },
    { id: 3, icon: '⭐', iconBg: 'from-emerald-500 to-teal-600', title: 'Monthly SQL Championship', desc: 'Big prizes for top performers', date: '31 May', time: '07:00 PM', urgency: 'later' },
];

export const RECENT_SUBMISSIONS = [
    { id: 1, problem: 'Second Highest Salary', difficulty: 'Medium', score: 100, accuracy: '92%', time: '120 ms', submittedOn: '22 May 2025, 10:35 AM', status: 'Accepted' },
    { id: 2, problem: 'Nth Highest Salary', difficulty: 'Easy', score: 100, accuracy: '100%', time: '95 ms', submittedOn: '22 May 2025, 09:42 AM', status: 'Accepted' },
    { id: 3, problem: 'Department Top 3 Salaries', difficulty: 'Hard', score: 80, accuracy: '80%', time: '210 ms', submittedOn: '22 May 2025, 08:15 PM', status: 'Accepted' },
    { id: 4, problem: 'Employees With Managers', difficulty: 'Easy', score: 100, accuracy: '100%', time: '85 ms', submittedOn: '21 May 2025, 07:50 PM', status: 'Accepted' },
    { id: 5, problem: 'Count Employees in Dept', difficulty: 'Easy', score: 100, accuracy: '100%', time: '70 ms', submittedOn: '21 May 2025, 06:20 PM', status: 'Accepted' },
];

export const DIFFICULTY_PILL = {
    Easy: 'text-emerald-400 bg-emerald-500/15 border border-emerald-500/30',
    Medium: 'text-amber-400 bg-amber-500/15 border border-amber-500/30',
    Hard: 'text-red-400 bg-red-500/15 border border-red-500/30',
    Expert: 'text-purple-400 bg-purple-500/15 border border-purple-500/30',
};

export const RECENT_ACHIEVEMENTS = [
    { id: 1, icon: '🗄️', label: 'SQL Starter', desc: 'Solve 10 SQL queries', xp: '+100 XP', gradient: 'from-emerald-500 to-teal-600', status: 'Unlocked' },
    { id: 2, icon: '🎯', label: 'Query Master', desc: 'Solve 50 SQL queries', xp: '+200 XP', gradient: 'from-primary-500 to-purple-600', status: 'Unlocked' },
    { id: 3, icon: '🔥', label: 'Accuracy Pro', desc: 'Maintain 90% accuracy', xp: '+150 XP', gradient: 'from-amber-500 to-orange-600', status: 'Unlocked' },
    { id: 4, icon: '⭐', label: 'SQL Expert', desc: 'Solve 100 hard queries', xp: '+300 XP', gradient: 'from-sky-500 to-blue-600', status: 'Unlocked' },
];

export const CONCEPT_TOPICS = [
    '🗄️ Database Basics', '🔍 Data Filtering', '📊 Sorting Data',
    '∑ Aggregate Functions', '🔗 Joins', '🔄 Subqueries',
    '⚙️ Set Operations', '🚀 Advanced Queries',
];
