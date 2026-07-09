import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { FEATURED_REWARDS, WALLET_STATS } from '../services/coinsWalletData';
import { FaGraduationCap, FaAward, FaGem, FaTrophy } from 'react-icons/fa';

const AmazonLogo = () => (
    <div className="flex flex-col items-center justify-center h-full w-full">
        {/* Amazon bold 'a' or just a stylized curve */}
        <span className="text-[14px] font-black text-white leading-none mt-1">a</span>
        <svg className="w-4 h-1.5 -mt-0.5" viewBox="0 0 14 6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 2C4 5 10 5 13 2" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M11 1L13 2.5L12 4.5" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    </div>
);

const REWARD_ICONS = {
    1: { render: () => <AmazonLogo />, bg: '#111111' },
    2: { Icon: FaGraduationCap, bg: '#FFEDD5', color: '#EA580C' },
    3: { Icon: FaAward, bg: '#E0E7FF', color: '#4F46E5' },
    4: { Icon: FaGem, bg: '#E0F2FE', color: '#0284C7' },
    5: { Icon: FaTrophy, bg: '#FFE4E6', color: '#E11D48' },
};

const RewardRow = ({ reward, userBalance }) => {
    const canAfford = userBalance >= reward.cost;
    const iconConfig = REWARD_ICONS[reward.id];
    const RewardIcon = iconConfig?.Icon;

    return (
        <div className="flex items-center gap-3 py-3 border-b border-gray-100 last:border-0">
            {/* Icon Box */}
            <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: iconConfig?.bg || '#F3F4F6' }}
            >
                {iconConfig?.render ? (
                    iconConfig.render()
                ) : (
                    RewardIcon && <RewardIcon className="w-5 h-5" style={{ color: iconConfig.color }} />
                )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-[#1D1D42] leading-tight truncate">{reward.title}</p>
                <p className="text-[11px] text-[#5E6E8E] font-medium mt-0.5 leading-tight truncate">{reward.desc}</p>
            </div>

            {/* Cost + button */}
            <div className="flex items-center gap-3 flex-shrink-0">
                <div className="flex items-center gap-1">
                    <span className="text-xs" aria-hidden="true">🪙</span>
                    <span className="text-[12px] font-extrabold text-[#E28C07]">{reward.cost.toLocaleString()}</span>
                </div>
                {canAfford ? (
                    <button
                        className="border border-[#6C3EF4] text-[#6C3EF4] bg-white hover:bg-indigo-50/50 active:scale-[0.97] rounded-lg px-4 py-1.5 text-xs font-bold transition-all cursor-pointer"
                        aria-label={`Redeem ${reward.title} for ${reward.cost} coins`}
                    >
                        Redeem
                    </button>
                ) : (
                    <button
                        className="border border-gray-200 text-gray-400 bg-gray-50 rounded-lg px-4 py-1.5 text-xs font-bold cursor-not-allowed"
                        disabled
                        aria-label={`Cannot afford ${reward.title} for ${reward.cost} coins`}
                    >
                        Redeem
                    </button>
                )}
            </div>
        </div>
    );
};

const FeaturedRewards = () => {
    const userBalance = parseInt(WALLET_STATS.totalBalance.value.replace(',', ''), 10);

    return (
        <Card className="flex flex-col h-full bg-white border border-dark-700/60 p-5">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-black text-[#1D1D42] uppercase tracking-wider">Featured Rewards</h2>
                <Link
                    to="/rewards"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6C3EF4] hover:text-[#5b32cc] transition-colors"
                >
                    <span>View All Rewards</span>
                    <span className="text-[9px] font-black">&gt;</span>
                </Link>
            </div>
            <div className="flex-1">
                {FEATURED_REWARDS.map((reward) => (
                    <RewardRow key={reward.id} reward={reward} userBalance={userBalance} />
                ))}
            </div>
        </Card>
    );
};

export default FeaturedRewards;
