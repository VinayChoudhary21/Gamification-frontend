export const PLACEMENT_STATS = {
    totalOpportunities: {
        value: '248',
        label: 'Total Opportunities',
        change: '↑ 32 new this week',
        isPositive: true,
    },
    applicationsApplied: {
        value: '32',
        label: 'Applications Applied',
        change: '↑ 6 this week',
        isPositive: true,
    },
    shortlisted: {
        value: '12',
        label: 'Shortlisted',
        change: '↑ 3 this week',
        isPositive: true,
    },
    interviews: {
        value: '8',
        label: 'Interviews',
        change: '2 Scheduled',
        isPositive: null,
    },
    offersReceived: {
        value: '5',
        label: 'Offers Received',
        change: 'Congratulations! 🚀',
        isPositive: null,
    },
};

export const PROGRESS_BREAKDOWN = [
    { name: 'Profile Completion', value: 100, color: '#10b981' }, // green
    { name: 'Skills Assessment', value: 85, color: '#5d72ff' },    // blue
    { name: 'Aptitude Tests', value: 80, color: '#f59e0b' },       // orange
    { name: 'Mock Interviews', value: 70, color: '#a855f7' },      // purple
    { name: 'Applications', value: 60, color: '#06b6d4' },         // teal
];

export const STATUS_BREAKDOWN = [
    { name: 'Applied', value: 32, percentage: 42, color: '#10b981' },     // green
    { name: 'Shortlisted', value: 12, percentage: 16, color: '#5d72ff' }, // blue
    { name: 'Interview', value: 8, percentage: 10, color: '#f59e0b' },    // orange
    { name: 'Offer', value: 5, percentage: 6, color: '#a855f7' },         // purple
    { name: 'Rejected', value: 19, percentage: 25, color: '#ec4899' },    // pink/red
];

export const LATEST_JOBS = [
    {
        id: 1,
        role: 'Software Engineer',
        subRole: 'Full Stack Development',
        company: 'TCS',
        experience: '0 - 2 Yrs',
        location: 'Pune',
        postedOn: '07 May 2025',
    },
    {
        id: 2,
        role: 'Backend Developer',
        subRole: 'Java, Spring Boot',
        company: 'Infosys',
        experience: '1 - 3 Yrs',
        location: 'Bangalore',
        postedOn: '06 May 2025',
    },
    {
        id: 3,
        role: 'Frontend Developer',
        subRole: 'React, JavaScript',
        company: 'Wipro',
        experience: '0 - 2 Yrs',
        location: 'Hyderabad',
        postedOn: '06 May 2025',
    },
    {
        id: 4,
        role: 'Data Analyst',
        subRole: 'SQL, Python, Power BI',
        company: 'Deloitte',
        experience: '0 - 2 Yrs',
        location: 'Gurugram',
        postedOn: '05 May 2025',
    },
    {
        id: 5,
        role: 'QA Engineer',
        subRole: 'Manual, Automation',
        company: 'Capgemini',
        experience: '0 - 1 Yrs',
        location: 'Mumbai',
        postedOn: '04 May 2025',
    },
];

export const ANNOUNCEMENTS = [
    {
        id: 1,
        title: 'TCS Ninja Hiring 2025',
        description: 'Registration open for 2025 batch.',
        deadline: 'Apply by 15 May 2025',
        company: 'TCS',
    },
    {
        id: 2,
        title: 'Infosys Springboard',
        description: 'Off-campus drive for 2025 batch.',
        deadline: 'Apply by 20 May 2025',
        company: 'Infosys',
    },
    {
        id: 3,
        title: 'Wipro Elite National Talent Hunt',
        description: 'Multiple roles available.',
        deadline: 'Apply by 18 May 2025',
        company: 'Wipro',
    },
];

export const UPCOMING_INTERVIEWS = [
    {
        id: 1,
        company: 'TCS',
        type: 'Technical Interview',
        date: '09 May 2025, 10:00 AM',
        status: 'Online',
    },
    {
        id: 2,
        company: 'Infosys',
        type: 'HR Interview',
        date: '10 May 2025, 02:00 PM',
        status: 'Online',
    },
    {
        id: 3,
        company: 'Wipro',
        type: 'Technical Interview',
        date: '12 May 2025, 11:00 AM',
        status: 'Online',
    },
    {
        id: 4,
        company: 'Capgemini',
        type: 'Technical + HR',
        date: '14 May 2025, 03:00 PM',
        status: 'Online',
    },
    {
        id: 5,
        company: 'Accenture',
        type: 'HR Interview',
        date: '16 May 2025, 01:00 PM',
        status: 'Online',
    },
];

export const RECRUITERS = [
    { id: 'tcs', label: 'TCS' },
    { id: 'infosys', label: 'Infosys' },
    { id: 'wipro', label: 'Wipro' },
    { id: 'accenture', label: 'Accenture' },
    { id: 'capgemini', label: 'Capgemini' },
    { id: 'cognizant', label: 'Cognizant' },
];

export const PLACEMENT_TIPS = [
    'Keep your resume updated and ATS friendly.',
    'Practice regularly in Coding Arena and Aptitude Arena.',
    'Take mock interviews to boost your confidence.',
    'Apply consistently and track your applications.',
];
