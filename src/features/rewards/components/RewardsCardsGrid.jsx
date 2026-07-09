import Card from '../../../components/ui/Card/Card';
import Button from '../../../components/ui/Button/Button';
import { REWARDS_ITEMS } from '../services/rewardsData';
import { FaHistory, FaCoins } from 'react-icons/fa';

const RewardBrandLogo = ({ title }) => {
    // Custom brand logo SVGs for high fidelity visual match
    switch (title) {
        case 'Amazon Voucher':
            return (
                <div className="w-full h-24 bg-[#0b0c16] rounded-xl flex flex-col items-center justify-center border border-dark-700/60 p-2">
                    {/* Amazon style smile logo */}
                    <span className="text-white text-base font-black tracking-tight italic select-none">amazon</span>
                    <svg className="w-12 h-3 -mt-0.5" viewBox="0 0 100 24" fill="none">
                        <path d="M5 5 C25 18, 75 18, 90 5 L85 2 C70 12, 30 12, 15 2 Z" fill="#fbbf24" />
                        <path d="M86 0 L92 7 L95 0 Z" fill="#fbbf24" />
                    </svg>
                </div>
            );
        case 'Google Play Gift Card':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded-xl flex items-center justify-center border border-dark-700/60 p-4">
                    {/* Google Play multicolored triangle logo */}
                    <svg className="w-10 h-10 select-none" viewBox="0 0 100 100" fill="none">
                        <path d="M15 10 L85 50 L15 90 Z" fill="#10b981" />
                        <path d="M15 10 L55 50 L15 90 Z" fill="#3b82f6" />
                        <path d="M15 10 L50 45 L85 50 Z" fill="#f43f5e" />
                        <path d="M15 90 L50 55 L85 50 Z" fill="#eab308" />
                    </svg>
                </div>
            );
        case 'Myntra Voucher':
            return (
                <div className="w-full h-24 bg-gradient-to-tr from-pink-500/10 via-rose-500/5 to-transparent rounded-xl flex items-center justify-center border border-dark-700/60 p-4">
                    {/* Colorful Myntra M logo representation */}
                    <svg className="w-11 h-11 select-none" viewBox="0 0 100 100" fill="none">
                        <path d="M10 90 L30 10 L50 50 L70 10 L90 90 L75 90 L60 35 L50 55 L40 35 L25 90 Z" fill="#ec4899" />
                        <path d="M35 90 L50 55 L65 90 Z" fill="#f43f5e" opacity="0.8" />
                        <path d="M10 90 L25 90 L32 65 L20 65 Z" fill="#eab308" />
                    </svg>
                </div>
            );
        case 'Flipkart Voucher':
            return (
                <div className="w-full h-24 bg-[#0b0c16] rounded-xl flex flex-col items-center justify-center border border-dark-700/60 p-2">
                    {/* Flipkart wordmark & yellow shopping bag logo */}
                    <div className="flex items-center gap-1.5 select-none">
                        <span className="text-white text-base font-extrabold italic select-none">Flipkart</span>
                        <div className="w-5 h-5 bg-amber-400 rounded-sm flex items-center justify-center text-[10px] text-blue-900 font-bold border border-amber-300">
                            F
                        </div>
                    </div>
                </div>
            );
        case 'Data Structures Course':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded-xl flex flex-col items-center justify-center border border-dark-700/60 p-2">
                    {/* Stacked books & laptop illustration */}
                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
                        <rect x="8" y="32" width="48" height="14" rx="2" fill="#5d72ff" />
                        <rect x="8" y="24" width="48" height="8" rx="2" fill="#a855f7" />
                        <rect x="12" y="14" width="40" height="10" rx="1.5" fill="#f59e0b" />
                        <line x1="32" y1="18" x2="44" y2="18" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>
            );
        case 'Premium Membership':
            return (
                <div className="w-full h-24 bg-gradient-to-tr from-amber-500/10 via-yellow-500/5 to-transparent rounded-xl flex items-center justify-center border border-dark-700/60 p-4">
                    {/* Golden Crown */}
                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
                        <path d="M12 48 L16 20 L28 36 L32 16 L36 36 L48 20 L52 48 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
                        <circle cx="32" cy="16" r="3" fill="#fbbf24" />
                        <circle cx="16" cy="20" r="3" fill="#fbbf24" />
                        <circle cx="48" cy="20" r="3" fill="#fbbf24" />
                        <rect x="12" y="48" width="40" height="6" rx="2" fill="#d97706" />
                    </svg>
                </div>
            );
        case 'Noise Headphones':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded-xl flex items-center justify-center border border-dark-700/60 p-4">
                    {/* Wireless Headphones */}
                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
                        <path d="M16 44 C16 24, 48 24, 48 44" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
                        <rect x="10" y="38" width="10" height="14" rx="3" fill="#a855f7" />
                        <rect x="44" y="38" width="10" height="14" rx="3" fill="#a855f7" />
                    </svg>
                </div>
            );
        case 'Boat Smart Watch':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded-xl flex items-center justify-center border border-dark-700/60 p-4">
                    {/* Smart Watch screen and band */}
                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
                        <rect x="24" y="6" width="16" height="52" rx="4" fill="#1f2937" />
                        <rect x="18" y="18" width="28" height="28" rx="6" fill="#111827" stroke="#374151" strokeWidth="2" />
                        {/* Time display */}
                        <text x="32" y="34" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="monospace">09:45</text>
                    </svg>
                </div>
            );
        case 'Resume Review':
            return (
                <div className="w-full h-24 bg-[#0f1120] rounded-xl flex items-center justify-center border border-dark-700/60 p-4">
                    {/* Document search vector */}
                    <svg className="w-12 h-12" viewBox="0 0 64 64" fill="none">
                        <rect x="16" y="10" width="32" height="44" rx="4" fill="#374151" />
                        <line x1="22" y1="20" x2="38" y2="20" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
                        <line x1="22" y1="28" x2="42" y2="28" stroke="#9ca3af" strokeWidth="2.5" strokeLinecap="round" />
                        {/* Magnifying Glass */}
                        <circle cx="42" cy="40" r="7" stroke="#38bdf8" strokeWidth="2" fill="#0f1120" />
                        <line x1="47" y1="45" x2="52" y2="50" stroke="#38bdf8" strokeWidth="2" />
                    </svg>
                </div>
            );
        case 'LinkedIn Premium':
            return (
                <div className="w-full h-24 bg-[#0a66c2]/10 rounded-xl flex items-center justify-center border border-dark-700/60 p-4">
                    {/* LinkedIn blue logo representation */}
                    <div className="w-10 h-10 bg-[#0a66c2] rounded-md flex items-center justify-center text-white text-xl font-bold select-none font-sans">
                        in
                    </div>
                </div>
            );
        default:
            return <div className="w-full h-24 bg-dark-900 rounded-xl" />;
    }
};

const RewardsCardsGrid = ({ selectedCategory, selectedSort }) => {
    // Filter by category
    const filteredItems = REWARDS_ITEMS.filter((item) => {
        if (selectedCategory === 'all') return true;
        return item.category === selectedCategory;
    });

    // Sort items
    const sortedItems = [...filteredItems].sort((a, b) => {
        if (selectedSort === 'low-to-high') return a.cost - b.cost;
        if (selectedSort === 'high-to-low') return b.cost - a.cost;
        return 0; // Default or Popular
    });

    return (
        <Card className="flex flex-col gap-4">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-dark-700/40 pb-3">
                <h3 className="text-sm font-bold text-white">All Rewards</h3>
                <a href="#history" className="text-xs text-primary-400 hover:text-primary-300 transition-colors font-medium flex items-center gap-1.5">
                    <FaHistory className="w-3.5 h-3.5" />
                    <span>View History</span>
                </a>
            </div>

            {/* Grid display */}
            {sortedItems.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
                    {sortedItems.map((item) => {
                        const isWarning = item.status.includes('left');

                        return (
                            <div
                                key={item.id}
                                className="relative flex flex-col justify-between p-2.5 bg-dark-900/40 border border-dark-700/60 rounded-2xl hover:border-dark-600 hover:bg-dark-900/70 transition-all duration-200"
                            >
                                {/* Popular badge banner */}
                                {item.isPopular && (
                                    <span className="absolute top-2 right-2 z-10 bg-primary-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-md uppercase tracking-wider shadow-sm">
                                        Popular
                                    </span>
                                )}

                                {/* Image/Brand Logo Block */}
                                <RewardBrandLogo title={item.title} />

                                {/* Meta details block */}
                                <div className="mt-3 space-y-1">
                                    <h4 className="text-xs font-bold text-white leading-tight truncate">
                                        {item.title}
                                    </h4>
                                    <p className="text-[9px] text-gray-500 font-semibold truncate leading-none">
                                        {item.description}
                                    </p>
                                </div>

                                {/* Price coins and Stock status */}
                                <div className="flex items-center justify-between gap-1.5 mt-3 text-[10px] font-extrabold border-t border-dark-700/35 pt-2.5">
                                    <div className="flex items-center gap-1 text-amber-400">
                                        <FaCoins className="w-3 h-3" />
                                        <span>{item.cost.toLocaleString()}</span>
                                    </div>
                                    <span className={`text-[9px] ${isWarning ? 'text-amber-500' : 'text-emerald-400'}`}>
                                        {item.status}
                                    </span>
                                </div>

                                {/* Redeem Button */}
                                <div className="mt-3">
                                    <Button variant="outline" size="xs" className="w-full py-2 font-bold text-[10px] border-dark-700 hover:border-dark-600 rounded-xl text-gray-300">
                                        Redeem Now
                                    </Button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center bg-dark-900/10 border border-dashed border-dark-700 rounded-2xl">
                    <span className="text-4xl mb-2">🎁</span>
                    <h4 className="text-xs font-bold text-white">No Rewards Available</h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">We couldn't find any rewards in this category.</p>
                </div>
            )}
        </Card>
    );
};

export default RewardsCardsGrid;
