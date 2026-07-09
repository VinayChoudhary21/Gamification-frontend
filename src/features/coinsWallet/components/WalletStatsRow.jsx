import { Link } from 'react-router-dom';
import Card from '../../../components/ui/Card/Card';
import { WALLET_STATS } from '../services/coinsWalletData';
import { FaCoins, FaArrowUp, FaArrowDown, FaAward, FaGift } from 'react-icons/fa';

const ICONS = {
    coins: <FaCoins className="w-5 h-5 text-white" />,
    up: <FaArrowUp className="w-5 h-5 text-white" />,
    down: <FaArrowDown className="w-5 h-5 text-white" />,
    lifetime: <FaAward className="w-5 h-5 text-white" />,
    gift: <FaGift className="w-5 h-5 text-white" />,
};

const BigCoinSVG = ({ className }) => (
    <svg className={className} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer coin shadow/border */}
        <circle cx="32" cy="33.5" r="28" fill="#D89200" />
        {/* Outer face */}
        <circle cx="32" cy="32" r="28" fill="#FBBF24" />
        {/* Inner face accent */}
        <circle cx="32" cy="32" r="24" fill="#F59E0B" />
        {/* Inner shine */}
        <circle cx="32" cy="32" r="22" fill="#FBBF24" />
        {/* "S" letter in the center */}
        <text 
            x="32" 
            y="43" 
            textAnchor="middle" 
            fill="#D97706" 
            fontSize="32" 
            fontWeight="900" 
            fontFamily="'Poppins', 'Inter', sans-serif"
        >
            S
        </text>
    </svg>
);

const StatCard = ({ icon, gradient, title, value, label, change, link, linkTo = '#', valueColor = 'text-white' }) => {
    const isTotalBalance = title === "Total Coins Balance";

    if (isTotalBalance) {
        return (
            <div className="flex-1 min-w-0 rounded-2xl border border-[#FFF0C2] bg-[#FFFDF4] p-5 shadow-sm">
                <div className="flex items-center gap-4">
                    {/* Large Gold Coin Icon */}
                    <BigCoinSVG className="w-16 h-16 flex-shrink-0" />

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[#1D1D42]/80 uppercase tracking-wider mb-0.5">{title}</p>
                        <p className="text-3xl font-black text-[#1D1D42] tracking-tight leading-none my-1">{value}</p>
                        <p className="text-xs font-bold text-[#5E6E8E]">{label}</p>

                        {change && (
                            <div className="flex items-center gap-1 mt-1 text-[11px] font-bold text-[#5E6E8E]">
                                <span className="text-emerald-600 font-extrabold">↑ {change.split(' ')[0].replace('+', '')}</span>
                                <span>{change.substring(change.indexOf(' '))}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <Card className="flex-1 min-w-0 bg-white border border-dark-700/60 p-5">
            <div className="flex items-start gap-4">
                {/* Icon Circle */}
                <div
                    className={`w-11 h-11 rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center flex-shrink-0 shadow-md`}
                    aria-hidden="true"
                >
                    {ICONS[icon]}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-[#1D1D42]/80 mb-0.5">{title}</p>
                    <p className="text-xl font-black text-[#1D1D42] tracking-tight leading-none my-1">{value}</p>
                    <p className="text-xs font-semibold text-[#5E6E8E]">{label}</p>

                    {link && (
                        <Link
                            to={linkTo}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6C3EF4] hover:text-[#5b32cc] transition-colors mt-2"
                        >
                            <span>{link}</span>
                            <span className="text-[9px] font-black">&gt;</span>
                        </Link>
                    )}
                </div>
            </div>
        </Card>
    );
};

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
