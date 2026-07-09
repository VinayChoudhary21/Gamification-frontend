export const RESUME_STATS = {
    resumesCreated: {
        value: '3',
        label: 'Resumes Created',
        change: '2 Updated this month',
        isPositive: null,
    },
    profileViews: {
        value: '156',
        label: 'Profile Views',
        change: '↑ 18% from last month',
        isPositive: true,
    },
    downloads: {
        value: '42',
        label: 'Downloads',
        change: '↑ 12% from last month',
        isPositive: true,
    },
    resumeScore: {
        value: '78%',
        label: 'Resume Score',
        change: 'Keep improving!',
        isPositive: null,
    },
    jobApplications: {
        value: '12',
        label: 'Job Applications',
        change: 'This month',
        isPositive: null,
    },
};

export const STEPS = [
    {
        id: 1,
        title: 'Choose Template',
        description: 'Pick a professional template',
        status: 'active',
    },
    {
        id: 2,
        title: 'Add Information',
        description: 'Fill in your details, experience & skills',
        status: 'pending',
    },
    {
        id: 3,
        title: 'Customize',
        description: 'Adjust layout, colors and sections',
        status: 'pending',
    },
    {
        id: 4,
        title: 'Preview & Download',
        description: 'Review and download your resume',
        status: 'pending',
    },
];

export const RESUME_SECTIONS = [
    {
        id: 'personal',
        title: 'Personal Information',
        description: 'Add your name, contact details and professional summary',
        status: 'Completed',
        percent: 100,
    },
    {
        id: 'education',
        title: 'Education',
        description: 'Add your educational background and certifications',
        status: 'Completed',
        percent: 100,
    },
    {
        id: 'experience',
        title: 'Work Experience',
        description: 'Add your work experience and achievements',
        status: 'Completed',
        percent: 100,
    },
    {
        id: 'skills',
        title: 'Skills',
        description: 'Add your technical and soft skills',
        status: '80% Complete',
        percent: 80,
    },
    {
        id: 'projects',
        title: 'Projects',
        description: 'Add your projects and portfolio',
        status: '60% Complete',
        percent: 60,
    },
    {
        id: 'achievements',
        title: 'Achievements',
        description: 'Add awards, achievements and extracurricular activities',
        status: '50% Complete',
        percent: 50,
    },
];

export const TEMPLATES = [
    { id: 'modern', label: 'Modern', checked: true },
    { id: 'professional', label: 'Professional', checked: false },
    { id: 'creative', label: 'Creative', checked: false },
    { id: 'minimal', label: 'Minimal', checked: false },
    { id: 'executive', label: 'Executive', checked: false },
];

export const RESUME_PREVIEW = {
    name: 'Rahul Sharma',
    title: 'Software Engineer',
    contact: {
        email: 'rahul@example.com',
        phone: '+91 98765 43210',
        location: 'Indore, India',
        linkedin: 'linkedin.com/in/rahulsharma',
        github: 'github.com/rahulsharma',
    },
    summary: 'Motivated Software Engineer with 3+ years of experience in developing scalable web applications using Java, Spring Boot, and React. Passionate about building efficient solutions and learning new technologies.',
    experience: {
        role: 'Software Engineer',
        company: 'Dollop Infotech Pvt. Ltd., Indore',
        period: 'Jan 2023 - Present',
        achievements: [
            'Developed and maintained scalable web applications using Spring Boot and React.',
            'Collaborated with cross-functional teams to deliver high-quality solutions.',
            'Improved application performance by 30% through optimization.',
        ],
    },
    education: {
        degree: 'Bachelor of Technology in Computer Science',
        school: 'RGPV University, Bhopal',
        period: '2020 - 2023',
        details: 'CGPA: 8.2 / 10',
    },
    skills: ['Java', 'Spring Boot', 'React', 'MySQL', 'JavaScript', 'Git', 'REST APIs'],
    projects: {
        name: 'E-Commerce Web Application',
        desc: 'A full-stack e-commerce platform with payment integration and admin dashboard.',
        tech: 'Spring Boot, React, MySQL, Razorpay',
    },
};

export const SUGGESTIONS = [
    {
        id: 1,
        title: 'Add more achievements',
        description: 'Adding achievements can increase your chances by 25%',
        actionLabel: 'Improve',
    },
    {
        id: 2,
        title: 'Add project links',
        description: 'Including project links makes your resume more strong',
        actionLabel: 'Improve',
    },
    {
        id: 3,
        title: 'Optimize keywords',
        description: 'Add relevant keywords to pass ATS',
        actionLabel: 'Improve',
    },
];
