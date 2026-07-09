import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { FEATURED_REWARDS, WALLET_STATS } from '../services/coinsWalletData';
import { FaChevronRight } from 'react-icons/fa';

const RewardRow = ({ reward, userBalance }) => {
    const canAfford = userBalance >= reward.cost;

    return (
        <div className="flex items-center gap-3 py-2.5 border-b border-dark-700/40 last:border-0">
            {/* Icon */}
            <div
                className={`w-9 h-9 rounded-xl bg-gradient-to-br ${reward.iconBg} flex items-center justify-center text-base flex-shrink-0`}
                role="img"
                aria-label={reward.title}
            >
                {reward.icon}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-gray-200 leading-tight truncate">{reward.title}</p>
                <p className="text-[10px] text-gray-600 mt-0.5 leading-tight truncate">{reward.desc}</p>
            </div>

            {/* Cost + button */}
            <div className="flex items-center gap-2 flex-shrink-0">
                <div className="flex items-center gap-1">
                    <span className="text-xs" aria-hidden="true">🪙</span>
                    <span className="text-xs font-bold text-amber-400">{reward.cost.toLocaleString()}</span>
                </div>
                <Button
                    variant={canAfford ? 'outline' : 'secondary'}
                    size="xs"
                    disabled={!canAfford}
                    aria-label={`Redeem ${reward.title} for ${reward.cost} coins`}
                >
                    Redeem
                </Button>
            </div>
        </div>
    );
};

const FeaturedRewards = () => {
    const userBalance = parseInt(WALLET_STATS.totalBalance.value.replace(',', ''), 10);

    return (
        <Card className="flex flex-col h-full">
            <div className="flex items-center justify-between mb-3">
                <h2 className="text-sm font-bold text-white">Featured Rewards</h2>
                <Link
                    to="/rewards"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary-400 hover:text-primary-300 transition-colors"
                >
                    View All Rewards <FaChevronRight className="w-2.5 h-2.5" />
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
