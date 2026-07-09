import { useState, useRef, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { FaChevronDown, FaGift, FaTrophy, FaMedal, FaTasks, FaAward, FaCrown, FaBrain, FaCode, FaDatabase, FaLightbulb, FaBug, FaRobot, FaMicrophoneAlt, FaFileAlt, FaBriefcase, FaChartPie, FaCog, FaHome } from 'react-icons/fa';
import { HiMenuAlt3 } from 'react-icons/hi';
import SearchBar from '../../ui/SearchBar/SearchBar';
import Avatar from '../../ui/Avatar/Avatar';
import LevelBadgeSVG from './LevelBadgeSVG';
import profileImg from '../../../assets/profile.jpg';


const StreakIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clipPath="url(#clip0_34001_2462)">
            <path fillRule="evenodd" clipRule="evenodd" d="M23.5795 20.6825C23.3165 26.9644 18.1426 31.977 11.7961 31.977C5.28126 31.977 8.28053e-06 26.5182 8.28053e-06 20.1809C8.28053e-06 19.3338 -0.0151761 17.641 1.25491 14.7848C2.015 13.0755 2.49174 12.0017 2.76079 11.0201C2.90862 10.4806 3.19612 9.62354 4.01569 11.0201C4.49896 11.8436 4.51766 13.028 4.51766 13.028C4.51766 13.028 6.31568 11.6482 7.52942 9.01227C9.30875 5.14805 7.88908 2.83816 7.40393 1.23188C7.23602 0.676211 7.13061 -0.32244 8.28236 0.10247C9.45595 0.535536 12.5586 2.7074 14.1804 4.99659C16.4951 8.26373 17.3177 11.3966 17.3177 11.3966C17.3177 11.3966 18.0588 10.4767 18.3216 9.51423C18.6184 8.42736 18.6228 7.35091 19.5764 8.51044C20.4833 9.61312 21.8302 11.6853 22.5882 13.6554C23.9647 17.233 23.5795 20.6825 23.5795 20.6825Z" fill="url(#paint0_linear_34001_2462)" />
            <path fillRule="evenodd" clipRule="evenodd" d="M11.7975 31.9779C7.29252 31.9779 3.64062 28.326 3.64062 23.8211C3.64062 21.1028 4.73603 19.4525 7.01581 17.2145C8.47551 15.7815 9.84172 14.0215 10.4224 12.8231C10.5367 12.5872 10.7968 11.3578 11.7999 12.7973C12.3261 13.5522 13.1509 14.8948 13.6798 16.0407C14.5917 18.0163 14.8093 19.9309 14.8093 19.9309C14.8093 19.9309 15.7029 19.4043 16.3151 18.0485C16.5125 17.6116 16.9116 15.9574 18.0272 17.6113C18.8458 18.8251 19.9703 21.0073 19.9544 23.8211C19.9544 28.326 16.3023 31.9779 11.7975 31.9779Z" fill="#FC9502" />
            <path fillRule="evenodd" clipRule="evenodd" d="M11.919 23.0625C13.0798 23.0625 13.0798 25.212 14.5543 28.0821C15.5361 29.9932 14.0675 31.9723 11.919 31.9723C9.77048 31.9723 8.65625 30.2306 8.65625 28.0821C8.65625 25.9337 10.7582 23.0625 11.919 23.0625Z" fill="#FCE202" />
        </g>
        <defs>
            <linearGradient id="paint0_linear_34001_2462" x1="11.8138" y1="32.0006" x2="11.8138" y2="0.0241635" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF4C0D" />
                <stop offset="1" stopColor="#FC9502" />
            </linearGradient>
            <clipPath id="clip0_34001_2462">
                <rect width="32" height="32" fill="white" />
            </clipPath>
        </defs>
    </svg>
);

const CoinIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 30C23.732 30 30 23.732 30 16C30 8.26801 23.732 2 16 2C8.26801 2 2 8.26801 2 16C2 23.732 8.26801 30 16 30Z" fill="#FBC02D" />
        <path d="M16 26C21.5228 26 26 21.5228 26 16C26 10.4772 21.5228 6 16 6C10.4772 6 6 10.4772 6 16C6 21.5228 10.4772 26 16 26Z" fill="#FFF59D" />
        <path d="M16.7531 15H15.2531C15.1205 15 14.9933 14.9473 14.8996 14.8536C14.8058 14.7598 14.7531 14.6326 14.7531 14.5C14.7531 14.3674 14.8058 14.2402 14.8996 14.1464C14.9933 14.0527 15.1205 14 15.2531 14H18.2531C18.5183 14 18.7727 13.8946 18.9602 13.7071C19.1478 13.5196 19.2531 13.2652 19.2531 13C19.2531 12.7348 19.1478 12.4804 18.9602 12.2929C18.7727 12.1054 18.5183 12 18.2531 12H17.0031V11C17.0031 10.7348 16.8978 10.4804 16.7102 10.2929C16.5227 10.1054 16.2683 10 16.0031 10C15.7379 10 15.4836 10.1054 15.296 10.2929C15.1085 10.4804 15.0031 10.7348 15.0031 11V12C14.3401 12.0332 13.7174 12.3283 13.272 12.8206C12.8266 13.3129 12.595 13.962 12.6281 14.625C12.6613 15.288 12.9565 15.9108 13.4487 16.3562C13.941 16.8016 14.5901 17.0332 15.2531 17H16.7531C16.8857 17 17.0129 17.0527 17.1067 17.1464C17.2004 17.2402 17.2531 17.3674 17.2531 17.5C17.2531 17.6326 17.2004 17.7598 17.1067 17.8536C17.0129 17.9473 16.8857 18 16.7531 18H13.7531C13.4879 18 13.2336 18.1054 13.046 18.2929C12.8585 18.4804 12.7531 18.7348 12.7531 19C12.7531 19.2652 12.8585 19.5196 13.046 19.7071C13.2336 19.8946 13.4879 20 13.7531 20H15.0031V21C15.0031 21.2652 15.1085 21.5196 15.296 21.7071C15.4836 21.8946 15.7379 22 16.0031 22C16.2683 22 16.5227 21.8946 16.7102 21.7071C16.8978 21.5196 17.0031 21.2652 17.0031 21V20C17.6662 19.9668 18.2889 19.6717 18.7343 19.1794C19.1797 18.6871 19.4113 18.038 19.3781 17.375C19.345 16.712 19.0498 16.0892 18.5575 15.6438C18.0652 15.1984 17.4162 14.9668 16.7531 15Z" fill="#FBC02D" />
    </svg>
);

const GemIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.3005 28.2673L0.739605 11.9509C0.439855 11.6144 0.419355 11.1273 0.689355 10.7665L5.93767 3.79375C6.1201 3.552 6.3826 3.42188 6.6861 3.42188H25.3131C25.6184 3.42188 25.8791 3.55206 26.0615 3.79375L31.3099 10.7666C31.5798 11.1273 31.5612 11.6144 31.2615 11.951L16.6987 28.2673C16.5144 28.4737 16.2761 28.5816 16.0006 28.5816C15.7232 28.5816 15.4849 28.4737 15.3006 28.2673H15.3005Z" fill="#1AB3FF" />
        <path d="M22.1029 11.375L16 28.5783C16.2756 28.5783 16.5138 28.4704 16.6982 28.264L31.2609 11.9477C31.4083 11.7823 31.4873 11.5803 31.4979 11.375H22.1029H22.1029Z" fill="#1A88FF" />
        <path d="M26.0651 3.79375C25.8826 3.552 25.6219 3.42188 25.3166 3.42188H19.7891L22.1069 11.3783H31.5019C31.5129 11.166 31.4506 10.9499 31.3134 10.7666L26.0651 3.79375Z" fill="#1A99FF" />
        <path d="M16.0032 28.5783L22.1061 11.375H9.89844L16.0032 28.5783Z" fill="#1A99FF" />
        <path d="M9.8954 11.3783L12.2133 3.42188H6.68578C6.38228 3.42188 6.11978 3.55206 5.93734 3.79375L0.688963 10.7666C0.551713 10.9499 0.489901 11.166 0.501338 11.3783H9.8954Z" fill="#1AC2FF" />
    </svg>
);

const CustomBellIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="54" y="54" width="54" height="54" rx="27" transform="rotate(180 54 54)" fill="#F2F6FA" />
        <path d="M27 25.3966C26.5558 25.3966 26.1875 25.0282 26.1875 24.5841V20.9766C26.1875 20.5324 26.5558 20.1641 27 20.1641C27.4442 20.1641 27.8125 20.5324 27.8125 20.9766V24.5841C27.8125 25.0391 27.4442 25.3966 27 25.3966Z" fill="#0F172A" />
        <path d="M27.0219 36.0463C24.2269 36.0463 21.4428 35.6021 18.7886 34.7138C17.8028 34.3888 17.0553 33.6846 16.7303 32.7963C16.4053 31.9079 16.5136 30.8896 17.0444 30.0013L18.4203 27.7046C18.7236 27.1954 18.9944 26.2421 18.9944 25.6463V23.3713C18.9944 18.9404 22.5911 15.3438 27.0219 15.3438C31.4528 15.3438 35.0494 18.9404 35.0494 23.3713V25.6463C35.0494 26.2313 35.3203 27.1954 35.6236 27.7046L36.9994 30.0013C37.5086 30.8463 37.5953 31.8538 37.2594 32.7746C36.9236 33.6954 36.1869 34.3996 35.2553 34.7138C32.6011 35.6129 29.8169 36.0463 27.0219 36.0463ZM27.0219 16.9796C23.4903 16.9796 20.6194 19.8504 20.6194 23.3821V25.6571C20.6194 26.5346 20.2728 27.8021 19.8178 28.5496L18.4419 30.8571C18.1603 31.3229 18.0953 31.8213 18.2578 32.2546C18.4203 32.6879 18.7886 33.0129 19.3086 33.1863C24.2919 34.8438 29.7736 34.8438 34.7569 33.1863C35.2228 33.0346 35.5803 32.6879 35.7428 32.2329C35.9161 31.7779 35.8619 31.2796 35.6128 30.8571L34.2369 28.5604C33.7819 27.8129 33.4353 26.5454 33.4353 25.6679V23.3929C33.4244 19.8504 30.5536 16.9796 27.0219 16.9796Z" fill="#0F172A" />
        <path d="M26.9981 38.8106C25.839 38.8106 24.7015 38.334 23.8781 37.5106C23.0548 36.6873 22.5781 35.5498 22.5781 34.3906H24.2031C24.2031 35.1273 24.5065 35.8423 25.0265 36.3623C25.5465 36.8823 26.2615 37.1856 26.9981 37.1856C28.5365 37.1856 29.7931 35.929 29.7931 34.3906H31.4181C31.4181 36.8281 29.4356 38.8106 26.9981 38.8106Z" fill="#0F172A" />
    </svg>
);

// Helper mapping paths to headers and icons for pages
const getPageHeader = (path) => {
    switch (path) {
        case '/xp-level':
            return {
                title: 'XP & Level',
                icon: <FaTrophy className="w-5 h-5 text-amber-400" />
            };
        case '/coins-wallet':
            return {
                title: 'Coins Wallet',
                icon: <FaCoins className="w-5 h-5 text-amber-500" />
            };
        case '/badges':
            return {
                title: 'Badges Showcase',
                icon: <FaMedal className="w-5 h-5 text-rose-500" />
            };
        case '/missions':
            return {
                title: 'Missions & Quests',
                icon: <FaTasks className="w-5 h-5 text-pink-400" />
            };
        case '/leaderboards':
            return {
                title: 'Global Leaderboards',
                icon: <FaAward className="w-5 h-5 text-amber-400" />
            };
        case '/streaks':
            return {
                title: 'Streak Details',
                icon: <FaFire className="w-5 h-5 text-orange-500" />
            };
        case '/rewards':
            return {
                title: 'Rewards Shop',
                icon: <FaGift className="w-5 h-5 text-orange-500" />
            };
        case '/hall-of-fame':
            return {
                title: 'Hall of Fame',
                icon: <FaCrown className="w-5 h-5 text-amber-400" />
            };
        case '/brain-gym':
            return {
                title: 'Brain Gym',
                icon: <FaBrain className="w-5 h-5 text-emerald-400" />
            };
        case '/coding-arena':
            return {
                title: 'Coding Arena',
                icon: <FaCode className="w-5 h-5 text-cyan-400" />
            };
        case '/sql-arena':
            return {
                title: 'SQL Arena',
                icon: <FaDatabase className="w-5 h-5 text-emerald-400" />
            };
        case '/aptitude-arena':
            return {
                title: 'Aptitude Arena',
                icon: <FaLightbulb className="w-5 h-5 text-amber-400" />
            };
        case '/debug-hero':
            return {
                title: 'Debug Hero',
                icon: <FaBug className="w-5 h-5 text-rose-500" />
            };
        case '/ai-coach':
            return {
                title: 'AI Coach',
                icon: <FaRobot className="w-5 h-5 text-indigo-400" />
            };
        case '/mock-interviews':
            return {
                title: 'Mock Interviews',
                icon: <FaMicrophoneAlt className="w-5 h-5 text-slate-400" />
            };
        case '/resume-builder':
            return {
                title: 'Resume Builder',
                icon: <FaFileAlt className="w-5 h-5 text-sky-400" />
            };
        case '/placements':
            return {
                title: 'Placements Portal',
                icon: <FaBriefcase className="w-5 h-5 text-violet-400" />
            };
        case '/reports':
            return {
                title: 'Performance Reports',
                icon: <FaChartPie className="w-5 h-5 text-slate-400" />
            };
        case '/settings':
            return {
                title: 'Account Settings',
                icon: <FaCog className="w-5 h-5 text-slate-400" />
            };
        case '/skills':
            return {
                title: 'Skill Progress',
                icon: <FaBrain className="w-5 h-5 text-emerald-400" />
            };
        default:
            return {
                title: 'Smart Education',
                icon: <FaTrophy className="w-5 h-5 text-amber-400" />
            };
    }
};

const StatChip = ({ icon: Icon, value, label, to }) => {
    const chipContent = (
        <div className="hidden md:flex items-center gap-2 select-none hover:opacity-80 transition-opacity">
            <Icon className="w-[22px] h-[22px] flex-shrink-0" />
            <div className="text-left leading-none">
                <span className="text-xs font-black text-[#1D1D42] block">{value}</span>
                <span className="text-[8px] text-gray-400 font-bold block mt-0.5">{label}</span>
            </div>
        </div>
    );

    return to ? (
        <Link to={to} className="cursor-pointer">
            {chipContent}
        </Link>
    ) : (
        chipContent
    );
};

const PAGE_TITLES = {
    '/dashboard': { title: 'Dashboard', subtitle: 'Welcome back! Ready to learn?', Icon: FaHome, iconBg: '#E8F5E9' },
    '/xp-level': { title: 'XP & Level', subtitle: 'Track your experience and growth.', Icon: FaTrophy, iconBg: '#FFF8E1' },
    '/coins-wallet': { title: 'Coins Wallet', subtitle: 'Your coins, your rewards. Earn, save and redeem!', Icon: CoinIcon, iconBg: '#FFF8E1' },
    '/badges': { title: 'Badges', subtitle: 'Showcase your achievements.', Icon: FaMedal, iconBg: '#FCE4EC' },
    '/missions': { title: 'Missions & Quests', subtitle: 'Complete missions to earn rewards.', Icon: FaTasks, iconBg: '#FCE4EC' },
    '/leaderboards': { title: 'Leaderboards', subtitle: 'See where you stand among peers.', Icon: FaAward, iconBg: '#FFF8E1' },
    '/streaks': { title: 'Streaks', subtitle: 'Keep your learning streak alive!', Icon: StreakIcon, iconBg: '#FFF3E0' },
    '/rewards': { title: 'Rewards', subtitle: 'Redeem your hard-earned points.', Icon: FaGift, iconBg: '#FFF3E0' },
    '/hall-of-fame': { title: 'Hall of Fame', subtitle: 'Legends who topped the charts.', Icon: FaCrown, iconBg: '#FFF8E1' },
    '/brain-gym': { title: 'Brain Gym', subtitle: 'Sharpen your mind with daily challenges.', Icon: FaBrain, iconBg: '#E8F5E9' },
    '/coding-arena': { title: 'Coding Arena', subtitle: 'Write, test and conquer code challenges.', Icon: FaCode, iconBg: '#E0F7FA' },
    '/sql-arena': { title: 'SQL Arena', subtitle: 'Master databases with real queries.', Icon: FaDatabase, iconBg: '#E8F5E9' },
    '/aptitude-arena': { title: 'Aptitude Arena', subtitle: 'Boost your problem-solving skills.', Icon: FaLightbulb, iconBg: '#FFF8E1' },
    '/debug-hero': { title: 'Debug Hero', subtitle: 'Find bugs. Fix them. Be the hero.', Icon: FaBug, iconBg: '#FCE4EC' },
    '/ai-coach': { title: 'AI Coach', subtitle: 'Get personalised AI-powered guidance.', Icon: FaRobot, iconBg: '#EDE7F6' },
    '/mock-interviews': { title: 'Mock Interviews', subtitle: 'Practice and ace your next interview.', Icon: FaMicrophoneAlt, iconBg: '#ECEFF1' },
    '/resume-builder': { title: 'Resume Builder', subtitle: 'Create a resume that stands out.', Icon: FaFileAlt, iconBg: '#E3F2FD' },
    '/placements': { title: 'Placements', subtitle: 'Your gateway to top opportunities.', Icon: FaBriefcase, iconBg: '#EDE7F6' },
    '/reports': { title: 'Reports & Analytics', subtitle: 'Deep-dive into your performance data.', Icon: FaChartPie, iconBg: '#ECEFF1' },
    '/settings': { title: 'Settings', subtitle: 'Manage your account preferences.', Icon: FaCog, iconBg: '#ECEFF1' },
    '/skills': { title: 'Skills', subtitle: 'Monitor and grow your skill set.', Icon: GemIcon, iconBg: '#E3F2FD' },
};

const Navbar = ({ onMenuToggle }) => {
    const location = useLocation();
    const [search, setSearch] = useState('');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    const pageInfo = PAGE_TITLES[location.pathname];
    const isDashboard = location.pathname === '/dashboard' || location.pathname === '/';
    const PageIcon = pageInfo?.Icon ?? null;

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <header
            className="flex items-center justify-between px-4 py-2 gap-4 bg-white border-b border-slate-100 sticky top-0 z-30"
            role="banner"
            style={{ minHeight: '64px' }}
        >
            {/* Left: hamburger and page title / greeting */}
            <div className="flex items-center gap-3 min-w-0">
                <button
                    onClick={onMenuToggle}
                    aria-label="Toggle menu"
                    className="text-slate-500 hover:text-primary-500 transition-colors p-1.5 rounded-lg hover:bg-slate-50 flex-shrink-0 cursor-pointer"
                >
                    <HiMenuAlt3 className="w-5 h-5" />
                </button>
                <div className="hidden lg:flex items-center gap-2.5 min-w-0 ml-1">
                    {isDashboard ? (
                        <div>
                            <h1 className="text-sm font-extrabold text-[#1D1D42] leading-tight">Good Morning, Rahul! 👋</h1>
                            <p className="text-[10px] text-slate-600 font-semibold mt-0.5 leading-none">Every XP you earn today brings you closer to your dreams.</p>
                        </div>
                    ) : (pageInfo && PageIcon) ? (
                        <>
                            {/* Page icon — SVG renders as its own circle, no wrapper needed */}
                            <PageIcon className="w-[26px] h-[26px] flex-shrink-0" />
                            {/* Page title */}
                            <h1 className="text-[15px] font-extrabold text-[#1D1D42] leading-none tracking-tight">
                                {pageInfo.title}
                            </h1>
                        </>
                    ) : null}
                </div>
            </div>

            {/* Center: search */}
            <div className="flex-1 max-w-sm hidden sm:block">
                <SearchBar
                    placeholder="Search for questions, skills, topics..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    onClear={() => setSearch('')}
                    shortcut="Ctrl+/"
                    size="sm"
                />
            </div>

            {/* Right: stats + notifications + user */}
            <div className="flex items-center gap-3 flex-shrink-0">
                <StatChip icon={StreakIcon} value="18" label="Day Streak" to="/streaks" />
                <StatChip icon={CoinIcon} value="7,840" label="Coins" to="/coins-wallet" />
                <StatChip icon={GemIcon} value="1,250" label="Gems" to="/rewards" />

                <button
                    aria-label="Notifications (8 unread)"
                    className="relative transition-transform active:scale-95 cursor-pointer flex-shrink-0"
                >
                    <CustomBellIcon className="w-[34px] h-[34px]" />
                    <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 rounded-full text-[8px] font-black text-white flex items-center justify-center border-2 border-white shadow-sm">
                        8
                    </span>
                </button>

                <div className="relative" ref={dropdownRef}>
                    <div
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 pl-0 ml-0 select-none cursor-pointer hover:opacity-90 transition-opacity"
                    >
                        <Avatar
                            src={profileImg}
                            name="Rahul Sharma"
                            size="sm"
                            online
                        />
                        <div className="hidden md:flex items-center gap-1">
                            <div className="text-left leading-none">
                                <p className="text-xs font-black text-[#1D1D42] leading-tight">Rahul Sharma</p>
                                <p className="text-[9px] text-gray-400 font-bold leading-tight mt-0.5">Level 24</p>
                            </div>
                            <FaChevronDown className={`w-2.5 h-2.5 text-slate-400 ml-1 cursor-pointer transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                        </div>
                    </div>

                    {isDropdownOpen && (
                        <div
                            className="absolute right-0 top-full mt-2.5 z-50 flex flex-col justify-between items-center bg-[#1D0967] border border-indigo-950/80 rounded-lg shadow-xl shadow-black/40 animate-scale-up level-card-dark"
                            style={{
                                width: '203px',
                                height: '344px',
                                padding: '16px 12px 14px 12px',
                                boxSizing: 'border-box',
                            }}
                        >
                            <h4 className="text-[10px] text-white/90 font-black tracking-widest text-center uppercase leading-none select-none">
                                YOUR CURRENT LEVEL
                            </h4>

                            {/* Badge Container */}
                            <Link
                                to="/xp-level"
                                onClick={() => setIsDropdownOpen(false)}
                                className="w-[160px] h-[160px] flex items-center justify-center relative select-none hover:scale-105 transition-transform"
                            >
                                <LevelBadgeSVG className="max-w-[136px] max-h-[136px]" />
                            </Link>

                            {/* Stats */}
                            <div className="flex flex-col items-center gap-1">
                                <p className="text-xs font-bold text-white leading-tight select-none">Among 5,842 Learners</p>
                                <p className="text-[10px] font-semibold text-slate-400/80 leading-tight select-none">Level 24</p>
                            </div>

                            {/* Level Benefits Button */}
                            <Link
                                to="/xp-level"
                                onClick={() => setIsDropdownOpen(false)}
                                className="flex items-center justify-center gap-1 bg-[#3B16AE] hover:bg-[#461cd1] active:scale-[0.97] text-white text-[10.5px] font-extrabold rounded-lg transition-all cursor-pointer select-none"
                                style={{
                                    width: '179px',
                                    height: '30px',
                                    paddingTop: '9px',
                                    paddingRight: '28px',
                                    paddingBottom: '9px',
                                    paddingLeft: '28px',
                                    boxSizing: 'border-box',
                                    border: 'none',
                                    textAlign: 'center'
                                }}
                            >
                                <FaGift className="w-3.5 h-3.5 flex-shrink-0" />
                                <span className="leading-none mt-0.5">Level Benefits</span>
                            </Link>
                        </div>
                    )}
                </div>
            </div >
        </header >
    );
};

export default Navbar;
