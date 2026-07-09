import { HOW_TO_EARN } from '../services/xpLevelData';

const EarnCard = ({ item }) => (
    <div className="flex-1 min-w-[140px] bg-white border border-slate-200/80 rounded-xl p-4 flex flex-col gap-3 hover:shadow-md transition-all duration-200 group shadow-sm">
        {/* Icon */}
        <div
            className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.iconBg} flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-200 shadow-sm`}
            role="img"
            aria-label={item.title}
        >
            <span className="text-white text-sm">{item.icon}</span>
        </div>

        {/* Content */}
        <div className="flex-1">
            <p className="text-xs font-extrabold text-slate-800 leading-tight mb-1">{item.title}</p>
            <p className="text-[10px] text-slate-400 font-bold leading-normal">{item.desc}</p>
        </div>

        {/* Reward */}
        <p className="text-[10.5px] font-extrabold text-emerald-600">{item.reward}</p>
    </div>
);

const HowToEarnXP = () => {
    return (
        <div>
            <h2 className="text-xs font-black text-slate-800 uppercase tracking-wider mb-3">How to Earn More XP?</h2>
            <div className="flex gap-3 flex-wrap">
                {HOW_TO_EARN.map((item) => (
                    <EarnCard key={item.id} item={item} />
                ))}
            </div>
        </div>
    );
};

export default HowToEarnXP;
