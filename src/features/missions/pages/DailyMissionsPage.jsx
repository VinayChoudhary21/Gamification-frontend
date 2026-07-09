import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
    FaArrowLeft, FaSearch, FaCheckCircle, FaCoins,
    FaClock, FaFire, FaGift, FaChevronRight, FaStar, FaLock
} from 'react-icons/fa';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { DAILY_MISSIONS } from '../../dashboard/services/dashboardData';
import {
    DAILY_QUESTS, ACTIVE_MISSIONS, UPCOMING_REWARDS, STREAK_DATA
} from '../services/missionsData';
import { CodingIcon, SqlIcon, BrainGymIcon, DebugHeroIcon, AptitudeIcon } from '../../../components/ui/SkillIcons';

// ── Countdown Timer ──────────────────────────────────────────
const useCountdown = (initialSeconds) => {
    const [seconds, setSeconds] = useState(initialSeconds);
    useEffect(() => {
        const id = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
        return () => clearInterval(id);
    }, []);
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
};

// ── Icon map ─────────────────────────────────────────────────
const ICONS = {
    1: CodingIcon,
    2: SqlIcon,
    3: BrainGymIcon,
    4: DebugHeroIcon,
    5: AptitudeIcon,
};

// ── Status label ─────────────────────────────────────────────
const getStatusLabel = (done, total) => {
    const pct = Math.round((done / total) * 100);
    if (pct >= 100) return { text: 'Completed', cls: 'text-emerald-700 bg-emerald-50 border-emerald-100' };
    if (pct >= 60)  return { text: 'In Progress', cls: 'text-blue-700 bg-blue-50 border-blue-100' };
    if (pct >= 1)   return { text: 'Started', cls: 'text-amber-700 bg-amber-50 border-amber-100' };
    return { text: 'Not Started', cls: 'text-slate-500 bg-slate-50 border-slate-100' };
};

// ── Circular Progress ─────────────────────────────────────────
const CircularProgress = ({ value, size = 110, strokeWidth = 9 }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const [offset, setOffset] = useState(circumference);

    useEffect(() => {
        const t = setTimeout(() => setOffset(circumference - (value / 100) * circumference), 120);
        return () => clearTimeout(t);
    }, [value, circumference]);

    return (
        <div className="relative flex items-center justify-center flex-shrink-0" style={{ width: size, height: size }}>
            <svg className="transform -rotate-90 w-full h-full">
                <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} stroke="#f1f5f9" fill="transparent" />
                <circle
                    cx={size / 2} cy={size / 2} r={radius}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="#6366f1"
                    fill="transparent"
                    className="transition-all duration-1000 ease-out"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-xl font-black text-slate-800 leading-none">{value}%</span>
                <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider mt-1">Done</span>
            </div>
        </div>
    );
};

// ── Mission Quest Card ────────────────────────────────────────
const MissionQuestCard = ({ mission, animated }) => {
    const Icon = ICONS[mission.id] || CodingIcon;
    const isCompleted = mission.done === mission.total;
    const pct = Math.round((mission.done / mission.total) * 100);
    const status = getStatusLabel(mission.done, mission.total);

    return (
        <div className={`bg-white border rounded-2xl p-4 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-3 ${isCompleted ? 'border-emerald-100' : 'border-slate-200/80'}`}>
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                    <Icon className="w-10 h-10 rounded-xl flex-shrink-0 select-none shadow-sm" />
                    <div>
                        <h3 className="text-xs font-black text-slate-800 leading-snug">{mission.name}</h3>
                        <span className={`inline-block text-[9px] font-extrabold px-2 py-0.5 rounded-full border mt-1 ${status.cls}`}>
                            {status.text}
                        </span>
                    </div>
                </div>
                <div className="flex flex-col items-end gap-1 flex-shrink-0">
                    <span className="text-[10px] font-black text-emerald-600">{mission.xp}</span>
                    <div className="flex items-center gap-0.5">
                        <FaCoins className="w-2.5 h-2.5 text-amber-500" />
                        <span className="text-[10px] font-bold text-amber-600">{mission.coins}</span>
                    </div>
                </div>
            </div>

            {/* Progress bar */}
            <div>
                <div className="flex justify-between text-[9px] text-slate-400 font-bold mb-1.5">
                    <span>Progress</span>
                    <span className={`font-black ${isCompleted ? 'text-emerald-600' : 'text-slate-600'}`}>
                        {mission.done}/{mission.total}
                    </span>
                </div>
                <ProgressBar
                    value={animated ? mission.done : 0}
                    max={mission.total}
                    size="xs"
                    color={isCompleted ? 'success' : 'primary'}
                    className="transition-all duration-1000 ease-out"
                />
            </div>

            {/* Action */}
            <div className="flex items-center justify-between">
                <span className="text-[9px] text-slate-400 font-bold">{pct}% complete</span>
                {isCompleted ? (
                    <div className="flex items-center gap-1 text-emerald-600">
                        <FaCheckCircle className="w-3 h-3" />
                        <span className="text-[9px] font-extrabold">Completed!</span>
                    </div>
                ) : (
                    <Link
                        to="/coding-arena"
                        className="flex items-center gap-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[9px] font-extrabold rounded-full transition-all active:scale-95"
                    >
                        Continue <FaChevronRight className="w-2 h-2" />
                    </Link>
                )}
            </div>
        </div>
    );
};

// ── Active Mission Card ───────────────────────────────────────
const ActiveMissionCard = ({ mission }) => (
    <div className="flex items-center gap-3 p-3.5 bg-white border border-slate-200/80 rounded-xl shadow-sm hover:shadow-md transition-all duration-200">
        <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${mission.gradient} flex items-center justify-center flex-shrink-0 shadow-sm`}>
            <FaStar className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[9px] font-extrabold text-slate-800 truncate">{mission.title}</span>
                <span className="text-[8px] text-slate-400 font-bold bg-slate-100 px-1.5 py-0.5 rounded-full flex-shrink-0">Lv.{mission.level}</span>
            </div>
            <p className="text-[9px] text-slate-400 font-medium truncate mb-1.5">{mission.desc}</p>
            <ProgressBar value={mission.progress} max={100} size="xs" color="primary" />
        </div>
        <div className="flex flex-col items-end gap-1 flex-shrink-0">
            <span className="text-[9px] font-black text-indigo-600">{mission.progress}%</span>
            <span className="text-[8px] text-emerald-600 font-bold">+{mission.rewardXP.toLocaleString()} XP</span>
        </div>
    </div>
);

// ── Reward Card ───────────────────────────────────────────────
const RewardCard = ({ reward }) => {
    const pct = Math.min(100, Math.round((reward.current / reward.total) * 100));
    const isUnlocked = pct >= 100;
    return (
        <div className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${isUnlocked ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-200/80'} shadow-sm`}>
            <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${reward.iconBg} flex items-center justify-center text-base flex-shrink-0`}>
                {reward.icon}
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                    <span className="text-[9px] font-black text-slate-800 truncate">{reward.title}</span>
                    {isUnlocked
                        ? <span className="text-[8px] text-emerald-600 font-extrabold bg-emerald-100 px-1.5 py-0.5 rounded-full flex-shrink-0 ml-1">Ready!</span>
                        : <span className="text-[8px] font-extrabold text-slate-500 flex-shrink-0 ml-1">{reward.current}/{reward.total}</span>
                    }
                </div>
                <ProgressBar value={reward.current} max={reward.total} size="xs" color={isUnlocked ? 'success' : 'primary'} />
            </div>
            {isUnlocked ? (
                <FaGift className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            ) : (
                <FaLock className="w-3 h-3 text-slate-300 flex-shrink-0" />
            )}
        </div>
    );
};

// ── Streak Row ────────────────────────────────────────────────
const StreakRow = () => (
    <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center shadow-sm">
                <FaFire className="w-4 h-4 text-white" />
            </div>
            <div>
                <p className="text-[10px] font-black text-slate-800">{STREAK_DATA.days} Day Streak 🔥</p>
                <p className="text-[9px] text-slate-400 font-medium">{STREAK_DATA.label}</p>
            </div>
        </div>
        <div className="flex items-center gap-1.5">
            {STREAK_DATA.weekDays.map((d, i) => (
                <div
                    key={i}
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-black transition-all
                        ${d.active
                            ? 'bg-gradient-to-br from-orange-400 to-red-500 text-white shadow-sm shadow-orange-300/40'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                >
                    {d.label}
                </div>
            ))}
        </div>
    </div>
);

// ── Filter Chip ───────────────────────────────────────────────
const FilterChip = ({ label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`px-4 py-1.5 rounded-full text-[11px] font-extrabold transition-all duration-150 whitespace-nowrap shadow-sm border cursor-pointer
            ${active
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-white text-slate-500 border-slate-200/80 hover:bg-slate-50'
            }`}
    >
        {label}
    </button>
);

// ── Section Heading ───────────────────────────────────────────
const SectionTitle = ({ children }) => (
    <h2 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-3">{children}</h2>
);

// ══════════════════════════════════════════════════════════════
//  MAIN PAGE
// ══════════════════════════════════════════════════════════════
const DailyMissionsPage = () => {
    const navigate = useNavigate();
    const countdown = useCountdown(10 * 3600 + 24 * 60 + 35);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [animated, setAnimated] = useState(false);

    useEffect(() => { setAnimated(true); }, []);

    // merge DAILY_MISSIONS (dashboard) with status logic
    const allMissions = DAILY_MISSIONS.map((m) => ({
        ...m,
        pct: Math.round((m.done / m.total) * 100),
        isCompleted: m.done === m.total,
    }));

    const filteredMissions = allMissions.filter((m) => {
        const matchSearch = m.name.toLowerCase().includes(searchQuery.toLowerCase());
        if (activeFilter === 'Completed') return matchSearch && m.isCompleted;
        if (activeFilter === 'In Progress') return matchSearch && !m.isCompleted && m.done > 0;
        if (activeFilter === 'Not Started') return matchSearch && m.done === 0;
        return matchSearch;
    });

    const completedCount = allMissions.filter((m) => m.isCompleted).length;
    const overallPct = Math.round((completedCount / allMissions.length) * 100);
    const totalXP = allMissions.reduce((acc, m) => acc + parseInt(m.xp.replace(/\D/g, '')), 0);

    return (
        <div className="bg-white min-h-[85vh] rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200/50 mb-6">

            {/* ── Header ─────────────────────────────────── */}
            <div className="flex items-center gap-3 mb-6">
                <button
                    onClick={() => navigate(-1)}
                    className="w-9 h-9 rounded-full border border-slate-200/80 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shadow-sm cursor-pointer"
                    aria-label="Go back"
                >
                    <FaArrowLeft className="w-3.5 h-3.5" />
                </button>
                <div className="flex-1">
                    <h1 className="text-xl font-black text-slate-800 tracking-tight">Daily Missions</h1>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Complete missions to earn XP, coins &amp; unlock rewards</p>
                </div>
                <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-100 rounded-xl px-3 py-1.5">
                    <FaClock className="w-3 h-3 text-amber-500" />
                    <span className="text-[10px] font-extrabold text-amber-600 tabular-nums">{countdown}</span>
                </div>
            </div>

            {/* ── Overall Stats ──────────────────────────── */}
            <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-5 mb-6">
                {/* Streak */}
                <div className="mb-4 pb-4 border-b border-slate-100">
                    <StreakRow />
                </div>

                {/* Metrics */}
                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <CircularProgress value={overallPct} />
                    <div className="flex-1 w-full grid grid-cols-3 gap-4 pl-0 sm:pl-6 border-t sm:border-t-0 sm:border-l border-slate-200/80 pt-4 sm:pt-0">
                        <div>
                            <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider mb-1">Total Missions</p>
                            <p className="text-2xl font-black text-slate-800 leading-none">{allMissions.length}</p>
                            <p className="text-[9px] text-slate-400 font-bold mt-1">Today</p>
                        </div>
                        <div>
                            <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider mb-1">Completed</p>
                            <p className="text-2xl font-black text-emerald-600 leading-none">{completedCount}</p>
                            <p className="text-[9px] text-slate-400 font-bold mt-1">of {allMissions.length}</p>
                        </div>
                        <div>
                            <p className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider mb-1">Total XP</p>
                            <p className="text-2xl font-black text-indigo-600 leading-none">+{totalXP}</p>
                            <p className="text-[9px] text-slate-400 font-bold mt-1">Available</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Search + Filter ────────────────────────── */}
            <div className="space-y-3 mb-6">
                <div className="relative max-w-md">
                    <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                    <input
                        type="text"
                        placeholder="Search missions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200/80 rounded-xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 shadow-sm transition-all"
                    />
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {['All', 'In Progress', 'Completed', 'Not Started'].map((f) => (
                        <FilterChip key={f} label={f} active={activeFilter === f} onClick={() => setActiveFilter(f)} />
                    ))}
                </div>
            </div>

            {/* ── Today's Mission Cards ──────────────────── */}
            <div className="mb-8">
                <SectionTitle>Today's Missions</SectionTitle>
                {filteredMissions.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredMissions.map((mission) => (
                            <MissionQuestCard key={mission.id} mission={mission} animated={animated} />
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-10 text-center border border-slate-100 rounded-2xl bg-slate-50/40">
                        <p className="text-sm font-bold text-slate-400">No missions match your filter.</p>
                        <p className="text-xs text-slate-300 mt-1">Try a different filter or search query.</p>
                    </div>
                )}
            </div>

            {/* ── Complete All Banner ─────────────────────── */}
            <div className="mb-8 bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 rounded-2xl px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
                <div>
                    <p className="text-xs font-black text-slate-800">🎯 Complete All Daily Missions</p>
                    <p className="text-[10px] text-slate-500 mt-0.5">Earn an extra bonus when you finish every mission today!</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1.5">
                        <span className="text-base">💎</span>
                        <span className="text-xs font-black text-indigo-700">+500 XP</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                        <span className="text-base">🪙</span>
                        <span className="text-xs font-black text-amber-600">+100 Coins</span>
                    </div>
                </div>
            </div>

            {/* ── Daily Quests from missions page ─────────── */}
            <div className="mb-8">
                <SectionTitle>Quest Board</SectionTitle>
                <div className="space-y-2">
                    {DAILY_QUESTS.map((q) => {
                        const isCompleted = q.status === 'completed';
                        return (
                            <div
                                key={q.id}
                                className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-200
                                    ${isCompleted ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-200/80 hover:shadow-sm'}`}
                            >
                                <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${q.iconBg} flex items-center justify-center text-base flex-shrink-0 shadow-sm`}>
                                    {q.icon}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-black text-slate-800 leading-tight">{q.title}</p>
                                    <p className="text-[9px] text-slate-400 font-medium mt-0.5 truncate">{q.desc}</p>
                                </div>
                                <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                                    <span className="text-[9px] font-black text-indigo-600">+{q.xp} XP</span>
                                    <span className="text-[9px] font-bold text-amber-500">🪙 +{q.coins}</span>
                                </div>
                                <div className="flex flex-col items-end w-20 flex-shrink-0">
                                    <ProgressBar value={q.done} max={q.total} size="xs" color={isCompleted ? 'success' : 'primary'} />
                                    <span className="text-[9px] text-slate-400 mt-1">{q.done}/{q.total}</span>
                                </div>
                                {isCompleted ? (
                                    <FaCheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                                ) : (
                                    <Link
                                        to="/coding-arena"
                                        className="flex items-center justify-center w-8 h-7 bg-indigo-600 hover:bg-indigo-700 text-white text-[9px] font-black rounded-lg transition-all active:scale-95 flex-shrink-0"
                                    >
                                        Go
                                    </Link>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* ── Active Missions ─────────────────────────── */}
            <div className="mb-8">
                <SectionTitle>Active Missions</SectionTitle>
                <div className="space-y-2">
                    {ACTIVE_MISSIONS.map((m) => (
                        <ActiveMissionCard key={m.id} mission={m} />
                    ))}
                </div>
            </div>

            {/* ── Upcoming Rewards ─────────────────────────── */}
            <div className="mb-24">
                <SectionTitle>Upcoming Rewards</SectionTitle>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {UPCOMING_REWARDS.map((r) => (
                        <RewardCard key={r.id} reward={r} />
                    ))}
                </div>
            </div>

            {/* ── Floating Claim Button ────────────────────── */}
            <div className="fixed bottom-6 left-0 right-0 px-4 flex justify-center z-30 pointer-events-none">
                <button className="pointer-events-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#6B3FE7] hover:bg-[#5729d4] text-xs font-black text-white rounded-full shadow-lg shadow-indigo-600/30 hover:scale-[1.03] active:scale-[0.98] transition-all">
                    <FaGift className="w-3.5 h-3.5" />
                    <span>Claim All Rewards</span>
                </button>
            </div>

        </div>
    );
};

export default DailyMissionsPage;
