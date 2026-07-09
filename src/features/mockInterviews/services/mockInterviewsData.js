// ── Mock Interviews Page Data ───────────────────────────────

export const INTERVIEW_STATS = [
    { value: '32', label: 'Mock Interviews', sublabel: 'Total Attempted', change: '↑ 8 from last month', positive: true, icon: '🎤', gradient: 'from-primary-500 to-purple-600' },
    { value: '24', label: 'Interviews Completed', sublabel: 'Keep it up!', change: null, positive: null, icon: '✅', gradient: 'from-emerald-500 to-teal-600' },
    { value: '78%', label: 'Average Score', sublabel: '↑ 6% from last month', change: null, positive: true, icon: '📈', gradient: 'from-sky-500 to-blue-600' },
    { value: '4.6/5', label: 'Average Rating', sublabel: 'By Interviewers', change: null, positive: null, icon: '⭐', gradient: 'from-amber-500 to-orange-600' },
    { value: '5', label: 'Interviews Scheduled', sublabel: 'Upcoming', change: null, positive: null, icon: '📅', gradient: 'from-violet-500 to-purple-600' },
];

export const INTERVIEW_TYPES = [
    {
        id: 1,
        icon: '💻',
        iconBg: 'from-primary-500 to-purple-600',
        title: 'Technical Interview',
        subtitle: 'Core CS, DSA, System Design',
        popular: true,
        btnColor: 'primary',
    },
    {
        id: 2,
        icon: '👥',
        iconBg: 'from-sky-500 to-blue-600',
        title: 'HR Interview',
        subtitle: 'Behavioral, Situational, HR',
        popular: false,
        btnColor: 'info',
    },
    {
        id: 3,
        icon: '🧮',
        iconBg: 'from-amber-500 to-orange-600',
        title: 'Aptitude Interview',
        subtitle: 'Quantitative, Logical, DI',
        popular: false,
        btnColor: 'warning',
    },
    {
        id: 4,
        icon: '🏗️',
        iconBg: 'from-emerald-500 to-teal-600',
        title: 'System Design Interview',
        subtitle: 'HLD, LLD, Architecture',
        popular: false,
        btnColor: 'success',
    },
    {
        id: 5,
        icon: '🔀',
        iconBg: 'from-rose-500 to-pink-600',
        title: 'Mixed Interview',
        subtitle: 'Technical + HR + Aptitude',
        popular: false,
        btnColor: 'danger',
    },
];

export const PERFORMANCE_DATA = {
    overall: 78,
    skills: [
        { label: 'Technical Skills', pct: 82, color: '#10b981' },
        { label: 'Communication', pct: 76, color: '#5d72ff' },
        { label: 'Problem Solving', pct: 80, color: '#f59e0b' },
        { label: 'Confidence', pct: 72, color: '#f43f5e' },
        { label: 'Behavior', pct: 78, color: '#a855f7' },
    ],
};

export const RECENT_INTERVIEWS = [
    { id: 1, role: 'Software Engineer', type: 'Technical', interviewer: 'Aman Verma', score: 85, feedback: 'Great problem solving skills!', date: '06 May 2025' },
    { id: 2, role: 'Frontend Developer', type: 'Technical', interviewer: 'Priya Singh', score: 75, feedback: 'Work on system design basics', date: '05 May 2025' },
    { id: 3, role: 'HR Executive', type: 'HR', interviewer: 'Neha Patel', score: 90, feedback: 'Excellent communication!', date: '04 May 2025' },
    { id: 4, role: 'Data Analyst', type: 'Aptitude', interviewer: 'Sarthak Jain', score: 80, feedback: 'Improve time management', date: '03 May 2025' },
    { id: 5, role: 'Full Stack Developer', type: 'Mixed', interviewer: 'Rahul Mehta', score: 78, feedback: 'Good overall performance', date: '02 May 2025' },
];

export const TYPE_PILL = {
    Technical: 'text-primary-400 bg-primary-500/15 border border-primary-500/30',
    HR: 'text-sky-400 bg-sky-500/15 border border-sky-500/30',
    Aptitude: 'text-amber-400 bg-amber-500/15 border border-amber-500/30',
    Mixed: 'text-rose-400 bg-rose-500/15 border border-rose-500/30',
};

export const UPCOMING_INTERVIEWS = [
    { id: 1, icon: '💻', iconBg: 'from-primary-500 to-purple-600', title: 'Technical Interview', subtitle: 'Software Engineer at TCS', date: 'Today', time: '10:00 AM', urgency: 'today' },
    { id: 2, icon: '👥', iconBg: 'from-sky-500 to-blue-600', title: 'HR Interview', subtitle: 'HR Round at Infosys', date: '08 May', time: '02:00 PM', urgency: 'soon' },
    { id: 3, icon: '🏗️', iconBg: 'from-emerald-500 to-teal-600', title: 'System Design Interview', subtitle: 'Senior Developer at Amazon', date: '09 May', time: '11:00 AM', urgency: 'soon' },
    { id: 4, icon: '🔀', iconBg: 'from-rose-500 to-pink-600', title: 'Mixed Interview', subtitle: 'Full Stack Developer at Accenture', date: '10 May', time: '03:30 PM', urgency: 'later' },
    { id: 5, icon: '🧮', iconBg: 'from-amber-500 to-orange-600', title: 'Aptitude Interview', subtitle: 'Data Analyst at Capgemini', date: '11 May', time: '09:30 AM', urgency: 'later' },
];

export const PREP_RESOURCES = [
    { id: 1, icon: '❓', iconBg: 'from-primary-500 to-purple-600', title: 'Common Questions', count: '500+ Questions', to: '/mock-interviews/common' },
    { id: 2, icon: '🧩', iconBg: 'from-emerald-500 to-teal-600', title: 'DSA Sheet', count: 'Top 250 Problems', to: '/mock-interviews/dsa' },
    { id: 3, icon: '🏗️', iconBg: 'from-sky-500 to-blue-600', title: 'System Design', count: 'Case Studies', to: '/mock-interviews/system-design' },
    { id: 4, icon: '👥', iconBg: 'from-rose-500 to-pink-600', title: 'HR Questions', count: 'Top 100 Questions', to: '/mock-interviews/hr' },
    { id: 5, icon: '🧮', iconBg: 'from-amber-500 to-orange-600', title: 'Aptitude Topics', count: 'All Topics', to: '/mock-interviews/aptitude' },
];

export const INTERVIEW_TIPS = [
    { id: 1, icon: '🔍', text: 'Research the company and role thoroughly.' },
    { id: 2, icon: '📝', text: 'Practice commonly asked questions.' },
    { id: 3, icon: '💬', text: 'Be confident and communicate clearly.' },
    { id: 4, icon: '📊', text: 'Take feedback seriously and improve.' },
];
