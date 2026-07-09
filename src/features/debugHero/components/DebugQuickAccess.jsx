import { Link } from 'react-router-dom';
import { QUICK_ACCESS } from '../services/debugHeroData';

const DebugQuickAccess = () => (
    <div className="flex items-center justify-between gap-4 flex-wrap bg-dark-800 border border-dark-700/60 rounded-2xl px-5 py-3">
        {/* Links */}
        <div className="flex items-center gap-2 flex-wrap flex-1 min-w-0">
            {QUICK_ACCESS.map((item) => (
                <Link
                    key={item.label}
                    to={item.to}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all hover:scale-105 ${item.color}`}
                >
                    <span className="text-sm" aria-hidden="true">{item.icon}</span>
                    <span>{item.label}</span>
                </Link>
            ))}
        </div>

        {/* Motivational text */}
        <p className="text-xs text-gray-500 italic flex-shrink-0 hidden md:block">
            Keep going! You're doing great! 🚀
        </p>
    </div>
);

export default DebugQuickAccess;
