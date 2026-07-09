import AIChatInput from './AIChatInput';

/* Inline SVG robot illustration */
const RobotIllustration = () => (
    <div className="relative flex-shrink-0 w-44 h-44 hidden md:flex items-center justify-center">
        {/* Glow */}
        <div className="absolute inset-0 bg-primary-500/10 rounded-full blur-2xl" aria-hidden="true" />
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-40 h-40 drop-shadow-lg" role="img" aria-label="AI Coach robot">
            {/* Body */}
            <rect x="55" y="90" width="90" height="75" rx="18" fill="#1e2240" stroke="#5d72ff" strokeWidth="2.5" />
            {/* Head */}
            <rect x="62" y="42" width="76" height="58" rx="16" fill="#1e2240" stroke="#5d72ff" strokeWidth="2.5" />
            {/* Antenna */}
            <line x1="100" y1="42" x2="100" y2="28" stroke="#5d72ff" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="100" cy="24" r="5" fill="#5d72ff" className="animate-pulse" />
            {/* Eyes */}
            <circle cx="83" cy="66" r="9" fill="#0f1120" />
            <circle cx="117" cy="66" r="9" fill="#0f1120" />
            <circle cx="83" cy="66" r="6" fill="#5d72ff" className="animate-pulse" />
            <circle cx="117" cy="66" r="6" fill="#5d72ff" className="animate-pulse" />
            <circle cx="85" cy="64" r="2" fill="white" />
            <circle cx="119" cy="64" r="2" fill="white" />
            {/* Smile */}
            <path d="M86 82 Q100 94 114 82" stroke="#5d72ff" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* Headphones */}
            <path d="M62 62 Q52 62 52 72 L52 80 Q52 88 62 88" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" fill="none" />
            <rect x="46" y="70" width="12" height="14" rx="5" fill="#a855f7" />
            <path d="M138 62 Q148 62 148 72 L148 80 Q148 88 138 88" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" fill="none" />
            <rect x="142" y="70" width="12" height="14" rx="5" fill="#a855f7" />
            {/* Screen on body */}
            <rect x="68" y="104" width="64" height="40" rx="8" fill="#0f1120" stroke="#5d72ff" strokeWidth="1.5" />
            <line x1="78" y1="116" x2="122" y2="116" stroke="#5d72ff" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="78" y1="124" x2="112" y2="124" stroke="#5d72ff" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
            <line x1="78" y1="132" x2="108" y2="132" stroke="#5d72ff" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
            {/* Arms */}
            <rect x="30" y="96" width="24" height="12" rx="6" fill="#1e2240" stroke="#5d72ff" strokeWidth="2" />
            <rect x="146" y="96" width="24" height="12" rx="6" fill="#1e2240" stroke="#5d72ff" strokeWidth="2" />
            {/* Wave hand */}
            <path d="M148 92 L160 80" stroke="#5d72ff" strokeWidth="2" strokeLinecap="round" />
            <circle cx="162" cy="78" r="4" fill="#5d72ff" />
            {/* Feet */}
            <rect x="68" y="162" width="26" height="12" rx="6" fill="#1e2240" stroke="#5d72ff" strokeWidth="2" />
            <rect x="106" y="162" width="26" height="12" rx="6" fill="#1e2240" stroke="#5d72ff" strokeWidth="2" />
            {/* Floating sparkles */}
            <circle cx="168" cy="52" r="3" fill="#f59e0b" className="animate-ping" />
            <circle cx="32" cy="112" r="2" fill="#a855f7" className="animate-ping" style={{ animationDelay: '0.5s' }} />
            <circle cx="174" cy="130" r="2" fill="#10b981" className="animate-ping" style={{ animationDelay: '1s' }} />
        </svg>
    </div>
);

const AIHeroSection = () => (
    <div className="bg-gradient-to-br from-dark-800 to-dark-900 border border-dark-700/60 rounded-2xl p-5">
        <div className="flex items-center gap-6">
            {/* Left: greeting + input */}
            <div className="flex-1 min-w-0">
                <h1 className="text-lg font-extrabold text-white mb-1">Good Morning, Rahul! 👋</h1>
                <p className="text-sm text-gray-500 mb-4">
                    I'm your AI Coach. I can help you learn, practice and achieve your goals faster.
                </p>
                <AIChatInput />
            </div>

            {/* Right: robot illustration */}
            <RobotIllustration />
        </div>
    </div>
);

export default AIHeroSection;
