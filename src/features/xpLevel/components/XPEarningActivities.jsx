import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { XP_EARNING_ACTIVITIES } from '../services/xpLevelData';

const ActivityRow = ({ item }) => (
    <div className="flex items-center gap-3 py-2.5 border-b border-slate-100 last:border-0">
        {/* Icon */}
        <div
            className={`w-9 h-9 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-base flex-shrink-0 shadow-sm`}
            role="img"
            aria-label={item.title}
        >
            <span className="text-white text-sm">{item.icon}</span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-slate-800 leading-tight truncate">{item.title}</p>
            <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] text-slate-400 font-semibold">{item.subtitle}</span>
                <span className="text-[10px] text-slate-300 font-bold">·</span>
                <span className="text-[10px] text-slate-400 font-medium">{item.time}</span>
            </div>
        </div>

        {/* XP Badge */}
        <span className="text-[10.5px] font-extrabold text-emerald-600 bg-emerald-50/80 px-2 py-0.5 rounded-md flex-shrink-0">
            {item.xp}
        </span>
    </div>
);

const XPEarningActivities = () => {
    return (
        <Card className="border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm flex flex-col h-full justify-between">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider">XP Earning Activities</h2>
                <Link
                    to="/xp-history"
                    className="text-[10.5px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                    View All
                </Link>
            </div>

            <div>
                {XP_EARNING_ACTIVITIES.map((item) => (
                    <ActivityRow key={item.id} item={item} />
                ))}
            </div>
        </Card>
    );
};

export default XPEarningActivities;
