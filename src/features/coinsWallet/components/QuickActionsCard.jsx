import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { QUICK_ACTIONS } from '../services/coinsWalletData';
import { FaCoins, FaGift, FaAward, FaHistory, FaChevronRight } from 'react-icons/fa';

const ACTION_ICONS = {
    1: { Icon: FaCoins, bg: '#FEF3C7', color: '#D97706' },
    2: { Icon: FaGift, bg: '#FCE7F3', color: '#DB2777' },
    3: { Icon: FaAward, bg: '#DCFCE7', color: '#15803D' },
    4: { Icon: FaHistory, bg: '#DBEAFE', color: '#1D4ED8' },
};

const ActionRow = ({ item }) => {
    const iconConfig = ACTION_ICONS[item.id];
    const ActionIcon = iconConfig ? iconConfig.Icon : null;

    return (
        <Link
            to={item.to}
            className="flex items-center gap-3 py-3 px-3 border border-transparent rounded-xl hover:bg-slate-50 transition-all group"
        >
            {/* Icon Box */}
            <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform"
                style={{ backgroundColor: iconConfig?.bg || '#F3F4F6' }}
            >
                {ActionIcon && <ActionIcon className="w-5 h-5" style={{ color: iconConfig.color }} />}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-[#1D1D42] leading-tight transition-colors">{item.title}</p>
                <p className="text-[11px] text-[#5E6E8E] font-medium mt-0.5 leading-tight">{item.desc}</p>
            </div>

            {/* Arrow */}
            <FaChevronRight className="w-3 h-3 text-[#5E6E8E] group-hover:text-[#6C3EF4] transition-colors flex-shrink-0" />
        </Link>
    );
};

const QuickActionsCard = () => (
    <Card className="flex flex-col h-full bg-white border border-dark-700/60 p-5">
        <h2 className="text-sm font-black text-[#1D1D42] mb-3 uppercase tracking-wider">Quick Actions</h2>
        <div className="space-y-1">
            {QUICK_ACTIONS.map((item) => (
                <ActionRow key={item.id} item={item} />
            ))}
        </div>
    </Card>
);

export default QuickActionsCard;
