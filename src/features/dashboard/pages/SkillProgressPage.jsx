import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft, FaSearch, FaChevronRight } from 'react-icons/fa';
import Card from '../../../components/ui/Card/Card';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';
import { SKILL_PROGRESS } from '../services/dashboardData';
import { CodingIcon, SqlIcon, BrainGymIcon, DebugHeroIcon, AptitudeIcon } from '../../../components/ui/SkillIcons';

const ICONS = {
    code: CodingIcon,
    database: SqlIcon,
    brain: BrainGymIcon,
    lightbulb: AptitudeIcon,
    bug: DebugHeroIcon,
};

const PROGRESS_COLORS = {
    primary: 'success', // Green
    info: 'info',      // Blue
    success: 'pink',    // Pink/Purple
    warning: 'warning', // Orange
    danger: 'primary',  // Purple
};

const getStatusLabel = (percent) => {
    if (percent >= 90) return { text: 'Excellent', class: 'text-emerald-700 bg-emerald-50 border-emerald-100' };
    if (percent >= 80) return { text: 'Good', class: 'text-blue-700 bg-blue-50 border-blue-100' };
    if (percent >= 70) return { text: 'Average', class: 'text-amber-700 bg-amber-50 border-amber-100' };
    return { text: 'Needs Improvement', class: 'text-violet-700 bg-violet-50 border-violet-100' };
};

const CircularProgress = ({ value, size = 110, strokeWidth = 9 }) => {
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const [offset, setOffset] = useState(circumference);

    useEffect(() => {
        const timer = setTimeout(() => {
            setOffset(circumference - (value / 100) * circumference);
        }, 100);
        return () => clearTimeout(timer);
    }, [value, circumference]);

    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg className="transform -rotate-90 w-full h-full">
                {/* Background circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    className="text-slate-100"
                    strokeWidth={strokeWidth}
                    stroke="currentColor"
                    fill="transparent"
                />
                {/* Foreground circle */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    className="text-indigo-600 transition-all duration-1000 ease-out"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                />
            </svg>
            <div className="absolute flex flex-col items-center">
                <span className="text-xl font-black text-slate-800 leading-none">{value}%</span>
                <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-wider mt-1">Average</span>
            </div>
        </div>
    );
};

const SkillProgressPage = () => {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeFilter, setActiveFilter] = useState('All');
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        setAnimated(true);
    }, []);

    // Filter skills based on search & active filter chip
    const filteredSkills = SKILL_PROGRESS.filter((skill) => {
        const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase());
        
        let matchesFilter = true;
        if (activeFilter === 'Completed') {
            matchesFilter = skill.percent >= 90;
        } else if (activeFilter === 'In Progress') {
            matchesFilter = skill.percent >= 70 && skill.percent < 90;
        } else if (activeFilter === 'Beginner') {
            matchesFilter = skill.percent < 70;
        }

        return matchesSearch && matchesFilter;
    });

    const averageProgress = 79; // (92 + 78 + 85 + 73 + 68) / 5 = 79.2%

    return (
        <div className="bg-white min-h-[85vh] rounded-3xl p-4 md:p-6 shadow-sm border border-slate-200/50 mb-6 relative">
            
            {/* Header row */}
            <div className="flex items-center gap-3 mb-6">
                <button
                    onClick={() => navigate(-1)}
                    className="w-9 h-9 rounded-full border border-slate-200/80 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-all active:scale-95 shadow-sm cursor-pointer"
                    aria-label="Go back"
                >
                    <FaArrowLeft className="w-3.5 h-3.5" />
                </button>
                <h1 className="text-xl font-black text-slate-800 tracking-tight">Skill Progress</h1>
            </div>

            {/* Overall Statistics card */}
            <div className="bg-slate-50/60 border border-slate-100 rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-center gap-6">
                <div className="flex-shrink-0">
                    <CircularProgress value={averageProgress} />
                </div>
                <div className="flex-1 w-full flex flex-row justify-around sm:justify-start gap-8 sm:gap-12 pl-0 sm:pl-6 border-t sm:border-t-0 sm:border-l border-slate-200/80 pt-4 sm:pt-0">
                    <div>
                        <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mb-1">Total Skills</p>
                        <p className="text-2xl font-black text-slate-800 leading-none">5</p>
                        <p className="text-[10px] text-slate-400 font-bold mt-1.5">Active Tracks</p>
                    </div>
                    <div>
                        <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mb-1">Average Progress</p>
                        <p className="text-2xl font-black text-slate-800 leading-none">79%</p>
                        <p className="text-[10px] text-slate-400 font-bold mt-1.5">Excellent Rating</p>
                    </div>
                </div>
            </div>

            {/* Search & Filters */}
            <div className="space-y-3.5 mb-6">
                {/* Search */}
                <div className="relative max-w-md">
                    <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-3.5 h-3.5" />
                    <input
                        type="text"
                        placeholder="Search skills..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200/80 rounded-xl text-xs text-slate-700 placeholder-slate-400 focus:outline-none focus:border-indigo-500/50 shadow-sm transition-all"
                    />
                </div>

                {/* Filter chips */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {['All', 'Completed', 'In Progress', 'Beginner'].map((filter) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-4 py-1.5 rounded-full text-[11px] font-extrabold transition-all duration-150 whitespace-nowrap shadow-sm border cursor-pointer
                                ${activeFilter === filter
                                    ? 'bg-indigo-600 text-white border-indigo-600'
                                    : 'bg-white text-slate-500 border-slate-200/80 hover:bg-slate-50'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            {/* Skills Cards Grid */}
            {filteredSkills.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredSkills.map((skill) => {
                        const Icon = ICONS[skill.icon] || CodingIcon;
                        const progressColor = PROGRESS_COLORS[skill.color] || 'primary';
                        const status = getStatusLabel(skill.percent);

                        return (
                            <Card
                                key={skill.id}
                                className="border border-slate-200/80 bg-white p-4 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-4"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <Icon className="w-10 h-10 rounded-xl flex-shrink-0 select-none shadow-sm" />
                                        <div>
                                            <h3 className="text-xs font-black text-slate-800">{skill.name}</h3>
                                            <span className={`inline-block text-[9px] font-extrabold px-2 py-0.5 rounded-full border mt-1 ${status.class}`}>
                                                {status.text}
                                            </span>
                                        </div>
                                    </div>
                                    <span className="text-sm font-black text-slate-800">{skill.percent}%</span>
                                </div>

                                <div className="space-y-1">
                                    <ProgressBar
                                        value={animated ? skill.percent : 0}
                                        max={100}
                                        size="xs"
                                        color={progressColor}
                                        className="transition-all duration-1000 ease-out"
                                    />
                                    <div className="flex justify-between text-[9px] text-slate-400 font-bold mt-1">
                                        <span>Beginner</span>
                                        <span>Intermediate</span>
                                        <span>Advanced</span>
                                    </div>
                                </div>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                    <p className="text-base text-slate-400 font-bold">No skills matched your search.</p>
                    <p className="text-xs text-slate-300 mt-1">Try checking other filter chips or search queries!</p>
                </div>
            )}

            {/* Floating button area */}
            <div className="fixed bottom-6 left-0 right-0 p-4 flex justify-center z-30 pointer-events-none">
                <Link
                    to="/coding-arena"
                    className="pointer-events-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#6B3FE7] hover:bg-[#5729d4] text-xs font-black text-white rounded-full shadow-lg shadow-indigo-600/30 hover:scale-[1.03] active:scale-[0.98] transition-all"
                >
                    <span>Continue Learning</span>
                    <FaChevronRight className="w-2.5 h-2.5" />
                </Link>
            </div>

        </div>
    );
};

export default SkillProgressPage;
