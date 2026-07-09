// ── AI Coach Page Data ──────────────────────────────────────

export const QUICK_PROMPTS = [
    { id: 1, icon: '💡', label: 'Explain a concept' },
    { id: 2, icon: '💻', label: 'Solve a coding problem' },
    { id: 3, icon: '🐛', label: 'Debug my code' },
    { id: 4, icon: '🧠', label: 'How to improve logic?' },
];

export const AI_GLANCE_STATS = [
    { icon: '💬', value: '128', label: 'Conversations', sublabel: 'This Week', gradient: 'from-primary-500 to-purple-600' },
    { icon: '⭐', value: '95%', label: 'Helpful Answers', sublabel: 'Rating', gradient: 'from-amber-500 to-orange-600' },
    { icon: '📚', value: '24', label: 'Topics Explored', sublabel: '', gradient: 'from-emerald-500 to-teal-600' },
    { icon: '⏱️', value: '18', label: 'Hours Saved', sublabel: 'This Month', gradient: 'from-sky-500 to-blue-600' },
];

export const PERSONALIZED_CARDS = [
    {
        id: 1,
        icon: '⚠️',
        iconBg: 'from-rose-500 to-red-600',
        title: 'Weak Topic Alert',
        desc: 'Your performance in Data Structures is lower than average.',
        cta: 'Improve Now',
        ctaColor: 'primary',
    },
    {
        id: 2,
        icon: '🗺️',
        iconBg: 'from-emerald-500 to-teal-600',
        title: 'Recommended Path',
        desc: 'Continue learning Dynamic Programming. You\'re 60% complete!',
        cta: 'Continue',
        ctaColor: 'success',
    },
    {
        id: 3,
        icon: '🎯',
        iconBg: 'from-sky-500 to-blue-600',
        title: 'Practice Suggestion',
        desc: 'Solve 5 Medium level Coding problems to boost your skills.',
        cta: 'Start Practice',
        ctaColor: 'info',
    },
    {
        id: 4,
        icon: '🎤',
        iconBg: 'from-amber-500 to-orange-600',
        title: 'Interview Prep',
        desc: 'System Design is trending in interviews. Shall we start?',
        cta: "Let's Begin",
        ctaColor: 'warning',
    },
];

export const RECENT_CONVERSATIONS = [
    { id: 1, question: 'Explain the difference between ArrayList and LinkedList in Java.', tag: 'Java', tagColor: 'text-amber-400 bg-amber-500/15 border-amber-500/30', time: 'Today, 10:30 AM' },
    { id: 2, question: 'How does HashMap work internally in Java?', tag: 'Data Structures', tagColor: 'text-primary-400 bg-primary-500/15 border-primary-500/30', time: 'Yesterday, 07:45 PM' },
    { id: 3, question: 'Optimize this SQL query for better performance', tag: 'SQL', tagColor: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30', time: 'Yesterday, 05:20 PM' },
    { id: 4, question: 'What is a deadlock in Operating System?', tag: 'Operating Systems', tagColor: 'text-rose-400 bg-rose-500/15 border-rose-500/30', time: '21 May, 09:15 PM' },
    { id: 5, question: 'How to reverse a linked list in Python?', tag: 'Python', tagColor: 'text-sky-400 bg-sky-500/15 border-sky-500/30', time: '20 May, 08:40 PM' },
];

export const ASK_ABOUT_ITEMS = [
    { id: 1, icon: '💡', iconBg: 'from-primary-500 to-purple-600', title: 'Explain a Concept', desc: 'Get simple explanations' },
    { id: 2, icon: '🔍', iconBg: 'from-sky-500 to-blue-600', title: 'Review My Code', desc: 'Find bugs and improvements' },
    { id: 3, icon: '📋', iconBg: 'from-emerald-500 to-teal-600', title: 'Study Plan', desc: 'Get a personalized learning plan' },
    { id: 4, icon: '🚀', iconBg: 'from-amber-500 to-orange-600', title: 'Career Guidance', desc: 'Get advice for your career' },
    { id: 5, icon: '🎤', iconBg: 'from-rose-500 to-pink-600', title: 'Interview Prep', desc: 'Prepare for technical interviews' },
    { id: 6, icon: '⚡', iconBg: 'from-violet-500 to-purple-600', title: 'Quick Problem Solve', desc: 'Get instant coding help' },
];

export const LEARNING_INSIGHTS = {
    overall: 78,
    topics: [
        { label: 'Data Structures', pct: 85, color: '#10b981' },
        { label: 'Algorithms', pct: 72, color: '#5d72ff' },
        { label: 'Database', pct: 68, color: '#f59e0b' },
        { label: 'System Design', pct: 60, color: '#a855f7' },
        { label: 'Others', pct: 50, color: '#6b7280' },
    ],
};

export const QUICK_TIPS = [
    { id: 1, icon: '💡', tip: 'Practice consistently to improve your problem solving speed. Try solving problems daily to build strong logic!' },
    { id: 2, icon: '🔥', tip: 'Maintain your learning streak! Even 30 minutes a day compounds into big gains over time.' },
    { id: 3, icon: '📚', tip: 'Review your weak topics regularly. Understanding fundamentals is the key to cracking interviews.' },
    { id: 4, icon: '🎯', tip: 'Focus on understanding patterns, not memorizing solutions. Patterns transfer to new problems.' },
];
