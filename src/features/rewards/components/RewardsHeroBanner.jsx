import Card from '../../../components/ui/Card/Card';
import { USER_BALANCES } from '../services/rewardsData';
import { FaCoins, FaGem, FaGift } from 'react-icons/fa';

const GiftBoxIllustration = () => (
    <div className="w-32 h-24 sm:w-40 sm:h-28 flex-shrink-0 flex items-center justify-center select-none">
        <svg viewBox="0 0 160 120" fill="none" className="w-full h-full animate-bounce-slow">
            {/* Base Box Shading */}
            <rect x="35" y="45" width="80" height="55" rx="6" fill="#6d28d9" />
            <path d="M35 45 L75 55 L115 45 L115 100 L35 100 Z" fill="#5b21b6" opacity="0.8" />

            {/* Lid */}
            <rect x="30" y="32" width="90" height="15" rx="4" fill="#7c3aed" />
            <rect x="30" y="32" width="90" height="15" rx="4" fill="#a78bfa" opacity="0.15" />

            {/* Gold Ribbon Vertical */}
            <rect x="70" y="32" width="10" height="68" fill="#f59e0b" />
            <rect x="73" y="32" width="4" height="68" fill="#fbbf24" />

            {/* Ribbon Horizontal */}
            <rect x="30" y="37" width="90" height="6" fill="#f59e0b" />

            {/* Large Bow Loops */}
            <path d="M55 25 C65 10, 75 25, 75 32 C75 25, 65 32, 55 25 Z" fill="#f59e0b" />
            <path d="M95 25 C85 10, 75 25, 75 32 C75 25, 85 32, 95 25 Z" fill="#f59e0b" />
            <circle cx="75" cy="32" r="7" fill="#d97706" />

            {/* Spilling Gold Coins */}
            <circle cx="20" cy="85" r="9" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
            <circle cx="20" cy="85" r="4" fill="#f59e0b" />
            <circle cx="15" cy="100" r="8" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />

            <circle cx="135" cy="75" r="8" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
            <circle cx="140" cy="92" r="9" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
            <circle cx="140" cy="92" r="4" fill="#f59e0b" />

            <circle cx="125" cy="102" r="7" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />

            {/* Sparkles */}
            <path d="M25 25 L28 15 L31 25 L41 28 L31 31 L28 41 L25 31 L15 28 Z" fill="#fbbf24" />
            <path d="M125 15 L127 8 L129 15 L136 17 L129 19 L127 26 L125 19 L118 17 Z" fill="#fbbf24" />
        </svg>
    </div>
);

const RewardsHeroBanner = () => {
    return (
        <Card className="relative overflow-hidden p-4 sm:p-5 border border-primary-500/20 bg-gradient-to-r from-primary-900/60 via-indigo-950/40 to-transparent">
            {/* Background elements */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial-gradient from-primary-500/10 to-transparent pointer-events-none -z-10" />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                {/* Banner Text Content */}
                <div className="space-y-4 text-center sm:text-left min-w-0">
                    <div>
                        <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                            Your Effort, Your Rewards!
                        </h2>
                        <p className="text-xs text-gray-300 font-medium mt-1 leading-normal">
                            Keep learning, keep growing and redeem exciting rewards.
                        </p>
                    </div>

                    {/* Stats Pill boxes */}
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2.5">
                        {/* Available Coins */}
                        <div className="flex items-center gap-2 px-3 py-2 bg-dark-900/60 border border-dark-700/60 rounded-xl">
                            <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                                <FaCoins className="w-3.5 h-3.5" />
                            </div>
                            <div className="text-left leading-none">
                                <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider block">Available Coins</span>
                                <span className="text-sm font-extrabold text-amber-400 mt-0.5 block">
                                    {USER_BALANCES.availableCoins.toLocaleString()}
                                </span>
                            </div>
                        </div>

                        {/* Gems Balance */}
                        <div className="flex items-center gap-2 px-3 py-2 bg-dark-900/60 border border-dark-700/60 rounded-xl">
                            <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                                <FaGem className="w-3.5 h-3.5" />
                            </div>
                            <div className="text-left leading-none">
                                <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider block">Gems Balance</span>
                                <span className="text-sm font-extrabold text-sky-400 mt-0.5 block">
                                    {USER_BALANCES.gemsBalance.toLocaleString()}
                                </span>
                            </div>
                        </div>

                        {/* Rewards Redeemed */}
                        <div className="flex items-center gap-2 px-3 py-2 bg-dark-900/60 border border-dark-700/60 rounded-xl">
                            <div className="w-7 h-7 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                                <FaGift className="w-3.5 h-3.5" />
                            </div>
                            <div className="text-left leading-none">
                                <span className="text-[8px] text-gray-500 font-bold uppercase tracking-wider block">Redeemed</span>
                                <span className="text-sm font-extrabold text-purple-400 mt-0.5 block">
                                    {USER_BALANCES.rewardsRedeemed}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Illustration component */}
                <GiftBoxIllustration />
            </div>
        </Card>
    );
};

export default RewardsHeroBanner;
export { GiftBoxIllustration };
