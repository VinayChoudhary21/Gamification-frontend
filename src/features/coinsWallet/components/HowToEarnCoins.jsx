import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { HOW_TO_EARN } from '../services/coinsWalletData';
import { FaTasks, FaCode, FaVideo, FaFileAlt, FaFire } from 'react-icons/fa';

const ROW_ICONS = {
    1: { Icon: FaTasks, bg: '#F3E8FF', color: '#7C3AED' },
    2: { Icon: FaCode, bg: '#DCFCE7', color: '#15803D' },
    3: { Icon: FaVideo, bg: '#DBEAFE', color: '#1D4ED8' },
    4: { Icon: FaFileAlt, bg: '#E0F2FE', color: '#0369A1' },
    5: { Icon: FaFire, bg: '#FFE4E6', color: '#E11D48' },
};

const EarnRow = ({ item }) => {
    const iconConfig = ROW_ICONS[item.id];
    const RowIcon = iconConfig ? iconConfig.Icon : null;

    return (
        <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
            {/* Icon Box */}
            <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: iconConfig?.bg || '#F3F4F6' }}
            >
                {RowIcon && <RowIcon className="w-5 h-5" style={{ color: iconConfig.color }} />}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-[#1D1D42] leading-tight">{item.title}</p>
                <p className="text-[11px] text-[#5E6E8E] font-medium mt-0.5">{item.desc}</p>
            </div>

            {/* Reward */}
            <div className="flex items-center gap-1 flex-shrink-0">
                <span className="text-xs" aria-hidden="true">🪙</span>
                <span className="text-[12px] font-extrabold text-[#15803D]">{item.reward}</span>
            </div>
        </div>
    );
};

const HowToEarnCoins = () => (
    <Card className="flex flex-col h-full bg-white border border-dark-700/60 p-5">
        <h2 className="text-sm font-black text-[#1D1D42] mb-3 uppercase tracking-wider">How to Earn Coins</h2>
        <div className="flex-1">
            {HOW_TO_EARN.map((item) => (
                <EarnRow key={item.id} item={item} />
            ))}
        </div>
        <div className="text-center mt-4">
            <Link
                to="/missions"
                className="inline-flex items-center justify-center gap-1 text-[11px] font-bold text-[#6C3EF4] hover:text-[#5b32cc] transition-colors"
            >
                <span>View All Ways to Earn</span>
                <span className="text-[9px] font-black">&gt;</span>
            </Link>
        </div>
    </Card>
);

export default HowToEarnCoins;
