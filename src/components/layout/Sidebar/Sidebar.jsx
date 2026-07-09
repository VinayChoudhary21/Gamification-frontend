import { NavLink } from 'react-router-dom';
import {
    FaHome, FaTrophy, FaCoins, FaMedal, FaTasks, FaAward, FaFire,
    FaGift, FaCrown, FaBrain, FaCode, FaDatabase, FaLightbulb,
    FaBug, FaRobot, FaMicrophoneAlt, FaFileAlt, FaBriefcase,
    FaChartPie, FaCog,
} from 'react-icons/fa';
import { HiMenuAlt3 } from 'react-icons/hi';
import Button from '../../ui/Button/Button';

const NAV_SECTIONS = [
    {
        label: 'MAIN',
        items: [
            { to: '/dashboard', icon: FaHome, label: 'Dashboard', colorClass: 'text-white' },
            { to: '/xp-level', icon: FaTrophy, label: 'XP & Level', colorClass: 'text-amber-400' },
            { to: '/coins-wallet', icon: FaCoins, label: 'Coins Wallet', colorClass: 'text-amber-500' },
            { to: '/badges', icon: FaMedal, label: 'Badges', colorClass: 'text-rose-500' },
            { to: '/missions', icon: FaTasks, label: 'Missions & Quests', colorClass: 'text-pink-400' },
            { to: '/leaderboards', icon: FaAward, label: 'Leaderboards', colorClass: 'text-amber-400' },
            { to: '/streaks', icon: FaFire, label: 'Streaks', colorClass: 'text-orange-500' },
            { to: '/rewards', icon: FaGift, label: 'Rewards', colorClass: 'text-orange-500' },
            { to: '/hall-of-fame', icon: FaCrown, label: 'Hall of Fame', colorClass: 'text-amber-400' },
        ],
    },
    {
        label: 'LEARNING ARENA',
        items: [
            { to: '/brain-gym', icon: FaBrain, label: 'Brain Gym', colorClass: 'text-emerald-400' },
            { to: '/coding-arena', icon: FaCode, label: 'Coding Arena', colorClass: 'text-cyan-400' },
            { to: '/sql-arena', icon: FaDatabase, label: 'SQL Arena', colorClass: 'text-emerald-400' },
            { to: '/aptitude-arena', icon: FaLightbulb, label: 'Aptitude Arena', colorClass: 'text-amber-400' },
            { to: '/debug-hero', icon: FaBug, label: 'Debug Hero', colorClass: 'text-rose-500' },
            { to: '/ai-coach', icon: FaRobot, label: 'AI Coach', colorClass: 'text-indigo-400' },
        ],
    },
    {
        label: 'CAREER',
        items: [
            { to: '/mock-interviews', icon: FaMicrophoneAlt, label: 'Mock Interviews', colorClass: 'text-slate-400' },
            { to: '/resume-builder', icon: FaFileAlt, label: 'Resume Builder', colorClass: 'text-sky-400' },
            { to: '/placements', icon: FaBriefcase, label: 'Placements', colorClass: 'text-violet-400' },
        ],
    },
    {
        label: 'MORE',
        items: [
            { to: '/reports', icon: FaChartPie, label: 'Reports & Analytics', colorClass: 'text-slate-400' },
            { to: '/settings', icon: FaCog, label: 'Settings', colorClass: 'text-slate-400' },
        ],
    },
];

const LogoIcon = () => (
    <svg className="w-8 h-8 flex-shrink-0 drop-shadow" viewBox="0 0 64 64" fill="none">
        {/* Layer 3 - Top diamond (Purple) */}
        <path d="M32 8 L54 18 L32 28 L10 18 Z" fill="#6C3EF4" />
        <path d="M32 8 L54 18 L32 28 L10 18 Z" fill="#ffffff" opacity="0.1" />

        {/* Center white dot on top of cap */}
        <circle cx="32" cy="18" r="1.5" fill="#ffffff" />

        {/* Layer 2 - Middle diamond (Cyan-Blue stack) */}
        <path d="M12 23 L32 32 L52 23 L52 28 L32 37 L12 28 Z" fill="#00d2ff" />
        <path d="M12 23 L32 32 L52 23 L52 28 L32 37 L12 28 Z" fill="#ffffff" opacity="0.1" />

        {/* Layer 1 - Bottom diamond (Purple stack) */}
        <path d="M14 32 L32 40 L50 32 L50 37 L32 46 L14 37 Z" fill="#5845f6" />

        {/* Hanging Tassel */}
        <path d="M52 19.5 L58 31" stroke="#fbbf24" strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="56,31 60,31 58,34" fill="#fbbf24" />
        <circle cx="58" cy="31" r="1.2" fill="#fbbf24" />
    </svg>
);

const RocketIllustration = () => (
    <svg className="w-10 h-16 flex-shrink-0 animate-bounce-slow select-none" viewBox="0 0 60 100" fill="none">
        {/* Flame trail */}
        <path d="M30 65 C20 75, 20 90, 30 100 C40 90, 40 75, 30 65 Z" fill="#ef4444" />
        <path d="M30 70 C24 78, 24 88, 30 95 C36 88, 36 78, 30 70 Z" fill="#f97316" />
        <path d="M30 75 C27 80, 27 86, 30 90 C33 86, 33 80, 30 75 Z" fill="#f59e0b" />

        {/* Fins */}
        <path d="M15 65 C15 50, 10 50, 5 60 C5 70, 20 70, 20 65 Z" fill="#ef4444" />
        <path d="M45 65 C45 50, 50 50, 55 60 C55 70, 40 70, 40 65 Z" fill="#ef4444" />
        <path d="M30 15 L15 45 L45 45 Z" fill="#3b82f6" />

        {/* Rocket Body */}
        <rect x="20" y="25" width="20" height="42" rx="10" fill="#e2e8f0" />
        <path d="M20 35 L30 12 L40 35 Z" fill="#ef4444" />

        {/* Window */}
        <circle cx="30" cy="38" r="4" fill="#3b82f6" stroke="#94a3b8" strokeWidth="1.5" />
        <circle cx="30" cy="38" r="2" fill="#93c5fd" />
    </svg>
);

const SidebarNavItem = ({ to, icon: Icon, label, colorClass, collapsed }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2 rounded-[8px] text-xs font-semibold transition-all duration-150 cursor-pointer
      ${isActive ? 'bg-[#6B3FE7] text-white shadow-lg shadow-[#6B3FE7]/30' : 'text-[#94a3b8] hover:text-white hover:bg-[#1a2050]'}
      ${collapsed ? 'justify-center' : ''}`
        }
        aria-label={label}
        title={collapsed ? label : undefined}
    >
        {({ isActive }) => (
            <>
                <Icon
                    className={`w-4 h-4 flex-shrink-0 transition-colors
                        ${isActive ? 'text-white' : colorClass || 'text-gray-400'}`}
                />
                {!collapsed && (
                    <span className="truncate flex-1">{label}</span>
                )}
                {!collapsed && isActive && (
                    <svg className="w-3 h-3 text-white flex-shrink-0 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                )}
            </>
        )}
    </NavLink>
);

const Sidebar = ({ collapsed, onToggle }) => (
    <aside
        className={`fixed left-0 top-0 h-screen bg-[#0f1235] border-r border-[#1c2448] flex flex-col z-40 transition-all duration-300 ${collapsed ? 'w-16' : 'w-52'}`}
        aria-label="Sidebar navigation"
    >
        {/* Logo */}
        <div className={`flex items-center gap-2.5 p-4 border-b border-[#1c2448] flex-shrink-0 ${collapsed ? 'justify-center' : ''}`}>
            {!collapsed ? (
                <>
                    <LogoIcon />
                    <div className="min-w-0 select-none ml-1">
                        <div className="text-sm font-black text-white leading-none tracking-wide">SMART</div>
                        <div className="text-[10px] font-black text-primary-500 leading-none mt-1 tracking-wider">EDUCATION</div>
                    </div>
                    <button onClick={onToggle} aria-label="Collapse sidebar"
                        className="ml-auto text-gray-500 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-[#1a2050] flex-shrink-0 cursor-pointer">
                        <HiMenuAlt3 className="w-4 h-4" />
                    </button>
                </>
            ) : (
                <button onClick={onToggle} aria-label="Expand sidebar"
                    className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer">
                    <LogoIcon />
                </button>
            )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-4 min-h-0">
            {NAV_SECTIONS.map((section, i) => (
                <div key={i}>
                    {!collapsed && section.label && (
                        <p className="text-[9px] font-extrabold text-[#7c3aed] uppercase tracking-widest px-3 mb-1.5">
                            {section.label}
                        </p>
                    )}
                    <div className="space-y-0.5">
                        {section.items.map((item) => (
                            <SidebarNavItem key={item.to} {...item} collapsed={collapsed} />
                        ))}
                    </div>
                </div>
            ))}
        </nav>

        {/* Go Premium Card */}
        {!collapsed && (
            <div className="p-3 border-t border-[#1c2448] flex-shrink-0">
                <div className="relative overflow-hidden bg-gradient-to-br from-primary-950/40 via-indigo-950/20 to-transparent border border-primary-500/20 rounded-2xl p-3.5 flex items-center gap-3 shadow-lg">
                    {/* Rocket Illustration */}
                    <RocketIllustration />

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-black text-white">Go Premium</span>
                        </div>
                        <p className="text-[8.5px] text-gray-500 font-bold leading-normal">
                            Unlock premium tests, AI feedback and exclusive rewards!
                        </p>
                        <Button variant="primary" size="xs" className="w-full font-bold text-[9px] py-1.5 rounded-xl shadow-md shadow-primary-500/10">
                            Upgrade Now
                        </Button>
                    </div>
                </div>
            </div>
        )}
    </aside>
);

export default Sidebar;
export { LogoIcon, RocketIllustration };
