export const REPORTS_STATS = {
    totalStudyTime: {
        value: '128h 45m',
        label: 'Total Study Time',
        change: '↑ 18% from last month',
        isPositive: true,
        sparkline: [20, 24, 22, 28, 25, 32, 29],
    },
    lessonsCompleted: {
        value: '156',
        label: 'Lessons Completed',
        change: '↑ 22% from last month',
        isPositive: true,
        sparkline: [12, 18, 15, 24, 20, 30, 28],
    },
    quizScore: {
        value: '78%',
        label: 'Quiz Score (Avg.)',
        change: '↑ 8% from last month',
        isPositive: true,
        sparkline: [68, 72, 70, 76, 73, 80, 78],
    },
    tasksCompleted: {
        value: '142',
        label: 'Tasks Completed',
        change: '↑ 16% from last month',
        isPositive: true,
        sparkline: [18, 22, 20, 26, 23, 29, 27],
    },
    overallProgress: {
        value: '78%',
        label: 'Overall Progress',
        change: '↑ 12% from last month',
        isPositive: true,
        sparkline: [65, 70, 68, 74, 71, 78, 78],
    },
};

export const LEARNING_OVERVIEW = {
    value: 78,
    details: [
        { name: 'Learning', value: '128h 45m', percentage: 40, color: '#10b981', trend: 'up' },
        { name: 'Practice', value: '96h 20m', percentage: 30, color: '#5d72ff', trend: 'up' },
        { name: 'Challenges', value: '48h 15m', percentage: 15, color: '#f59e0b', trend: 'up' },
        { name: 'Assessments', value: '32h 10m', percentage: 10, color: '#a855f7', trend: 'down' },
        { name: 'Others', value: '16h 05m', percentage: 5, color: '#06b6d4', trend: 'down' },
    ],
};

export const ACTIVITY_OVERTIME = {
    labels: ['01 May', '02 May', '03 May', '04 May', '05 May', '06 May', '07 May'],
    values: [3, 5, 8, 7, 9, 8, 12.75], // 12.75 matches 12h 45m
    tooltip: '12h 45m',
};

export const ENGAGEMENT_BREAKDOWN = {
    totalActivities: 404,
    segments: [
        { name: 'Lessons Completed', percentage: 35, color: '#10b981' },
        { name: 'Practice Solved', percentage: 28, color: '#5d72ff' },
        { name: 'Quizzes Attempted', percentage: 20, color: '#f59e0b' },
        { name: 'Challenges', percentage: 10, color: '#a855f7' },
        { name: 'Others', percentage: 7, color: '#06b6d4' },
    ],
};

export const SUBJECT_PERFORMANCE = [
    { name: 'Data Structures', percentage: 85, color: '#10b981', trend: 'up' },
    { name: 'Algorithms', percentage: 72, color: '#5d72ff', trend: 'up' },
    { name: 'Database', percentage: 68, color: '#f59e0b', trend: 'down' },
    { name: 'System Design', percentage: 60, color: '#a855f7', trend: 'up' },
    { name: 'Operating System', percentage: 58, color: '#ef4444', trend: 'down' },
];

// Matrix representing density levels between 0 (inactive) and 4 (very active)
// 7 rows (Mon-Sun) by 24 columns (representing hours of the day)
export const WEEKLY_HEATMAP = {
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    hours: ['12 AM', '4 AM', '8 AM', '12 PM', '4 PM', '8 PM'],
    matrix: [
        [0, 0, 0, 1, 1, 2, 3, 4, 3, 2, 2, 1, 1, 2, 3, 4, 3, 2, 1, 0, 0, 0, 0, 0], // Mon
        [0, 0, 0, 0, 1, 2, 2, 3, 4, 3, 2, 1, 1, 1, 2, 3, 4, 3, 2, 1, 0, 0, 0, 0], // Tue
        [0, 0, 0, 1, 1, 1, 3, 4, 3, 2, 2, 1, 1, 2, 3, 4, 4, 3, 2, 1, 0, 0, 0, 0], // Wed
        [0, 0, 0, 0, 1, 2, 2, 3, 4, 3, 2, 1, 1, 2, 2, 3, 3, 2, 1, 1, 0, 0, 0, 0], // Thu
        [0, 0, 0, 1, 1, 2, 3, 4, 3, 2, 2, 1, 1, 2, 3, 4, 4, 3, 2, 1, 0, 0, 0, 0], // Fri
        [0, 0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 2, 2, 2, 1, 2, 2, 1, 1, 0, 0, 0, 0, 0], // Sat
        [0, 0, 0, 0, 0, 0, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0], // Sun
    ],
};

export const REPORTS_CENTER = [
    { id: 'perf', name: 'Performance Report', description: 'Detailed performance analysis' },
    { id: 'prog', name: 'Learning Progress Report', description: 'Track your learning progress' },
    { id: 'time', name: 'Time Spent Report', description: 'Analyze your study time' },
    { id: 'assess', name: 'Assessment Report', description: 'Quiz & test performance' },
    { id: 'compare', name: 'Comparison Report', description: 'Compare with your previous performance' },
];

export const RECOMMENDATIONS = [
    {
        id: 1,
        title: 'Great Progress! 🚀',
        description: "You've improved 12% this month. Keep it up!",
        variant: 'success',
    },
    {
        id: 2,
        title: 'Focus on System Design',
        description: 'Your score is 60%. Practice more to improve your understanding.',
        variant: 'warning',
    },
    {
        id: 3,
        title: 'More Practice Needed',
        description: 'You spent less time on Challenges this week. Start solving more!',
        variant: 'info',
    },
];
