export const APTITUDE_STATS = {
    totalPoints: {
        value: '4,250',
        label: 'Total Points',
        change: '↑ 320 from yesterday',
        isPositive: true,
    },
    testsAttempted: {
        value: '128',
        label: 'Tests Attempted',
        change: 'Keep it up!',
        isPositive: null,
    },
    averageAccuracy: {
        value: '78%',
        label: 'Average Accuracy',
        change: '↑ 8% from last 7 days',
        isPositive: true,
    },
    globalRank: {
        value: 'Top 15%',
        label: 'Global Rank',
        change: 'Among all learners',
        isPositive: null,
    },
    dayStreak: {
        value: '21',
        label: 'Day Streak',
        change: "You're on fire! 🔥",
        isPositive: null,
    },
};

export const TOPIC_WORKOUTS = [
    {
        id: 1,
        title: 'Quantitative Aptitude',
        progress: 85,
        completedText: '(42 / 50 Tests)',
        status: 'Excellent',
        color: 'success', // green
        icon: 'quantitative',
    },
    {
        id: 2,
        title: 'Logical Reasoning',
        progress: 76,
        completedText: '(38 / 50 Tests)',
        status: 'Good',
        color: 'primary', // blue
        icon: 'reasoning',
    },
    {
        id: 3,
        title: 'Verbal Ability',
        progress: 71,
        completedText: '(35 / 50 Tests)',
        status: 'Good',
        color: 'warning', // orange/yellow
        icon: 'verbal',
    },
    {
        id: 4,
        title: 'Data Interpretation',
        progress: 82,
        completedText: '(41 / 50 Tests)',
        status: 'Excellent',
        color: 'success', // green
        icon: 'di',
    },
    {
        id: 5,
        title: 'General Aptitude',
        progress: 68,
        completedText: '(34 / 50 Tests)',
        status: 'Average',
        color: 'warning', // orange/yellow
        icon: 'general',
    },
];

export const FEATURED_TESTS = [
    {
        id: 'quick',
        title: 'Quick Test',
        icon: 'bolt',
        color: 'text-blue-400 bg-blue-500/10',
        questions: 10,
        duration: '10 Min',
        topics: 'Mixed Topics',
    },
    {
        id: 'topic',
        title: 'Topic Test',
        icon: 'target',
        color: 'text-emerald-400 bg-emerald-500/10',
        questions: 20,
        duration: '20 Min',
        topics: 'Choose a Topic',
    },
    {
        id: 'sectional',
        title: 'Sectional Test',
        icon: 'sectional',
        color: 'text-orange-400 bg-orange-500/10',
        questions: 30,
        duration: '30 Min',
        topics: 'Single Section',
    },
    {
        id: 'full-length',
        title: 'Full Length Test',
        icon: 'trophy',
        color: 'text-purple-400 bg-purple-500/10',
        questions: 50,
        duration: '60 Min',
        topics: 'All Sections',
    },
    {
        id: 'previous-papers',
        title: 'Previous Papers',
        icon: 'papers',
        color: 'text-sky-400 bg-sky-500/10',
        questions: 'PYQ Based',
        duration: 'Various',
        topics: 'Real Exam Pattern',
    },
];

export const RECENT_PERFORMANCE = [
    {
        id: 1,
        testName: 'Quantitative Aptitude Test',
        type: 'Topic Test',
        questions: 20,
        score: '16 / 20',
        accuracy: '80%',
        percentile: '92.4',
        date: '21 May 2025',
    },
    {
        id: 2,
        testName: 'Logical Reasoning Test',
        type: 'Sectional Test',
        questions: 30,
        score: '21 / 30',
        accuracy: '70%',
        percentile: '76.3',
        date: '20 May 2025',
    },
    {
        id: 3,
        testName: 'Full Length Mock Test',
        type: 'Full Test',
        questions: 50,
        score: '37 / 50',
        accuracy: '74%',
        percentile: '84.7',
        date: '18 May 2025',
    },
    {
        id: 4,
        testName: 'Verbal Ability Test',
        type: 'Topic Test',
        questions: 20,
        score: '13 / 20',
        accuracy: '65%',
        percentile: '68.1',
        date: '17 May 2025',
    },
    {
        id: 5,
        testName: 'Data Interpretation Test',
        type: 'Sectional Test',
        questions: 30,
        score: '24 / 30',
        accuracy: '80%',
        percentile: '90.2',
        date: '16 May 2025',
    },
];

export const PROGRESS_DATA = [
    { name: 'Quantitative', value: 85, color: '#10b981' },
    { name: 'Reasoning', value: 76, color: '#3b82f6' },
    { name: 'Verbal', value: 71, color: '#f97316' },
    { name: 'DI', value: 82, color: '#a855f7' },
    { name: 'General', value: 68, color: '#ec4899' },
];

export const SCORE_TREND_DATA = [
    { date: '15 May', score: 45 },
    { date: '16 May', score: 50 },
    { date: '17 May', score: 62 },
    { date: '18 May', score: 68 },
    { date: '19 May', score: 78 },
    { date: '20 May', score: 70 },
    { date: '21 May', score: 82 },
];

export const ACHIEVEMENTS = [
    {
        id: 1,
        title: 'Aptitude Ace',
        description: 'Scored 90% or above in any test',
        xp: '+100 XP',
        time: 'Today',
        icon: 'medal',
        color: 'purple',
    },
    {
        id: 2,
        title: 'Consistent Learner',
        description: 'Attempt tests for 7 days in a row',
        xp: '+75 XP',
        time: 'Yesterday',
        icon: 'calendar',
        color: 'orange',
    },
    {
        id: 3,
        title: 'Topic Master',
        description: 'Score 80% or above in a topic',
        xp: '+60 XP',
        time: '2 Days Ago',
        icon: 'book',
        color: 'blue',
    },
];

export const IMPROVEMENT_TIPS = [
    { id: 1, text: 'Practice daily to improve speed and accuracy.', color: 'text-orange-400' },
    { id: 2, text: 'Analyze your mistakes and learn from them.', color: 'text-blue-400' },
    { id: 3, text: 'Focus on weak topics and take more tests.', color: 'text-green-400' },
    { id: 4, text: 'Take full length mocks regularly.', color: 'text-purple-400' },
];
