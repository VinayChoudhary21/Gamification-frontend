import { useState, useEffect } from 'react';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { FaClock, FaUsers } from 'react-icons/fa';

const ContestBanner = () => {
    // Initial time: 2 days, 14 hours, 32 minutes, 18 seconds
    const targetSeconds = (2 * 24 * 3600) + (14 * 3600) + (32 * 60) + 18;
    const [timeLeft, setTimeLeft] = useState(targetSeconds);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : targetSeconds));
        }, 1000);
        return () => clearInterval(timer);
    }, [targetSeconds]);

    const formatTime = (seconds) => {
        const days = Math.floor(seconds / (24 * 3600));
        const hours = Math.floor((seconds % (24 * 3600)) / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;

        return {
            days: String(days).padStart(2, '0'),
            hours: String(hours).padStart(2, '0'),
            minutes: String(minutes).padStart(2, '0'),
            seconds: String(secs).padStart(2, '0'),
        };
    };

    const time = formatTime(timeLeft);

    return (
        <Card className="h-full relative overflow-hidden bg-gradient-to-r from-dark-800 via-indigo-950/60 to-dark-800 border-indigo-500/20 p-5 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Background glowing shapes */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-10 w-48 h-48 bg-purple-500/5 rounded-full blur-3xl -z-10" />

            {/* Left Content */}
            <div className="flex-1 space-y-4">
                <div className="flex items-center gap-2">
                    <h2 className="text-xl font-extrabold text-white tracking-tight">Weekly Coding Contest</h2>
                    <span className="px-2 py-0.5 text-[10px] font-bold text-rose-400 bg-rose-500/15 border border-rose-500/25 rounded-md animate-pulse">
                        Live
                    </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 max-w-lg">
                    Compete with coders worldwide and win exciting rewards!
                </p>

                {/* Sub Details Grid */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 py-1">
                    {/* Countdown */}
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Starts in:</span>
                        <div className="flex items-center gap-1.5">
                            <span className="bg-dark-700/60 border border-dark-600 px-2 py-1 rounded-lg text-xs font-extrabold text-white">
                                {time.days}d
                            </span>
                            <span className="text-gray-600 font-extrabold">:</span>
                            <span className="bg-dark-700/60 border border-dark-600 px-2 py-1 rounded-lg text-xs font-extrabold text-white">
                                {time.hours}h
                            </span>
                            <span className="text-gray-600 font-extrabold">:</span>
                            <span className="bg-dark-700/60 border border-dark-600 px-2 py-1 rounded-lg text-xs font-extrabold text-white">
                                {time.minutes}m
                            </span>
                            <span className="text-gray-600 font-extrabold">:</span>
                            <span className="bg-dark-700/60 border border-dark-600 px-2 py-1 rounded-lg text-xs font-extrabold text-rose-400">
                                {time.seconds}s
                            </span>
                        </div>
                    </div>

                    {/* Duration */}
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                        <FaClock className="w-3.5 h-3.5 text-primary-400" />
                        <span>90 Min</span>
                    </div>

                    {/* Participants */}
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                        <FaUsers className="w-3.5 h-3.5 text-purple-400" />
                        <span>12,583 Registered</span>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" className="px-4 py-2 border-dark-600 text-gray-300 hover:bg-dark-700">
                        View Details
                    </Button>
                    <Button variant="primary" size="sm" className="px-5 py-2 font-bold shadow-md shadow-primary-500/25">
                        Register Now
                    </Button>
                </div>
            </div>

            {/* Right Side - Premium SVG Trophy Illustration */}
            <div className="relative w-32 h-32 md:w-40 md:h-40 flex-shrink-0 flex items-center justify-center">
                {/* Glow ring */}
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-purple-500/20 rounded-full blur-2xl animate-pulse" />
                <svg className="w-28 h-28 md:w-36 md:h-36 drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Particles */}
                    <circle cx="45" cy="50" r="3" fill="#f59e0b" className="animate-ping" />
                    <circle cx="160" cy="70" r="2.5" fill="#a855f7" className="animate-ping" style={{ animationDelay: '0.5s' }} />
                    <polygon points="35,130 38,135 32,135" fill="#f59e0b" />
                    <polygon points="150,40 154,47 146,47" fill="#60a5fa" />
                    <circle cx="155" cy="135" r="2" fill="#34d399" />

                    {/* Sparkles / Stars */}
                    <path d="M100 15 L102 22 L109 24 L102 26 L100 33 L98 26 L91 24 L98 22 Z" fill="#f59e0b" className="animate-pulse" />

                    {/* Trophy Cup base and stem */}
                    {/* Shadow / Pedestal top */}
                    <ellipse cx="100" cy="165" rx="55" ry="12" fill="#0b0c16" opacity="0.6" />
                    
                    {/* Base Pedestal (3D block) */}
                    <rect x="65" y="145" width="70" height="20" rx="4" fill="url(#pedestalGrad)" />
                    <rect x="65" y="145" width="70" height="4" fill="#525d80" />
                    
                    {/* Plaque on pedestal */}
                    <rect x="80" y="151" width="40" height="9" rx="1.5" fill="#f59e0b" />
                    <line x1="86" y1="155.5" x2="114" y2="155.5" stroke="#7c2d12" strokeWidth="1.5" strokeLinecap="round" />

                    {/* Stem */}
                    <path d="M92 110 L108 110 L104 146 L96 146 Z" fill="url(#goldDarkGrad)" />
                    <path d="M85 110 L115 110 L110 116 L90 116 Z" fill="url(#goldLightGrad)" />

                    {/* Trophy Cup handles */}
                    <path d="M60 62 C40 62 42 92 68 92 C62 82 62 72 60 62 Z" fill="url(#goldDarkGrad)" stroke="url(#goldLightGrad)" strokeWidth="3" />
                    <path d="M140 62 C160 62 158 92 132 92 C138 82 138 72 140 62 Z" fill="url(#goldDarkGrad)" stroke="url(#goldLightGrad)" strokeWidth="3" />

                    {/* Main Cup Body */}
                    <path d="M60 50 L140 50 C140 85 125 110 100 110 C75 110 60 85 60 50 Z" fill="url(#goldLightGrad)" />
                    
                    {/* Inner Rim of Cup */}
                    <ellipse cx="100" cy="50" rx="40" ry="8" fill="#d97706" />

                    {/* Highlight on Cup */}
                    <path d="M65 52 C78 95 90 105 100 108 C80 104 70 85 65 52 Z" fill="#ffffff" opacity="0.15" />

                    {/* Coding Icon < /> on the Cup */}
                    <g transform="translate(86, 62)">
                        <path d="M6 5 L1 9.5 L6 14" stroke="#7c2d12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M22 5 L27 9.5 L22 14" stroke="#7c2d12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <line x1="16" y1="3" x2="12" y2="16" stroke="#7c2d12" strokeWidth="2.5" strokeLinecap="round" />
                    </g>
                    
                    {/* Gradients */}
                    <defs>
                        <linearGradient id="goldLightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#fbbf24" />
                            <stop offset="50%" stopColor="#f59e0b" />
                            <stop offset="100%" stopColor="#d97706" />
                        </linearGradient>
                        <linearGradient id="goldDarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#d97706" />
                            <stop offset="100%" stopColor="#b45309" />
                        </linearGradient>
                        <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#1e293b" />
                            <stop offset="100%" stopColor="#0f172a" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
        </Card>
    );
};

export default ContestBanner;
