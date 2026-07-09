import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { WALLET_STATS } from '../services/coinsWalletData';
import { FaCoins, FaArrowUp, FaArrowDown, FaHistory, FaGift, FaChevronRight } from 'react-icons/fa';

const ICONS = {
    coins: <FaCoins className="w-6 h-6 text-white" />,
    up: <FaArrowUp className="w-6 h-6 text-white" />,
    down: <FaArrowDown className="w-6 h-6 text-white" />,
    lifetime: <FaHistory className="w-6 h-6 text-white" />,
    gift: <FaGift className="w-6 h-6 text-white" />,
};

const StatCard = ({ icon, gradient, title, value, label, change, link, linkTo = '#', valueColor = 'text-white' }) => (
    <Card className="flex-1 min-w-0">
        <div className="flex items-start gap-3">
            {/* Icon */}
            <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-md`}
                aria-hidden="true"
            >
                {ICONS[icon]}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 mb-1">{title}</p>
                <p className={`text-xl font-extrabold leading-tight ${valueColor}`}>{value}</p>
                <p className="text-xs text-gray-600 mt-0.5">{label}</p>

                {change && (
                    <div className="flex items-center gap-1 mt-1.5">
                        <FaArrowUp className="w-2.5 h-2.5 text-emerald-400" />
                        <span className="text-xs font-semibold text-emerald-400">{change}</span>
                    </div>
                )}

                {link && (
                    <Link
                        to={linkTo}
                        className="inline-flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 transition-colors mt-1.5 font-medium"
                    >
                        {link} <FaChevronRight className="w-2 h-2" />
                    </Link>
                )}
            </div>
        </div>
    </Card>
);

const WalletStatsRow = () => {
    const s = WALLET_STATS;
    return (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
            <StatCard
                icon="coins"
                gradient={s.totalBalance.gradient}
                title="Total Coins Balance"
                value={s.totalBalance.value}
                label={s.totalBalance.label}
                change={s.totalBalance.change}
                valueColor="text-amber-400"
            />
            <StatCard
                icon="up"
                gradient={s.earned.gradient}
                title="Coins Earned"
                value={s.earned.value}
                label={s.earned.label}
                link={s.earned.link}
                valueColor="text-emerald-400"
            />
            <StatCard
                icon="down"
                gradient={s.spent.gradient}
                title="Coins Spent"
                value={s.spent.value}
                label={s.spent.label}
                link={s.spent.link}
                valueColor="text-red-400"
            />
            <StatCard
                icon="lifetime"
                gradient={s.lifetimeEarned.gradient}
                title="Lifetime Earned"
                value={s.lifetimeEarned.value}
                label={s.lifetimeEarned.label}
                link={s.lifetimeEarned.link}
                valueColor="text-violet-400"
            />
            <StatCard
                icon="gift"
                gradient={s.nextReward.gradient}
                title="Next Reward"
                value={s.nextReward.value}
                label={s.nextReward.label}
                link={s.nextReward.link}
                valueColor="text-amber-400"
            />
        </div>
    );
};

export default WalletStatsRow;
