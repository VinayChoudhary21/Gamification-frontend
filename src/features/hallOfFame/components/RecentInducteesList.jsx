import Card from '../../../components/ui/Card/Card';
import { RECENT_INDUCTEES } from '../services/hallOfFameData';
import { FaCrown, FaFire, FaMedal, FaShieldAlt, FaClock } from 'react-icons/fa';

const MILESTONE_BADGES = {
    'XP Legend': <FaCrown className="w-2 h-2 text-white" />,
    'Streak Master': <FaFire className="w-2 h-2 text-white" />,
    'Badge Collector': <FaMedal className="w-2 h-2 text-white" />,
    'Challenge Champion': <FaShieldAlt className="w-2 h-2 text-white" />,
    'Most Active': <FaClock className="w-2 h-2 text-white" />,
};

const MILESTONE_COLORS = {
    'XP Legend': 'bg-purple-500 border-purple-400',
    'Streak Master': 'bg-orange-500 border-orange-400',
    'Badge Collector': 'bg-sky-500 border-sky-400',
    'Challenge Champion': 'bg-emerald-500 border-emerald-400',
    'Most Active': 'bg-indigo-500 border-indigo-400',
};

const RecentInducteesList = () => {
    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-750 pb-2">
                <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">
                    Recent Hall of Fame Inductees
                </h3>
                <a href="#inductees" className="text-[10px] text-primary-400 hover:text-primary-300 font-bold">
                    View All
                </a>
            </div>

            {/* List */}
            <div className="space-y-3.5">
                {RECENT_INDUCTEES.map((ind) => {
                    const badge = MILESTONE_BADGES[ind.milestone];
                    const color = MILESTONE_COLORS[ind.milestone] || 'bg-primary-500 border-primary-400';

                    return (
                        <div
                            key={ind.id}
                            className="flex items-center justify-between gap-3 p-2 bg-dark-900/30 border border-dark-750/50 rounded-xl hover:border-dark-600 transition-all duration-200 cursor-pointer group"
                        >
                            <div className="flex items-center gap-2.5 min-w-0">
                                {/* Profile image with small badge icon overlay */}
                                <div className="relative flex-shrink-0 select-none">
                                    <img
                                        src={ind.avatarUrl}
                                        alt={ind.name}
                                        className="w-9 h-9 rounded-full object-cover border border-dark-700/60"
                                    />
                                    {/* Icon Badge Overlay */}
                                    <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#0c101f] ${color}`}>
                                        {badge}
                                    </div>
                                </div>

                                <div className="min-w-0">
                                    <h4 className="text-xs font-bold text-white group-hover:text-primary-400 transition-colors truncate">
                                        {ind.name}
                                    </h4>
                                    <p className="text-[9px] text-gray-500 font-semibold truncate leading-none mt-0.5">
                                        {ind.milestone}
                                    </p>
                                </div>
                            </div>

                            {/* Timestamp */}
                            <span className="text-[9px] text-gray-500 font-bold flex-shrink-0 text-right">
                                • {ind.time}
                            </span>
                        </div>
                    );
                })}
            </div>
        </Card>
    );
};

export default RecentInducteesList;
