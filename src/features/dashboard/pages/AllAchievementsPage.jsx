import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FaArrowLeft, FaSearch, FaTrophy, FaStar,
    FaFire, FaCheckCircle, FaChevronUp, FaFilter
} from 'react-icons/fa';

// ── Extended Achievements Data ───────────────────────────────
const ALL_ACHIEVEMENTS = [
    // Today
    {
        id: 1,
        title: 'Earned "Code Master" Badge',
        desc: 'Solved 50 problems in Coding Arena to unlock this elite badge.',
        time: '2 hours ago',
        xp: '+200 XP',
        icon: '🏅',
        category: 'Badge',
        color: 'bg-purple-50 text-purple-600 border-purple-100',
        xpRaw: 200,
        group: 'Today',
    },
    {
        id: 2,
        title: 'Reached Level 24',
        desc: 'Accumulated enough XP to level up to Pro Learner status.',
        time: '5 hours ago',
        xp: '+500 XP',
        icon: '⬆️',
        category: 'Level Up',
        color: 'bg-amber-50 text-amber-600 border-amber-100',
        xpRaw: 500,
        group: 'Today',
    },
    // Yesterday
    {
        id: 3,
        title: 'Completed "Array Challenge"',
        desc: 'Finished all 10 problems in the Array challenge series.',
        time: '1 day ago',
        xp: '+200 XP',
        icon: '✅',
        category: 'Challenge',
        color: 'bg-sky-50 text-sky-600 border-sky-100',
        xpRaw: 200,
        group: 'Yesterday',
    },
    {
        id: 4,
        title: '7 Days Streak Completed!',
        desc: 'Maintained a daily learning streak for 7 consecutive days.',
        time: '1 day ago',
        xp: '+150 XP',
        icon: '🔥',
        category: 'Streak',
        color: 'bg-rose-50 text-rose-600 border-rose-100',
        xpRaw: 150,
        group: 'Yesterday',
    },
    {
        id: 5,
        title: 'Submitted SQL Assignment',
        desc: 'Submitted a complex JOIN query assignment ahead of the deadline.',
        time: '1 day ago',
        xp: '+120 XP',
        icon: '📝',
        category: 'Assignment',
        color: 'bg-blue-50 text-blue-600 border-blue-100',
        xpRaw: 120,
        group: 'Yesterday',
    },
    // This Week
    {
        id: 6,
        title: 'Earned "SQL Expert" Badge',
        desc: 'Solved 30 advanced SQL queries demonstrating expert-level proficiency.',
        time: '3 days ago',
        xp: '+200 XP',
        icon: '🥇',
        category: 'Badge',
        color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        xpRaw: 200,
        group: 'This Week',
    },
    {
        id: 7,
        title: 'Top 10 in Weekly Leaderboard',
        desc: 'Ranked #8 in the weekly XP leaderboard among all learners.',
        time: '4 days ago',
        xp: '+300 XP',
        icon: '🏆',
        category: 'Leaderboard',
        color: 'bg-orange-50 text-orange-600 border-orange-100',
        xpRaw: 300,
        group: 'This Week',
    },
    {
        id: 8,
        title: 'Completed Brain Gym Workout',
        desc: 'Finished a full 5-exercise mental workout session in Brain Gym.',
        time: '4 days ago',
        xp: '+80 XP',
        icon: '🧠',
        category: 'Challenge',
        color: 'bg-pink-50 text-pink-600 border-pink-100',
        xpRaw: 80,
        group: 'This Week',
    },
    {
        id: 9,
        title: 'Attended Live Session',
        desc: 'Participated in a live coding session for 1 full hour.',
        time: '5 days ago',
        xp: '+100 XP',
        icon: '📺',
        category: 'Learning',
        color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
        xpRaw: 100,
        group: 'This Week',
    },
    // This Month
    {
        id: 10,
        title: 'Earned "Streak Champion" Badge',
        desc: 'Maintained a 18-day consecutive learning streak.',
        time: '13 days ago',
        xp: '+300 XP',
        icon: '🛡️',
        category: 'Badge',
        color: 'bg-violet-50 text-violet-600 border-violet-100',
        xpRaw: 300,
        group: 'This Month',
    },
    {
        id: 11,
        title: 'Mock Interview Completed',
        desc: 'Completed a full 45-minute technical mock interview session.',
        time: '15 days ago',
        xp: '+250 XP',
        icon: '🎤',
        category: 'Learning',
        color: 'bg-teal-50 text-teal-600 border-teal-100',
        xpRaw: 250,
        group: 'This Month',
    },
    {
        id: 12,
        title: 'Solved 100 Problems Milestone',
        desc: 'Hit the 100 total problems solved milestone across all arenas.',
        time: '20 days ago',
        xp: '+500 XP',
        icon: '💯',
        category: 'Milestone',
        color: 'bg-yellow-50 text-yellow-600 border-yellow-100',
        xpRaw: 500,
        group: 'This Month',
    },
];

const CATEGORIES = ['All', 'Badge', 'Challenge', 'Level Up', 'Streak', 'Leaderboard', 'Learning', 'Milestone', 'Assignment'];

const CATEGORY_ICONS = {
    Badge: '🏅', Challenge: '✅', 'Level Up': '⬆️', Streak: '🔥',
    Leaderboard: '🏆', Learning: '📚', Milestone: '💯', Assignment: '📝',
};

// ── Stat Card ─────────────────────────────────────────────────
const StatCard = ({ icon, label, value, sub, gradient }) => (
    <div className={`rounded-2xl p-4 flex items-center gap-3 ${gradient}`}>
        <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl flex-shrink-0">
            {icon}
        </div>
        <div>
            <p className="text-[9px] font-extrabold uppercase tracking-wider text-white/70">{label}</p>
            <p className="text-xl font-black text-white leading-tight">{value}</p>
            {sub && <p className="text-[9px] text-white/60 font-medium mt-0.5">{sub}</p>}
        </div>
    </div>
);

// ── Achievement Item ──────────────────────────────────────────
const AchievementItem = ({ item, index }) => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), index * 60);
        return () => clearTimeout(t);
    }, [index]);

    return (
        <div
            className={`flex items-start gap-3.5 p-4 bg-white border rounded-2xl shadow-sm hover:shadow-md transition-all duration-300
                ${item.color.replace('text-', 'border-').split(' ').find(c => c.startsWith('border-')) || 'border-slate-200/80'}
                ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
            `}
            style={{ transitionDelay: `${index * 40}ms` }}
        >
            {/* Icon */}
            <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg flex-shrink-0 ${item.color}`}>
                {item.icon}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xs font-black text-slate-800 leading-snug">{item.title}</h3>
                    <span className="text-xs font-black text-emerald-600 flex-shrink-0">{item.xp}</span>
                </div>
                <p className="text-[9px] text-slate-400 font-medium mt-0.5 leading-relaxed">{item.desc}</p>
                <div className="flex items-center gap-2 mt-2">
                    <span className={`text-[8px] font-extrabold px-2 py-0.5 rounded-full border ${item.color}`}>
                        {item.category}
                    </span>
                    <span className="text-[9px] text-slate-400 font-medium">{item.time}</span>
                </div>
            </div>
        </div>
    );
};

// ── Group Section ─────────────────────────────────────────────
const GroupSection = ({ title, items, globalOffset }) => (
    <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</span>
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full border border-slate-100">
                {items.length}
            </span>
        </div>
        <div className="space-y-2.5">
            {items.map((item, i) => (
                <AchievementItem key={item.id} item={item} index={globalOffset + i} />
            ))}
        </div>
    </div>
);

// ══════════════════════════════════════════════════════════════
//  MAIN PAGE
// ══════════════════════════════════════════════════════════════
const AllAchievementsPage = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const onScroll = () => setShowScrollTop(window.scrollY > 300);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const filtered = ALL_ACHIEVEMENTS.filter((a) => {
        const matchSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            a.desc.toLowerCase().includes(searchQuery.toLowerCase());
        const matchCat = activeCategory === 'All' || a.category === activeCategory;
        return matchSearch && matchCat;
    });

    // Group by time section
    const groups = ['Today', 'Yesterday', 'This Week', 'This Month'];
    const grouped = groups.map((g) => ({ title: g, items: filtered.filter((a) => a.group === g) }))
        .filter((g) => g.items.length > 0);

    // Stats
    const totalXP = ALL_ACHIEVEMENTS.reduce((s, a) => s + a.xpRaw, 0);
    const badges = ALL_ACHIEVEMENTS.filter((a) => a.category === 'Badge').length;

    return (
        <div className="bg-white min-h-[85vh] rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200/50 mb-6 relative">

            {/* ── Header ─────────────────────────────────── */}
            <div className="flex items-center gap-3 mb-6">
                <button
                    onClick={() => navigate(-1)}
                    className="w-9 h-9 rounded-full border border-slate-200/80 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shadow-sm cursor-pointer flex-shrink-0"
                    aria-label="Go back"
                >
                    <FaArrowLeft className="w-3.5 h-3.5" />
                </button>
                <div>
                    <h1 className="text-xl font-black text-slate-800 tracking-tight">All Achievements</h1>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Your full XP earning history &amp; milestones</p>
                </div>
            </div>

            {/* ── Stats Row ──────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                <StatCard icon="🏆" label="Total Achievements" value={ALL_ACHIEVEMENTS.length} sub="Lifetime" gradient="bg-gradient-to-br from-indigo-500 to-purple-600" />
                <StatCard icon="⚡" label="Total XP Earned" value={`+${totalXP.toLocaleString()}`} sub="From achievements" gradient="bg-gradient-to-br from-emerald-500 to-teal-600" />
                <StatCard icon="🏅" label="Badges Earned" value={badges} sub="Milestone badges" gradient="bg-gradient-to-br from-amber-500 to-orange-500" />
                <StatCard icon="🔥" label="Current Streak" value="21 Days" sub="Keep it going!" gradient="bg-gradient-to-br from-rose-500 to-pink-600" />
            </div>

            {/* ── Category Filter Chips ───────────────────── */}
            <div className="mb-4 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-extrabold border transition-all duration-150 cursor-pointer whitespace-nowrap shadow-sm
                            ${activeCategory === cat
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-white text-slate-500 border-slate-200/80 hover:bg-slate-50'
                            }`}
                    >
                        {cat !== 'All' && <span>{CATEGORY_ICONS[cat]}</span>}
                        {cat}
                    </button>
                ))}
            </div>

            {/* ── Search ─────────────────────────────────── */}
            <div className="relative max-w-md mb-6">
                <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                <input
                    type="text"
                    placeholder="Search achievements..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200/80 rounded-xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 shadow-sm transition-all"
                />
            </div>

            {/* ── Results Count ──────────────────────────── */}
            <div className="flex items-center justify-between mb-4">
                <p className="text-[10px] text-slate-400 font-bold">
                    Showing <span className="text-slate-700 font-black">{filtered.length}</span> of {ALL_ACHIEVEMENTS.length} achievements
                </p>
                <div className="flex items-center gap-1 text-[9px] text-slate-400 font-bold">
                    <FaFilter className="w-2.5 h-2.5" />
                    <span>{activeCategory}</span>
                </div>
            </div>

            {/* ── Grouped Achievement List ───────────────── */}
            {grouped.length > 0 ? (
                (() => {
                    let offset = 0;
                    return grouped.map((g) => {
                        const section = <GroupSection key={g.title} title={g.title} items={g.items} globalOffset={offset} />;
                        offset += g.items.length;
                        return section;
                    });
                })()
            ) : (
                <div className="flex flex-col items-center justify-center py-16 text-center border border-slate-100 rounded-2xl bg-slate-50/40">
                    <div className="text-4xl mb-3">🔍</div>
                    <p className="text-sm font-bold text-slate-400">No achievements found</p>
                    <p className="text-xs text-slate-300 mt-1">Try a different search or filter.</p>
                </div>
            )}

            {/* ── Scroll To Top ───────────────────────────── */}
            {showScrollTop && (
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="fixed bottom-6 right-6 w-10 h-10 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-30 cursor-pointer"
                    aria-label="Scroll to top"
                >
                    <FaChevronUp className="w-3.5 h-3.5" />
                </button>
            )}

        </div>
    );
};

export default AllAchievementsPage;
