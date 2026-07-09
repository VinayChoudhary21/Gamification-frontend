import { HOW_TO_EARN } from '../services/xpLevelData';
import { FaCalendarAlt, FaBullseye, FaFileAlt, FaTv, FaHandsHelping } from 'react-icons/fa';

const EARN_ICONS_MAP = {
    1: FaCalendarAlt,
    2: FaBullseye,
    3: FaFileAlt,
    4: FaTv,
    5: FaHandsHelping,
};

const EarnCard = ({ item }) => {
    const Icon = EARN_ICONS_MAP[item.id] || FaCalendarAlt;

    return (
        <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 flex items-start gap-3 hover:shadow-md transition-all duration-200 shadow-sm flex-1 min-w-[220px]">
            {/* Lavender Container with Purple Icon */}
            <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-[#6C3EF4]" />
            </div>

            {/* Content & Reward */}
            <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-slate-800 leading-tight mb-1">{item.title}</p>
                <p className="text-[10px] text-slate-400 font-semibold leading-snug mb-2">{item.desc}</p>
                <p className="text-[11px] font-bold text-emerald-500 leading-none">{item.reward}</p>
            </div>
        </div>
    );
};

const HowToEarnXP = () => {
    return (
        <div className="w-full">
            <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">How to Earn More XP?</h2>
            
            {/* Grid layout for 5 cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3">
                {HOW_TO_EARN.map((item) => (
                    <EarnCard key={item.id} item={item} />
                ))}
            </div>

            {/* Sparkle banner row */}
            <div className="flex items-center gap-2 mt-4 text-[11px] font-bold text-[#6C3EF4]">
                <span>✨</span>
                <span>The more you learn and practice, the more XP you earn. Keep going to reach the top!</span>
            </div>
        </div>
    );
};

export default HowToEarnXP;
