export const USER_BALANCES = {
    availableCoins: 7840,
    gemsBalance: 1250,
    rewardsRedeemed: 32,
};

export const REWARDS_PROGRESS = {
    level: 24,
    currentXp: 18450,
    nextLevelXp: 20000,
    requiredXp: 1550,
    nextRewardTitle: 'Level 25 Reward',
    nextRewardDesc: 'Earn 1,550 more XP to unlock',
};

export const REWARDS_CATEGORIES = [
    { id: 'all', label: 'All Rewards', count: 28 },
    { id: 'vouchers', label: 'Vouchers & Coupons', count: 10 },
    { id: 'courses', label: 'Learning & Courses', count: 6 },
    { id: 'gadgets', label: 'Gadgets & Accessories', count: 5 },
    { id: 'merch', label: 'Merchandise', count: 4 },
    { id: 'giftcards', label: 'Gift Cards', count: 3 },
    { id: 'experiences', label: 'Experiences', count: 2 },
    { id: 'premium', label: 'Premium Features', count: 3 },
];

export const SORT_OPTIONS = [
    { id: 'popular', label: 'Popular' },
    { id: 'low-to-high', label: 'Low to High Coins' },
    { id: 'high-to-low', label: 'High to Low Coins' },
    { id: 'newest', label: 'Newest First' },
];

export const REWARDS_ITEMS = [
    {
        id: 1,
        title: 'Amazon Voucher',
        description: '₹100 Amazon Pay Balance',
        category: 'vouchers',
        cost: 2500,
        status: 'In Stock',
        isPopular: false,
    },
    {
        id: 2,
        title: 'Google Play Gift Card',
        description: '₹100 Google Play Balance',
        category: 'vouchers',
        cost: 2500,
        status: 'In Stock',
        isPopular: false,
    },
    {
        id: 3,
        title: 'Myntra Voucher',
        description: '₹200 Myntra Voucher',
        category: 'vouchers',
        cost: 4000,
        status: 'In Stock',
        isPopular: false,
    },
    {
        id: 4,
        title: 'Flipkart Voucher',
        description: '₹200 Flipkart Voucher',
        category: 'vouchers',
        cost: 4000,
        status: 'In Stock',
        isPopular: false,
    },
    {
        id: 5,
        title: 'Data Structures Course',
        description: 'Complete DSA Course',
        category: 'courses',
        cost: 7500,
        status: 'In Stock',
        isPopular: true,
    },
    {
        id: 6,
        title: 'Premium Membership',
        description: '30 Days Premium Access',
        category: 'premium',
        cost: 5000,
        status: 'In Stock',
        isPopular: false,
    },
    {
        id: 7,
        title: 'Noise Headphones',
        description: 'Noise Ultra Headphones',
        category: 'gadgets',
        cost: 12000,
        status: 'Only 5 left',
        isPopular: false,
    },
    {
        id: 8,
        title: 'Boat Smart Watch',
        description: 'Boat Wave Sigma',
        category: 'gadgets',
        cost: 15000,
        status: 'Only 3 left',
        isPopular: false,
    },
    {
        id: 9,
        title: 'Resume Review',
        description: 'AI Powered Resume Review',
        category: 'courses',
        cost: 1500,
        status: 'Unlimited',
        isPopular: false,
    },
    {
        id: 10,
        title: 'LinkedIn Premium',
        description: '1 Month LinkedIn Premium',
        category: 'premium',
        cost: 3500,
        status: 'In Stock',
        isPopular: false,
    },
];

export const WHY_REDEEM = [
    {
        id: 'motivated',
        title: 'Stay Motivated',
        description: 'Rewards keep you motivated to learn more.',
    },
    {
        id: 'earn',
        title: 'Learn & Earn',
        description: 'More XP, more coins, more rewards!',
    },
    {
        id: 'useful',
        title: 'Useful Rewards',
        description: 'Get access to premium learning & products.',
    },
    {
        id: 'real',
        title: 'Real Value',
        description: 'Redeem rewards that add real value to you.',
    },
];
