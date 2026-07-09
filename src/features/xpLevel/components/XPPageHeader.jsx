import { FaTrophy, FaCalendarAlt, FaChevronDown } from 'react-icons/fa';

const TABS = ['Overview', 'XP History', 'Level Benefits', 'How it Works'];

const XPPageHeader = ({ activeTab, onTabChange }) => {
    return (
        <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
            {/* Left: icon + title + tabs */}
            <div className="flex items-center gap-5 flex-wrap">
                {/* Page icon + title */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-sm">
                        <FaTrophy className="w-4 h-4 text-white" />
                    </div>
                    <h1 className="text-lg font-black text-slate-800">XP &amp; Level</h1>
                </div>

                {/* Tabs */}
                <nav className="flex items-center gap-1 mt-0.5" aria-label="XP Level tabs" role="tablist">
                    {TABS.map((tab) => (
                        <button
                            key={tab}
                            role="tab"
                            aria-selected={activeTab === tab}
                            onClick={() => onTabChange(tab)}
                            className={`px-3 py-1.5 text-xs font-bold transition-all duration-200 whitespace-nowrap
                                ${activeTab === tab
                                    ? 'text-indigo-600 border-b-2 border-indigo-600 pb-1'
                                    : 'text-slate-400 hover:text-slate-600'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </nav>
            </div>

            {/* Right: date range picker */}
            <button
                aria-label="Select date range"
                className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200/80 rounded-lg text-xs font-bold text-slate-600 hover:border-indigo-500/50 transition-colors shadow-sm"
            >
                <FaCalendarAlt className="w-3 h-3 text-indigo-500" />
                <span>01 May 2025 - 07 May 2025</span>
                <FaChevronDown className="w-2.5 h-2.5 text-slate-400" />
            </button>
        </div>
    );
};

export default XPPageHeader;
