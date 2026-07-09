export const SETTINGS_SHORTCUTS = [
    {
        id: 'security',
        label: 'Account Security',
        description: 'Secure your account',
        iconBg: 'from-purple-500/25 to-indigo-600/20 text-purple-400',
        iconType: 'security',
    },
    {
        id: 'notifications',
        label: 'Notifications',
        description: 'Manage alerts',
        iconBg: 'from-blue-500/25 to-sky-600/20 text-sky-400',
        iconType: 'notifications',
    },
    {
        id: 'appearance',
        label: 'Appearance',
        description: 'Customize theme',
        iconBg: 'from-emerald-500/25 to-teal-600/20 text-emerald-400',
        iconType: 'appearance',
    },
    {
        id: 'privacy',
        label: 'Privacy',
        description: 'Control your data',
        iconBg: 'from-amber-500/25 to-orange-600/20 text-amber-400',
        iconType: 'privacy',
    },
    {
        id: 'language',
        label: 'Language',
        description: 'Choose language',
        iconBg: 'from-indigo-500/25 to-purple-600/20 text-indigo-400',
        iconType: 'language',
    },
];

export const SETTINGS_NAV_ITEMS = [
    { id: 'profile', label: 'Profile Settings', description: 'Manage your personal details', iconType: 'profile' },
    { id: 'security', label: 'Account Security', description: 'Password and 2FA settings', iconType: 'security' },
    { id: 'notifications', label: 'Notifications', description: 'Manage your notifications', iconType: 'notifications' },
    { id: 'appearance', label: 'Appearance', description: 'Theme and display preferences', iconType: 'appearance' },
    { id: 'privacy', label: 'Privacy & Data', description: 'Manage your privacy settings', iconType: 'privacy' },
    { id: 'language', label: 'Language', description: 'Choose your preferred language', iconType: 'language' },
    { id: 'accounts', label: 'Connected Accounts', description: 'Manage third-party accounts', iconType: 'accounts' },
    { id: 'billing', label: 'Billing & Subscription', description: 'Manage subscription and billing', iconType: 'billing' },
    { id: 'help', label: 'Help & Support', description: 'Get help and contact support', iconType: 'help' },
    { id: 'logout', label: 'Logout', description: 'Sign out from your account', iconType: 'logout', isDanger: true },
];

export const DEFAULT_PROFILE = {
    fullName: 'Rahul Sharma',
    username: 'rahul_sharma24',
    email: 'rahul.sharma@example.com',
    phone: '+91 98765 43210',
    bio: 'Passionate learner and developer. Always eager to learn new things and achieve goals.',
    dob: '15 March 2001',
    gender: 'Male',
    location: 'Indore, India',
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
};

export const DEFAULT_NOTIFICATIONS = {
    emailNotifications: true,
    pushNotifications: true,
    courseUpdates: true,
    promoOffers: false,
};

export const DEFAULT_APPEARANCE = {
    themeMode: 'Light',
    primaryColor: 'Purple',
    fontSize: 'Medium',
    compactMode: false,
};

export const SECURITY_ITEMS = [
    { id: 'pwd', label: 'Password', status: 'Last changed 20 Apr 2025', buttonText: 'Change' },
    { id: '2fa', label: 'Two-Factor Authentication', status: 'Enabled', buttonText: 'Manage' },
    { id: 'sessions', label: 'Active Sessions', status: '3 active sessions', buttonText: 'View' },
    { id: 'history', label: 'Login History', status: 'See recent activity', buttonText: 'View' },
];

export const CONNECTED_ACCOUNTS = [
    { id: 'google', name: 'Google', status: 'Connected', isConnected: true },
    { id: 'github', name: 'GitHub', status: 'Connected', isConnected: true },
    { id: 'linkedin', name: 'LinkedIn', status: 'Not Connected', isConnected: false },
    { id: 'microsoft', name: 'Microsoft', status: 'Not Connected', isConnected: false },
];
