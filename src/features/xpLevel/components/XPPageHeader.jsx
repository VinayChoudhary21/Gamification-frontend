import { FaCalendarAlt, FaChevronDown } from 'react-icons/fa';

const TABS = ['Overview', 'XP History', 'Level Benefits', 'How it Works'];

const XPPageHeader = ({ activeTab, onTabChange }) => {
    return (
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-0 mb-6 w-full flex-wrap gap-3">
            {/* Tabs */}
            <nav className="flex items-center gap-6" aria-label="XP Level tabs" role="tablist">
                {TABS.map((tab) => (
                    <button
                        key={tab}
                        role="tab"
                        aria-selected={activeTab === tab}
                        onClick={() => onTabChange(tab)}
                        className={`px-1 py-3 text-[13px] font-bold transition-all duration-200 whitespace-nowrap -mb-[1.5px] cursor-pointer
                            ${activeTab === tab
                                ? 'text-[#6C3EF4] border-b-[3px] border-[#6C3EF4] font-extrabold'
                                : 'text-slate-400 hover:text-slate-600'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </nav>

            {/* Right: date range picker */}
            <button
                aria-label="Select date range"
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200/80 rounded-lg text-xs font-bold text-slate-600 hover:border-indigo-500/50 transition-colors shadow-sm mb-2"
            >
                <FaCalendarAlt className="w-3 h-3 text-[#6C3EF4]" />
                <span>01 May 2025 - 07 May 2025</span>
                <FaChevronDown className="w-2.5 h-2.5 text-slate-400" />
            </button>
        </div>
    );
};

export default XPPageHeader;
