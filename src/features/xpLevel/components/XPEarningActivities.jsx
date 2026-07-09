import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { XP_EARNING_ACTIVITIES } from '../services/xpLevelData';
import { FaCode, FaPenSquare, FaTv, FaClipboardList, FaCalendarAlt, FaFlag } from 'react-icons/fa';

const ACTIVITY_STYLE_MAP = {
    1: { icon: FaCode, bgColor: 'bg-[#6C3EF4]' },
    2: { icon: FaPenSquare, bgColor: 'bg-[#38BDF8]' },
    3: { icon: FaTv, bgColor: 'bg-[#6C3EF4]' },
    4: { icon: FaClipboardList, bgColor: 'bg-[#38BDF8]' },
    5: { icon: FaCalendarAlt, bgColor: 'bg-[#38BDF8]' },
    6: { icon: FaFlag, bgColor: 'bg-[#F97316]' },
};

const ActivityRow = ({ item }) => {
    const style = ACTIVITY_STYLE_MAP[item.id] || { icon: FaCode, bgColor: 'bg-[#6C3EF4]' };
    const Icon = style.icon;

    return (
        <div className="flex items-center justify-between gap-3 py-3 border-b border-slate-100 last:border-0">
            {/* Left: Icon + Info */}
            <div className="flex items-center gap-3 min-w-0">
                {/* Circular Icon badge */}
                <div className={`w-9 h-9 rounded-full ${style.bgColor} flex items-center justify-center text-white flex-shrink-0 shadow-sm`}>
                    <Icon className="w-4 h-4" />
                </div>

                {/* Info */}
                <div className="min-w-0">
                    <p className="text-[11px] font-bold text-slate-800 leading-tight truncate">{item.title}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] text-slate-400 font-bold">{item.subtitle}</span>
                        <span className="text-[10px] text-slate-300 font-bold">·</span>
                        <span className="text-[10px] text-slate-400 font-semibold">{item.time}</span>
                    </div>
                </div>
            </div>

            {/* Right: XP Badge (plain green text) */}
            <span className="text-xs font-bold text-emerald-500 flex-shrink-0">
                {item.xp}
            </span>
        </div>
    );
};

const XPEarningActivities = () => {
    return (
        <Card className="border border-slate-200/80 bg-white p-4 rounded-xl shadow-sm flex flex-col h-full justify-between">
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">XP Earning Activities</h2>
                <Link
                    to="/xp-level"
                    className="text-[10.5px] font-bold text-[#6C3EF4] hover:underline transition-colors"
                >
                    View All
                </Link>
            </div>

            <div className="flex-1">
                {XP_EARNING_ACTIVITIES.map((item) => (
                    <ActivityRow key={item.id} item={item} />
                ))}
            </div>
        </Card>
    );
};

export default XPEarningActivities;
