import { useState } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { useDashboard } from '../pages/Dashboard';
import { BADGES } from '../services/dashboardData';
import ProgressBar from '../../../components/ui/ProgressBar/ProgressBar';

import codeMasterImg from '../../../assets/code_master.png';
import problemSolverImg from '../../../assets/problem_solver.png';
import sqlExpertImg from '../../../assets/sql_expert.png';
import streakChampionImg from '../../../assets/streak_champion.png';
import brainMasterImg from '../../../assets/brain_master.png';

const badgeImages = {
    'Code Master': codeMasterImg,
    'Problem Solver': problemSolverImg,
    'SQL Expert': sqlExpertImg,
    'Streak Champion': streakChampionImg,
    'Brain Master': brainMasterImg
};

/* ── Premium Shield Badge matching the attached reference image ────── */
const PremiumShieldBadge = ({ badge, className = "w-[72px] h-[80px]" }) => {
    const isLocked = badge.status === 'locked';
    const name = badge.name;

    if (!isLocked && badgeImages[name]) {
        return (
            <img 
                src={badgeImages[name]} 
                alt={name} 
                className={`select-none object-contain transition-transform duration-200 ${className}`} 
            />
        );
    }

    // Badge themes matching color accents & design elements of the reference
    const badgeThemes = {
        'Code Master': {
            glow: '#7c3aed',
            rim: 'url(#rimPurple)',
            body: 'url(#bodyPurple)',
            inner: 'url(#innerPurple)',
            trim: '#c084fc',
            ribbons: (
                <g>
                    {/* Left purple ribbon tail */}
                    <path d="M 22 84 L 14 96 L 22 92 L 28 98 L 26 84 Z" fill="#6d28d9" stroke="#4c1d95" strokeWidth="0.8" />
                    {/* Right purple ribbon tail */}
                    <path d="M 78 84 L 86 96 L 78 92 L 72 98 L 74 84 Z" fill="#6d28d9" stroke="#4c1d95" strokeWidth="0.8" />
                </g>
            ),
            icon: (
                <g>
                    {/* Centered Star symbol */}
                    <polygon
                        points="50,22 56,38 72,38 59,48 63,64 50,54 37,64 41,48 28,38 44,38"
                        fill="white"
                        stroke="#f5d0fe"
                        strokeWidth="1"
                        strokeLinejoin="round"
                    />
                    {/* Double Down Chevrons inside Star */}
                    <path d="M 45,36 L 50,41 L 55,36" stroke="#7e22ce" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    <path d="M 45,42 L 50,47 L 55,42" stroke="#7e22ce" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </g>
            )
        },
        'Problem Solver': {
            glow: '#ef4444',
            rim: 'url(#rimOrange)',
            body: 'url(#bodyOrange)',
            inner: 'url(#innerOrange)',
            trim: '#fdb524',
            ribbons: (
                <g>
                    {/* Orange-red bottom triangles */}
                    <path d="M 20 82 L 14 95 L 24 90 Z" fill="#ea580c" stroke="#c2410c" strokeWidth="0.8" />
                    <path d="M 80 82 L 86 95 L 76 90 Z" fill="#ea580c" stroke="#c2410c" strokeWidth="0.8" />
                </g>
            ),
            icon: (
                <g>
                    {/* Centered Star symbol */}
                    <polygon
                        points="50,22 56,38 72,38 59,48 63,64 50,54 37,64 41,48 28,38 44,38"
                        fill="white"
                        stroke="#fdb524"
                        strokeWidth="1"
                        strokeLinejoin="round"
                    />
                    {/* Orange-Red Flame inside Star */}
                    <path d="M 50,48 C 53,48 55,45 55,41 C 55,35 50,31 50,31 C 50,31 46.5,34.5 46.5,39 C 46.5,41 47.5,44 47.5,44 C 47.5,44 45,42 45,39 C 45,36 47,33 47,33 C 47,33 43.5,36 43.5,40.5 C 43.5,45 46.5,48 50,48 Z" fill="#ea580c" />
                </g>
            )
        },
        'SQL Expert': {
            glow: '#10b981',
            rim: 'url(#rimGreen)',
            body: 'url(#bodyGreen)',
            inner: 'url(#innerGreen)',
            trim: '#6ee7b7',
            ribbons: (
                <g>
                    {/* Green bottom ribbon tails */}
                    <path d="M 20 82 L 14 95 L 24 90 Z" fill="#047857" stroke="#064e3b" strokeWidth="0.8" />
                    <path d="M 80 82 L 86 95 L 76 90 Z" fill="#047857" stroke="#064e3b" strokeWidth="0.8" />
                </g>
            ),
            icon: (
                <g>
                    {/* Centered Star symbol */}
                    <polygon
                        points="50,22 56,38 72,38 59,48 63,64 50,54 37,64 41,48 28,38 44,38"
                        fill="white"
                        stroke="#a7f3d0"
                        strokeWidth="1"
                        strokeLinejoin="round"
                    />
                    {/* Database stack inside Star */}
                    <g fill="#047857" stroke="#064e3b" strokeWidth="0.8">
                        <path d="M 44,33 C 44,31.5 56,31.5 56,33 V 35 C 56,36.5 44,36.5 44,35 Z" />
                        <ellipse cx="50" cy="33" rx="6" ry="1.5" fill="#10b981" />
                        <path d="M 44,38 C 44,36.5 56,36.5 56,38 V 40 C 56,41.5 44,41.5 44,40 Z" />
                        <ellipse cx="50" cy="38" rx="6" ry="1.5" fill="#10b981" />
                        <path d="M 44,43 C 44,41.5 56,41.5 56,43 V 45 C 56,46.5 44,46.5 44,45 Z" />
                        <ellipse cx="50" cy="43" rx="6" ry="1.5" fill="#10b981" />
                    </g>
                </g>
            )
        },
        'Streak Champion': {
            glow: '#dc2626',
            rim: 'url(#rimRed)',
            body: 'url(#bodyRed)',
            inner: 'url(#innerRed)',
            trim: '#fbbf24',
            ribbons: (
                <g>
                    {/* Red bottom accent ribbons */}
                    <path d="M 22 84 L 14 96 L 22 92 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="0.8" />
                    <path d="M 78 84 L 86 96 L 78 92 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="0.8" />
                </g>
            ),
            icon: (
                <g>
                    {/* Centered Star symbol */}
                    <polygon
                        points="50,22 56,38 72,38 59,48 63,64 50,54 37,64 41,48 28,38 44,38"
                        fill="white"
                        stroke="#fca5a5"
                        strokeWidth="1"
                        strokeLinejoin="round"
                    />
                    {/* Crimson Trident inside Star */}
                    <g stroke="#991b1b" strokeWidth="1.2" strokeLinecap="round" fill="none">
                        <line x1="50" y1="30" x2="50" y2="46" strokeWidth="1.8" />
                        <path d="M 47,33 L 50,30 L 53,33" />
                        <path d="M 45,34 V 40 C 45,43 50,43 50,43" />
                        <path d="M 43,36 L 45,34 L 47,36" />
                        <path d="M 55,34 V 40 C 55,43 50,43 50,43" />
                        <path d="M 53,36 L 55,34 L 57,36" />
                    </g>
                </g>
            )
        },
        'Brain Master': {
            glow: '#2563eb',
            rim: 'url(#rimBlue)',
            body: 'url(#bodyBlue)',
            inner: 'url(#innerBlue)',
            trim: '#fbbf24',
            ribbons: (
                <g>
                    {/* Yellow gold hanger ribbon wrap spanning bottom tip */}
                    <path d="M 30 84 L 30 96 L 50 102 L 70 96 L 70 84 L 50 88 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="0.8" />
                </g>
            ),
            icon: (
                <g>
                    {/* Centered Star symbol */}
                    <polygon
                        points="50,22 56,38 72,38 59,48 63,64 50,54 37,64 41,48 28,38 44,38"
                        fill="white"
                        stroke="#93c5fd"
                        strokeWidth="1"
                        strokeLinejoin="round"
                    />
                    {/* 3D Isometric Cube inside Star */}
                    <g stroke="#1e3a8a" strokeWidth="0.8" strokeLinejoin="round">
                        <polygon points="50,32 57,36 50,40 43,36" fill="#60a5fa" />
                        <polygon points="43,36 50,40 50,48 43,44" fill="#2563eb" />
                        <polygon points="57,36 50,40 50,48 57,44" fill="#1d4ed8" />
                    </g>
                </g>
            )
        }
    };

    const theme = badgeThemes[name] || badgeThemes['Code Master'];

    return (
        <svg
            viewBox="0 0 100 112"
            style={{ filter: 'drop-shadow(0 3px 5px rgba(0,0,0,0.12))' }}
            className={`select-none flex-shrink-0 transition-transform duration-200 cursor-pointer ${className}`}
        >
            <defs>
                {/* Purple */}
                <linearGradient id="rimPurple" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#4c1d95" />
                </linearGradient>
                <linearGradient id="bodyPurple" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#5b21b6" />
                </linearGradient>
                <linearGradient id="innerPurple" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7e22ce" />
                    <stop offset="100%" stopColor="#3b0764" />
                </linearGradient>

                {/* Orange */}
                <linearGradient id="rimOrange" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fdb524" />
                    <stop offset="100%" stopColor="#c2410c" />
                </linearGradient>
                <linearGradient id="bodyOrange" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ea580c" />
                    <stop offset="100%" stopColor="#9a3412" />
                </linearGradient>
                <linearGradient id="innerOrange" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ea580c" />
                    <stop offset="100%" stopColor="#7c2d12" />
                </linearGradient>

                {/* Green */}
                <linearGradient id="rimGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6ee7b7" />
                    <stop offset="100%" stopColor="#064e3b" />
                </linearGradient>
                <linearGradient id="bodyGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#047857" />
                </linearGradient>
                <linearGradient id="innerGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#022c22" />
                </linearGradient>

                {/* Red */}
                <linearGradient id="rimRed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#fca5a5" />
                    <stop offset="100%" stopColor="#7f1d1d" />
                </linearGradient>
                <linearGradient id="bodyRed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#dc2626" />
                    <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>
                <linearGradient id="innerRed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#b91c1c" />
                    <stop offset="100%" stopColor="#450a0a" />
                </linearGradient>

                {/* Blue */}
                <linearGradient id="rimBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#93c5fd" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                </linearGradient>
                <linearGradient id="bodyBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#1d4ed8" />
                </linearGradient>
                <linearGradient id="innerBlue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#172554" />
                </linearGradient>

                {/* Locked */}
                <linearGradient id="rimLocked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#94a3b8" />
                    <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id="bodyLocked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#64748b" />
                    <stop offset="100%" stopColor="#475569" />
                </linearGradient>
                <linearGradient id="innerLocked" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>
            </defs>

            {/* Glow backing */}
            {!isLocked && (
                <circle cx="50" cy="50" r="38" fill={theme.glow} opacity="0.2" filter="blur(8px)" />
            )}

            {/* Bottom Ribbon tails */}
            {!isLocked && theme.ribbons}

            {/* Outer Rim Hexagon Path */}
            <polygon
                points="50,6 86,28 86,74 50,96 14,74 14,28"
                fill={isLocked ? 'url(#rimLocked)' : theme.rim}
            />

            {/* Main Body Hexagon Path */}
            <polygon
                points="50,9.5 82.5,30 82.5,71 50,91.5 17.5,71 17.5,30"
                fill={isLocked ? 'url(#bodyLocked)' : theme.body}
            />

            {/* Inner Panel Hexagon Path */}
            <polygon
                points="50,17.5 73.5,33.5 73.5,63.5 50,79.5 26.5,63.5 26.5,33.5"
                fill={isLocked ? 'url(#innerLocked)' : theme.inner}
            />

            {/* Highlight/Shine */}
            <path
                d="M 17.5 30 C 17.5 30 28.5 9.5 50 9.5 C 71.5 9.5 82.5 30 82.5 30 C 82.5 30 65.5 48 50 48 C 34.5 48 17.5 30 17.5 30 Z"
                fill="white"
                opacity={isLocked ? 0.06 : 0.18}
            />

            {/* Inner border bevel line */}
            <polygon
                points="50,12.5 80.5,31 80.5,71 50,89.5 19.5,71 19.5,31"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.2"
            />

            {/* Central Icon */}
            <g className={isLocked ? 'opacity-30 grayscale' : ''}>
                {theme.icon}
            </g>

            {/* Lock Overlay */}
            {isLocked && (
                <g>
                    <circle cx="50" cy="48" r="9" fill="#0b0c20" opacity="0.8" />
                    <circle cx="50" cy="48" r="9" fill="none" stroke="#475569" strokeWidth="0.8" />
                    <rect x="46" y="47" width="8" height="6" rx="1" fill="#cbd5e1" />
                    <path d="M 47.5 47 L 47.5 44.5 C 47.5 43.1 48.6 42 50 42 C 51.4 42 52.5 43.1 52.5 44.5 L 52.5 47" fill="none" stroke="#cbd5e1" strokeWidth="1.2" />
                </g>
            )}
        </svg>
    );
};

/* ── Badge widget: hex + label ───────────────────────── */
const BadgeWidget = ({ badge, onClick }) => {
    const isLocked = badge.status === 'locked';

    return (
        <div
            className="flex-1 flex flex-col items-center select-none text-center min-w-0 h-[170px] cursor-pointer"
            onClick={onClick}
        >
            <PremiumShieldBadge badge={badge} className="w-[64px] h-[72px] hover:scale-105 transition-transform" />
            <div className="w-full flex-grow flex flex-col justify-between leading-tight font-sans mt-2.5">
                <p className={`text-[10px] font-extrabold leading-tight truncate px-0.5 ${isLocked ? 'text-slate-800/60' : 'text-slate-800'}`}>
                    {badge.name}
                </p>
                
                <div className="min-h-[26px] flex flex-col justify-center my-1">
                    {isLocked ? (
                        <div className="w-10 mx-auto">
                            <ProgressBar 
                                value={badge.progressCurrent} 
                                max={badge.progressMax} 
                                size="xs" 
                                color="warning" 
                            />
                        </div>
                    ) : (
                        <div className="flex flex-col justify-center">
                            <p className="text-[8px] text-slate-400 font-normal leading-none">Earned on</p>
                            <p className="text-[8px] text-slate-500 font-semibold leading-tight mt-0.5 truncate">
                                {badge.date || ''}
                            </p>
                        </div>
                    )}
                </div>

                <p className={`text-[10px] font-bold leading-none ${isLocked ? 'text-slate-400' : 'text-slate-700'}`}>
                    {badge.progressCurrent}/{badge.progressMax}
                </p>
            </div>
        </div>
    );
};

/* ── Badges Showcase ─────────────────────────────────── */
const BadgesShowcase = () => {
    const [dot, setDot] = useState(0);
    const context = useDashboard();
    const badgesList = context ? context.badges : BADGES;
    const onBadgeClick = context ? context.onBadgeClick : () => {};

    return (
        <Card 
            className="border border-slate-200/80 bg-white flex flex-col justify-between"
            style={{
                width: '448px',
                height: '290px',
                maxWidth: '100%',
                padding: '16px',
                gap: '16px',
                borderRadius: '8px',
                opacity: 1,
                transform: 'rotate(0deg)'
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#1D1D42] tracking-wide">Badges Showcase</h2>
                <Link to="/badges" className="text-xs font-bold text-primary-500 hover:text-primary-600 transition-colors">
                    View All
                </Link>
            </div>

            {/* Equally spaced flat badge row */}
            <div className="flex items-start justify-between w-full gap-1 flex-grow">
                {badgesList.map((b) => (
                    <BadgeWidget 
                        key={b.id} 
                        badge={b} 
                        onClick={() => onBadgeClick(b)}
                    />
                ))}
            </div>

            {/* Carousel dots */}
            <div className="flex justify-center items-center gap-1.5 pt-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                    <button
                        key={i}
                        onClick={() => setDot(i)}
                        aria-label={`Slide ${i + 1}`}
                        className={`rounded-full transition-all duration-200 cursor-pointer ${
                            i === dot
                                ? 'w-5.5 h-1.5 bg-primary-500'
                                : 'w-1.5 h-1.5 bg-slate-200 hover:bg-slate-300'
                        }`}
                    />
                ))}
            </div>
        </Card>
    );
};

export default BadgesShowcase;
export { PremiumShieldBadge, BadgeWidget };
